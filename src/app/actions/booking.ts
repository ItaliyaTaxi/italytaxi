'use server';

import { headers } from 'next/headers';
import { createLead } from '@/lib/leads/createLead';
import { leadBrands, sendLeadNotifications } from '@/lib/leads/notify';
import type { LeadInput } from '@/lib/leads/types';
import { getServiceSupabase } from '@/lib/supabase/server';
import {
    clientIpFrom,
    TURNSTILE_ACTIONS,
    TURNSTILE_FIELD,
    verifyTurnstile,
} from '@/lib/security/turnstile';
import {
    checkBooking,
    HONEYPOT_FIELD,
    honeypotTripped,
    isDuplicateBooking,
} from '@/lib/security/antiSpam';

/** What a rejected submission tells the sender: enough to fix a mistake, no more. */
const REJECTED = (message: string) => ({ success: false, message });

/**
 * The public booking form's submit handler.
 *
 * The database write and the two emails used to live here in full. They now
 * live in `lib/leads/createLead.ts` and `lib/leads/notify.ts`, which this
 * calls — the same two functions the cross-site intake at /api/leads calls.
 * That is the whole point of the move: one lead model, one insert with its
 * fallbacks, one pair of email templates, whichever website the enquiry came
 * from.
 *
 * What the visitor sees is unchanged: the same fields are read from the form,
 * the same record is written, the same emails go out, and the same
 * `{ success, message }` shape comes back for `useActionState`.
 *
 * One deliberate change under the surface: the insert now goes through the
 * service-role client rather than the public anon key, matching what the
 * CRM's own "add lead" action has always done. The public no longer needs
 * write access to the table for this form to work.
 */
export async function submitBooking(_prevState: unknown, formData: FormData) {
    const name = (formData.get('name') as string) || '';
    const email = (formData.get('email') as string) || '';
    const phone = (formData.get('phone') as string) || '';
    const pickup = (formData.get('pickup') as string) || '';
    const dropoff = (formData.get('dropoff') as string) || '';
    const datetime = (formData.get('datetime') as string) || '';
    const passengers = Number(formData.get('passengers')) || 1;
    const luggage = ((formData.get('luggage') as string) || '').trim();
    const flightNumber = ((formData.get('flight_number') as string) || '').trim();
    const sourceForm = ((formData.get('source_form') as string) || '').trim() || 'Unknown Form';

    /* Trip type. BookingForm posts `trip_type`; HeroBookingForm still posts
     * only the original `return_trip` checkbox and is unchanged, so the
     * checkbox is honoured as a fallback. With neither field present — a bare
     * direct POST — this resolves to a plain outbound trip exactly as before. */
    const rawTripType = ((formData.get('trip_type') as string) || '').trim();
    const tripType: 'outbound' | 'roundtrip' | 'chauffeur' =
        rawTripType === 'chauffeur' ? 'chauffeur'
            : rawTripType === 'roundtrip' ? 'roundtrip'
                : formData.get('return_trip') === 'on' ? 'roundtrip'
                    : 'outbound';

    const returnTrip = tripType === 'roundtrip';
    const isChauffeur = tripType === 'chauffeur';
    const returnPickup = ((formData.get('return_pickup') as string) || '').trim();
    const returnDropoff = ((formData.get('return_dropoff') as string) || '').trim();
    const returnDatetime = ((formData.get('return_datetime') as string) || '').trim();
    const returnFlightNumber = ((formData.get('return_flight_number') as string) || '').trim();

    /* ── Chauffeur hire ────────────────────────────────────────────────────
     *
     * The customer books the car and driver for a number of hours and sets
     * their own stops, so there is no drop-off to collect. Everything
     * downstream — checkBooking, createLead, the CRM — requires one, so the
     * day's end stands in for it: the finish location if given, otherwise back
     * at the start. The form posts the same fallback in a hidden field; this
     * repeats it server-side so a submission that skipped the form still
     * validates.
     *
     * The itinerary itself goes into service_type and customer_message, which
     * already exist, are already shown in the CRM and both emails, and are
     * read by nothing that branches on their value. No migration is needed,
     * and `trip_selection` is deliberately left as 'outbound' — crm.ts treats
     * any other value as "has a return leg" and would render an empty return
     * block in the customer's confirmation email.
     */
    const capped = (value: FormDataEntryValue | null, max: number) =>
        ((value as string) || '').toString().trim().slice(0, max);

    const chauffeurHoursRaw = capped(formData.get('chauffeur_hours'), 40);
    const chauffeurFinish = capped(formData.get('chauffeur_finish'), 300);

    const stopLocations = formData.getAll('stop_location').map((v) => capped(v, 200));
    const stopHours = formData.getAll('stop_hours').map((v) => capped(v, 40));
    const chauffeurStops = stopLocations
        .map((location, i) => ({ location, hours: stopHours[i] ?? '' }))
        .filter((s) => s.location.length > 0)
        .slice(0, 8);

    /** "4" reads as "4 hours"; "Full day (10+)" and "Not sure yet" read as-is. */
    const hoursLabel = /^\d+$/.test(chauffeurHoursRaw)
        ? `${chauffeurHoursRaw} hours`
        : chauffeurHoursRaw;

    const chauffeurSummary = (() => {
        if (!isChauffeur) return '';
        const lines = ['Chauffeur hire — car and driver at disposal, no fixed drop-off.'];
        if (hoursLabel) lines.push(`Hours requested: ${hoursLabel}`);
        if (pickup) lines.push(`Starts at: ${pickup}`);
        if (chauffeurStops.length > 0) {
            lines.push('Stops:');
            chauffeurStops.forEach((s, i) => {
                lines.push(`  ${i + 1}. ${s.location}${s.hours ? ` — ${s.hours}` : ''}`);
            });
        }
        lines.push(chauffeurFinish ? `Finishes at: ${chauffeurFinish}` : 'Finishes back at the start.');
        return lines.join('\n');
    })();

    /* Stands in for the missing drop-off, for validation and for the record.
     *
     * Deliberately "Back at X" rather than a bare repeat of the pickup.
     * antiSpam's `nameLooksDerived` refuses a booking when pickup and drop-off
     * are identical, a single bare word, and equal to the passenger's name —
     * narrow, but a chauffeur day that starts and ends in one city would make
     * that the normal shape rather than a rare one, and a customer actually
     * called Florence hiring a car in Florence would have been told to
     * "provide the passenger's name". The prefix keeps the two ends distinct,
     * and reads correctly under the "Finishes" label in both emails.
     *
     * Synthesised only here, never in the form, so there is one source of
     * truth and a submission that bypassed the form behaves identically. */
    const effectiveDropoff = isChauffeur
        ? (chauffeurFinish || (pickup ? `Back at ${pickup}` : ''))
        : dropoff;

    /* ─────────── Gate: nothing below this reaches the CRM or email ───────────
     *
     * This form posts to a public Server Action, so the browser's `required`
     * and `type="email"` attributes are not a control — a direct POST never
     * sees them. Every check here runs on the server, in this order:
     * Turnstile, honeypot, field and date validation, duplicate. A submission
     * that fails any of them returns before `createLead()` is called, so it
     * creates no record and sends no notification.
     */

    // 2. Turnstile — proof the submission came from a real browser session.
    const requestHeaders = await headers();
    const ip = clientIpFrom(requestHeaders);
    const rawToken = formData.get(TURNSTILE_FIELD);
    const verdict = await verifyTurnstile(rawToken, ip, TURNSTILE_ACTIONS.booking);
    if (!verdict.ok) {
        // Token length only, never the token itself: enough to tell "the field
        // never arrived" apart from "it arrived and Cloudflare refused it",
        // which is the difference between a front-end wiring fault and a real
        // rejection.
        const tokenLen = typeof rawToken === 'string' ? rawToken.length : -1;
        console.warn(
            '[BOOKING] rejected: turnstile —', verdict.reason,
            '| tokenChars:', tokenLen,
            '| form:', sourceForm,
        );
        return REJECTED(
            'We could not verify that this request came from a browser. Please refresh the page and try again.',
        );
    }

    /* 3. Honeypot — a field no human sees.
     *
     * This was a hard rejection, and it was refusing real bookings. The field
     * used to be called company_website, which Chrome's autofill recognised
     * and filled, so a genuine customer was told to "contact us directly" and
     * the enquiry was thrown away without ever reaching the CRM. The field
     * name and markup are fixed in antiSpam.ts and in the forms, which
     * removes the cause.
     *
     * It is a soft flag now rather than a rejection, because of what has
     * already happened by the time we reach this line: Turnstile has passed,
     * meaning Cloudflare issued this token to a real browser session, for one
     * of our hostnames, for the booking form specifically. A honeypot adds
     * little on top of that, and the two failure modes are not comparable —
     * a spam enquiry costs one email, a false positive costs a fare. The
     * signal is still logged, so a pattern remains visible.
     *
     * To restore the rejection, return REJECTED(...) here instead of
     * flagging below. Nothing else needs to change. */
    const honeypotFilled = honeypotTripped(formData.get(HONEYPOT_FIELD));

    // 5. Field, date and time validation, in Europe/Rome.
    const { rejections, flags } = checkBooking({
        name,
        email,
        phone,
        pickup,
        dropoff: effectiveDropoff,
        datetime,
        sourceForm,
    });
    if (honeypotFilled) {
        console.warn('[BOOKING] honeypot filled — accepted anyway | form:', sourceForm, '| ip:', ip);
        flags.push('honeypot filled');
    }

    if (rejections.length > 0) {
        console.warn(
            '[BOOKING] rejected: validation —',
            rejections.map((r) => `${r.field}: ${r.reason}`).join('; '),
            '| form:',
            sourceForm,
        );
        return REJECTED(rejections[0].reason);
    }

    // 6. Duplicate — the same journey from the same person, minutes apart.
    if (await isDuplicateBooking(getServiceSupabase(), { email, phone, pickup, dropoff: effectiveDropoff, datetime })) {
        console.warn('[BOOKING] rejected: duplicate | form:', sourceForm);
        return REJECTED(
            'We already have this request. We will be in touch shortly — no need to send it again.',
        );
    }

    const lead: LeadInput = {
        sourceSite: 'italytaxiservice',
        sourceForm,
        fullName: name,
        email,
        phone,
        pickupLocation: pickup,
        dropoffLocation: effectiveDropoff,
        bookingDatetime: datetime,
        flightNumber: flightNumber || undefined,
        tripType,
        ...(isChauffeur
            ? {
                  serviceType: hoursLabel
                      ? `Chauffeur service — ${hoursLabel}`
                      : 'Chauffeur service',
                  customerMessage: chauffeurSummary,
              }
            : {}),
        hasReturnTrip: returnTrip,
        ...(returnTrip
            ? {
                  returnPickupLocation: returnPickup,
                  returnDropoffLocation: returnDropoff,
                  returnDatetime: returnDatetime,
                  returnFlightNumber: returnFlightNumber || undefined,
              }
            : {}),
        passengers,
        luggage: luggage || undefined,
    };

    // Soft signals are recorded in the logs, not written to the lead: the CRM
    // field mapping is deliberately left exactly as it was, and none of these
    // is a reason to refuse a booking on its own.
    if (flags.length > 0) {
        console.info('[BOOKING] accepted with flags —', flags.join('; '), '| form:', sourceForm);
    }

    try {
        await createLead(lead);
    } catch (error: unknown) {
        console.error('Booking Error:', error);
        return {
            success: false,
            message:
                (error instanceof Error && error.message) ||
                'Something went wrong. Please try again or call us directly.',
        };
    }

    // The lead is saved. Email failures are logged inside and must not turn a
    // saved request into an error the customer sees.
    await sendLeadNotifications(lead, leadBrands.italytaxiservice);

    return {
        success: true,
        message: `We received your request. Shortly we will send you an email with the quotation details.`,
    };
}
