'use server';

import { getServiceSupabase } from '@/lib/supabase/server';
import { isChauffeurServiceType } from '@/lib/leads/chauffeur';
import { revalidatePath } from 'next/cache';
import { sendEmail } from '@/lib/mailer';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'italytaxiservicee@gmail.com';

export async function deleteBookingAction(id: string) {
    try {
        const supabase = getServiceSupabase();
        const { error } = await supabase.from('bookings').delete().eq('id', id);
        
        if (error) {
            console.error('[CRM Action] Error deleting booking:', error);
            throw new Error(error.message);
        }
        
        revalidatePath('/crm');
        return { success: true };
    } catch (e: any) {
        console.error('[CRM Action] Exception deleting booking:', e);
        throw new Error(e.message || 'Failed to delete booking');
    }
}

export type TripSelection = 'outbound' | 'both' | 'roundtrip';

export interface ConfirmBookingInput {
    full_name: string;
    email: string;
    phone: string;
    pickup_location: string;
    dropoff_location: string;
    booking_datetime: string;
    flight_number?: string;
    passengers: number;
    luggage?: string;
    trip_selection: TripSelection;
    return_pickup_location?: string;
    return_dropoff_location?: string;
    return_datetime?: string;
    return_flight_number?: string;
    admin_notes?: string;
    /* Read-only here, and deliberately absent from the update payload below:
     * the confirm modal does not edit them, so writing them back could only
     * blank what the booking already holds. They are passed so the
     * confirmation email can tell a chauffeur hire from a transfer and show
     * its itinerary. */
    service_type?: string | null;
    customer_message?: string | null;
}

const formatWhen = (raw: string) => {
    const d = new Date(raw);
    if (isNaN(d.getTime())) return { date: raw || '—', time: '' };
    return {
        date: d.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
        time: d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
    };
};

/** Minimal HTML-escaping for user-supplied booking fields before they're interpolated into email markup. */
function escapeHtml(value: string): string {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Derives a human-readable booking reference from the booking's real
 * database id (a Supabase UUID) — not a randomly invented value. Same
 * booking id always produces the same reference, so it's stable across
 * re-sends (e.g. if a booking is edited and re-confirmed).
 */
function bookingReference(id: string): string {
    const clean = (id || '').replace(/-/g, '').toUpperCase();
    return `ITS-${clean.slice(0, 8) || '00000000'}`;
}

const EMAIL_SUPPORT_EMAIL = 'italytaxiservicee@gmail.com';
const SITE_URL = 'https://www.italytaxiservice.com';

interface ClientConfirmationEmailArgs {
    reference: string;
    fullName: string;
    tripLabel: string;
    outboundHeading: string;
    outbound: { date: string; time: string };
    pickup: string;
    dropoff: string;
    passengers: number;
    luggage?: string | null;
    flightNumber?: string | null;
    hasReturn: boolean;
    returnHeading: string;
    ret: { date: string; time: string } | null;
    returnPickup?: string | null;
    returnDropoff?: string | null;
    returnFlightNumber?: string | null;
    adminNotes?: string | null;
    /** True for a chauffeur hire: relabels the trip card and shows the
     *  itinerary. False leaves the email byte-identical to before. */
    isChauffeur?: boolean;
    /** The stored itinerary (hours, stops, where the day ends). */
    itinerary?: string | null;
}

/** Renders one leg (outbound or return) of the trip-details card. */
function renderTripLeg(args: {
    heading: string;
    pickup: string;
    dropoff: string;
    date: string;
    time: string;
    passengers?: number;
    luggage?: string | null;
    flightNumber?: string | null;
    isFirst: boolean;
    /** A chauffeur hire starts and finishes rather than being picked up and
     *  dropped off, and its "drop-off" is a stand-in the server derived. */
    isChauffeur?: boolean;
}): string {
    const { heading, pickup, dropoff, date, time, passengers, luggage, flightNumber, isFirst, isChauffeur } = args;
    // No icons or small images here by design — inline SVG is silently stripped by
    // several major email clients (confirmed by live testing: Gmail removed every
    // <svg> icon in this card, and Outlook has similarly inconsistent support), and
    // a raster image small enough to sit beside a text field renders illegibly.
    // A thin left-border accent + uppercase label carries the same hierarchy using
    // only text and CSS, which every client renders identically.
    const field = (label: string, value: string) => `
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px;">
            <tr><td style="border-left:3px solid #C9A84C;padding:1px 0 1px 12px;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;color:#9AA0AB;text-transform:uppercase;">${label}</div>
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#0F1C2E;word-break:break-word;">${value}</div>
            </td></tr>
        </table>`;
    return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${isFirst ? '' : 'margin-top:24px;padding-top:24px;border-top:1px solid #ECE8DD;'}">
        <tr>
            <td style="padding-bottom:4px;">
                <span style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;color:#B3A170;text-transform:uppercase;">${escapeHtml(heading)}</span>
            </td>
        </tr>
        <tr><td>
            ${field(isChauffeur ? 'Starts' : 'Pickup', `<span style="font-size:15px;">${escapeHtml(pickup)}</span>`)}
            ${field(isChauffeur ? 'Finishes' : 'Drop-off', `<span style="font-size:15px;">${escapeHtml(dropoff)}</span>`)}
            ${field(isChauffeur ? 'Starts At' : 'Date &amp; Time', `${escapeHtml(date)}${time ? ` · ${escapeHtml(time)}` : ''}`)}
            ${flightNumber ? field('Flight', escapeHtml(flightNumber)) : ''}
            ${passengers != null ? field('Passengers', String(passengers)) : ''}
            ${luggage ? field('Luggage', escapeHtml(luggage)) : ''}
        </td></tr>
    </table>`;
}

/** Builds the full client-facing "booking confirmed" email HTML. Table-based layout with inline styles throughout for maximum compatibility with Gmail, Outlook, Apple Mail and mobile mail apps. */
function buildClientConfirmationEmailHtml(args: ClientConfirmationEmailArgs): string {
    const { reference, fullName, tripLabel, outboundHeading, outbound, pickup, dropoff, passengers, luggage, flightNumber, hasReturn, returnHeading, ret, returnPickup, returnDropoff, returnFlightNumber, adminNotes, isChauffeur, itinerary } = args;

    const outboundLeg = renderTripLeg({
        heading: outboundHeading, pickup, dropoff, date: outbound.date, time: outbound.time,
        passengers, luggage, flightNumber, isFirst: true, isChauffeur,
    });

    const returnLeg = hasReturn && ret ? renderTripLeg({
        heading: returnHeading,
        pickup: returnPickup || '—',
        dropoff: returnDropoff || '—',
        date: ret.date, time: ret.time,
        flightNumber: returnFlightNumber,
        isFirst: false,
    }) : '';

    /* The hours and the stops the customer asked for, shown back to them so
     * they can check the day before it runs. Same card as "Good to Know" —
     * white-space:pre-wrap keeps the one-stop-per-line layout intact, which is
     * the whole point of storing it as text. Gated on both flags so a
     * transfer, which never carries an itinerary, renders exactly as before. */
    const itineraryBlock = isChauffeur && itinerary ? `
    <tr><td style="padding:0 32px 8px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FBF7ED;border-left:3px solid #C9A84C;border-radius:0 10px 10px 0;">
            <tr><td style="padding:16px 20px;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;color:#9AA0AB;text-transform:uppercase;margin-bottom:6px;">Your Itinerary</div>
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#4A5160;white-space:pre-wrap;">${escapeHtml(itinerary)}</div>
            </td></tr>
        </table>
    </td></tr>` : '';

    const notesBlock = adminNotes ? `
    <tr><td style="padding:0 32px 8px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FBF7ED;border-left:3px solid #C9A84C;border-radius:0 10px 10px 0;">
            <tr><td style="padding:16px 20px;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;color:#9AA0AB;text-transform:uppercase;margin-bottom:6px;">Good to Know</div>
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#4A5160;white-space:pre-wrap;">${escapeHtml(adminNotes)}</div>
            </td></tr>
        </table>
    </td></tr>` : '';

    const firstName = escapeHtml((fullName || '').split(' ')[0] || fullName || 'there');

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>Your Italy Taxi Service Booking is Confirmed</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<![endif]-->
<style>
  body,table,td { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
  table,td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
  img { -ms-interpolation-mode:bicubic; border:0; }
  body { margin:0; padding:0; width:100%!important; background:#F0EEE8; }
  @media only screen and (max-width:600px) {
    .its-container { width:100%!important; }
    .its-px { padding-left:20px!important; padding-right:20px!important; }
    .its-stack td { display:block!important; width:100%!important; padding-left:0!important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#F0EEE8;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">Your ${isChauffeur ? 'chauffeur hire' : 'transfer'} is confirmed — reference ${escapeHtml(reference)}. ${isChauffeur ? 'Starts' : 'Pickup'}: ${escapeHtml(pickup)}.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F0EEE8;">
    <tr>
      <td align="center" style="padding:32px 12px;">
        <table role="presentation" class="its-container" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:#FFFFFF;border-radius:16px;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td class="its-px" style="background:#0F1C2E;padding:26px 32px 22px;text-align:center;">
              <img src="${SITE_URL}/images/logo.png" width="176" height="80" alt="ITALY TAXI SERVICE" style="display:block;margin:0 auto;border:0;max-width:176px;color:#F4C430;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:800;letter-spacing:1.5px;">
            </td>
          </tr>

          <!-- Confirmation status -->
          <tr>
            <td class="its-px" style="background:#0F1C2E;padding:4px 32px 34px;text-align:center;">
              <table role="presentation" align="center" cellpadding="0" cellspacing="0"><tr>
                <td style="background:#C9A84C;border-radius:20px;padding:7px 16px;">
                  <span style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:800;letter-spacing:1.2px;color:#0F1C2E;">&#10003;&nbsp; BOOKING CONFIRMED</span>
                </td>
              </tr></table>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:23px;font-weight:800;color:#FFFFFF;margin:18px 0 8px;line-height:1.3;">Your ${isChauffeur ? 'Chauffeur Hire' : 'Transfer'} Is Confirmed</div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#C7CCD6;max-width:400px;margin:0 auto;">Thank you for choosing Italy Taxi Service, ${firstName}. Your ${escapeHtml(tripLabel.toLowerCase())} has been successfully confirmed.</div>
            </td>
          </tr>

          <!-- Booking reference -->
          <tr>
            <td class="its-px" style="padding:22px 32px 0;text-align:center;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;color:#9AA0AB;text-transform:uppercase;">Booking Reference</div>
              <div style="font-family:'Courier New',Courier,monospace;font-size:17px;font-weight:700;color:#0F1C2E;letter-spacing:1px;margin-top:4px;">${escapeHtml(reference)}</div>
            </td>
          </tr>

          <!-- Trip details card -->
          <tr>
            <td class="its-px" style="padding:22px 32px 6px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #ECE8DD;border-radius:14px;">
                <tr><td style="padding:22px 22px 24px;">
                  ${outboundLeg}
                  ${returnLeg}
                </td></tr>
              </table>
            </td>
          </tr>

          ${itineraryBlock}${notesBlock}

          <!-- What happens next -->
          <tr>
            <td class="its-px" style="padding:30px 32px 6px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;color:#9AA0AB;text-transform:uppercase;margin-bottom:16px;">What Happens Next?</div>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:16px;">
                <tr>
                  <td width="30" valign="top"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="width:22px;height:22px;border-radius:50%;background:#0F1C2E;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;color:#C9A84C;line-height:22px;">1</td></tr></table></td>
                  <td style="padding-left:12px;">
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:#0F1C2E;">Driver Assignment</div>
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#6B7280;margin-top:2px;">Your professional driver is assigned 24 hours before your journey.</div>
                  </td>
                </tr>
              </table>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:16px;">
                <tr>
                  <td width="30" valign="top"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="width:22px;height:22px;border-radius:50%;background:#0F1C2E;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;color:#C9A84C;line-height:22px;">2</td></tr></table></td>
                  <td style="padding-left:12px;">
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:#0F1C2E;">Driver Details</div>
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#6B7280;margin-top:2px;">We will contact you before your journey with your driver's name and contact details.</div>
                  </td>
                </tr>
              </table>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:6px;">
                <tr>
                  <td width="30" valign="top"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="width:22px;height:22px;border-radius:50%;background:#0F1C2E;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;color:#C9A84C;line-height:22px;">3</td></tr></table></td>
                  <td style="padding-left:12px;">
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:#0F1C2E;">Enjoy Your Journey</div>
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#6B7280;margin-top:2px;">Your driver will arrive at the agreed pickup location, ready when you are.</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Support -->
          <tr>
            <td class="its-px" style="padding:22px 32px 30px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8F6F1;border-radius:14px;">
                <tr><td style="padding:22px 24px;">
                  <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;color:#0F1C2E;margin-bottom:12px;">Need Help?</div>
                  <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;color:#9AA0AB;text-transform:uppercase;">Email</div>
                  <a href="mailto:${EMAIL_SUPPORT_EMAIL}" style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#0F1C2E;text-decoration:none;font-weight:700;">${EMAIL_SUPPORT_EMAIL}</a>
                  <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#9AA0AB;margin-top:10px;">Available 24/7 for assistance with your journey.</div>
                </td></tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="its-px" style="background:#0F1C2E;padding:26px 32px;text-align:center;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#FFFFFF;">Italy Taxi Service</div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#8B93A3;margin-top:4px;">Private Transfers Across Italy</div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#8B93A3;margin-top:14px;">
                <a href="https://www.italytaxiservice.com" style="color:#C9A84C;text-decoration:none;">Website</a>
                <span style="color:#3C465C;">&nbsp;&middot;&nbsp;</span>
                <a href="mailto:${EMAIL_SUPPORT_EMAIL}" style="color:#C9A84C;text-decoration:none;">Contact Us</a>
                <span style="color:#3C465C;">&nbsp;&middot;&nbsp;</span>
                <a href="https://www.italytaxiservice.com/cancellation-refund-policy" style="color:#C9A84C;text-decoration:none;">Cancellation &amp; Refunds</a>
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Confirms a booking and sends the confirmation email — built to match
 * exactly what the admin selected/edited in the CRM's Confirm & Send modal:
 *   - 'outbound': only the outbound leg is included.
 *   - 'both' / 'roundtrip': both legs are included, with copy that frames
 *     them as either two separate transfers or a single round trip.
 * Any edits made in the modal (time, pickup, flight number, notes, etc.) are
 * persisted to the booking row first, so the email always reflects the
 * latest, corrected details rather than what the client originally submitted.
 */
export async function confirmBookingAction(id: string, booking: ConfirmBookingInput) {
    const supabase = getServiceSupabase();

    const hasReturn = booking.trip_selection !== 'outbound';

    const updatePayload: Record<string, any> = {
        status: 'confirmed',
        full_name: booking.full_name,
        email: booking.email,
        phone: booking.phone,
        pickup_location: booking.pickup_location,
        dropoff_location: booking.dropoff_location,
        booking_datetime: booking.booking_datetime,
        passengers: booking.passengers,
        luggage: booking.luggage || null,
        flight_number: booking.flight_number || null,
        trip_selection: booking.trip_selection,
        has_return_trip: hasReturn,
        return_pickup_location: hasReturn ? (booking.return_pickup_location || null) : null,
        return_dropoff_location: hasReturn ? (booking.return_dropoff_location || null) : null,
        return_datetime: hasReturn ? (booking.return_datetime || null) : null,
        return_flight_number: hasReturn ? (booking.return_flight_number || null) : null,
        admin_notes: booking.admin_notes || null,
    };

    let { error } = await supabase.from('bookings').update(updatePayload).eq('id', id);
    if (error && /column .* does not exist/i.test(error.message)) {
        // Pre-migration schema — fall back to just flipping status so confirmation
        // still works; run add_bookings_return_trip_fields.sql to enable the rest.
        ({ error } = await supabase.from('bookings').update({ status: 'confirmed' }).eq('id', id));
    }
    if (error) throw new Error(error.message);

    const outbound = formatWhen(booking.booking_datetime);
    const ret = hasReturn ? formatWhen(booking.return_datetime || '') : null;

    /* A chauffeur hire is stored with trip_selection 'outbound', so without
     * this it would be announced to the customer as a "One-Way Transfer" with
     * a derived drop-off and no mention of the hours or stops they asked for. */
    const isChauffeur = isChauffeurServiceType(booking.service_type);

    const tripLabel = isChauffeur ? 'Chauffeur Hire'
        : booking.trip_selection === 'outbound' ? 'One-Way Transfer'
            : booking.trip_selection === 'both' ? 'Two Transfers'
                : 'Round Trip';

    // ── Admin notification ──────────────────────────────────────────────
    try {
        const adminReturnRow = hasReturn && ret ? `
            <h3 style="margin:24px 0 10px;font-size:14px;color:#0F1C2E">Return Trip</h3>
            <table style="border-collapse:collapse;width:100%">
                <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Pickup</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.return_pickup_location || '—'}</td></tr>
                <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Dropoff</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.return_dropoff_location || '—'}</td></tr>
                <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Date &amp; Time</strong></td><td style="padding:10px;border:1px solid #ddd">${ret.date} at ${ret.time}</td></tr>
                ${booking.return_flight_number ? `<tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Flight No.</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.return_flight_number}</td></tr>` : ''}
            </table>
        ` : '';

        await sendEmail({
            to: ADMIN_EMAIL,
            subject: `✅ Booking Confirmed (${tripLabel}) — ${booking.full_name}`,
            html: `
                <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
                    <h2 style="color:#0F1C2E">Booking Confirmed — ${tripLabel}</h2>
                    <p style="color:#555">You have confirmed the following booking in the CRM dashboard.</p>
                    <table style="border-collapse:collapse;width:100%;margin:20px 0">
                        <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Name</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.full_name}</td></tr>
                        <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Email</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.email}</td></tr>
                        <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Phone</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.phone}</td></tr>
                        <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Passengers</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.passengers}</td></tr>
                        ${booking.luggage ? `<tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Luggage</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.luggage}</td></tr>` : ''}
                    </table>
                    <h3 style="margin:24px 0 10px;font-size:14px;color:#0F1C2E">${isChauffeur ? 'Chauffeur Hire' : 'Outbound Trip'}</h3>
                    <table style="border-collapse:collapse;width:100%">
                        <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>${isChauffeur ? 'Starts' : 'Pickup'}</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.pickup_location}</td></tr>
                        <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>${isChauffeur ? 'Finishes' : 'Dropoff'}</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.dropoff_location}</td></tr>
                        <tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>${isChauffeur ? 'Starts At' : 'Date &amp; Time'}</strong></td><td style="padding:10px;border:1px solid #ddd">${outbound.date} at ${outbound.time}</td></tr>
                        ${isChauffeur && booking.service_type ? `<tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Service</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.service_type}</td></tr>` : ''}
                        ${booking.flight_number ? `<tr><td style="padding:10px;border:1px solid #ddd;background:#f9f9f9"><strong>Flight No.</strong></td><td style="padding:10px;border:1px solid #ddd">${booking.flight_number}</td></tr>` : ''}
                    </table>
                    ${isChauffeur && booking.customer_message ? `<h3 style="margin:24px 0 10px;font-size:14px;color:#0F1C2E">Itinerary</h3><p style="color:#555;white-space:pre-wrap">${booking.customer_message}</p>` : ''}
                    ${adminReturnRow}
                    ${booking.admin_notes ? `<h3 style="margin:24px 0 10px;font-size:14px;color:#0F1C2E">Notes</h3><p style="color:#555;white-space:pre-wrap">${booking.admin_notes}</p>` : ''}
                    <p style="color:#999;font-size:12px;margin-top:20px">Italy Taxi Service — CRM System</p>
                </div>
            `,
        });
    } catch (e) {
        console.error('[CRM] Admin confirmation email failed:', e);
    }

    // ── Client confirmation email ───────────────────────────────────────
    try {
        const outboundHeading = isChauffeur ? 'Chauffeur Hire'
            : booking.trip_selection === 'roundtrip' ? 'Outbound Trip'
                : (hasReturn ? 'Transfer 1' : 'Trip Details');
        const returnHeading = booking.trip_selection === 'roundtrip' ? 'Return Trip' : 'Transfer 2';
        const subjectLabel = isChauffeur ? 'Chauffeur Hire'
            : booking.trip_selection === 'roundtrip' ? 'Round Trip'
                : booking.trip_selection === 'both' ? 'Transfers' : 'Booking';
        const reference = bookingReference(id);

        await sendEmail({
            to: booking.email,
            subject: `Your Italy Taxi ${subjectLabel} is Confirmed — ${reference}`,
            html: buildClientConfirmationEmailHtml({
                reference,
                fullName: booking.full_name,
                tripLabel,
                outboundHeading,
                outbound,
                pickup: booking.pickup_location,
                dropoff: booking.dropoff_location,
                passengers: booking.passengers,
                luggage: booking.luggage,
                flightNumber: booking.flight_number,
                hasReturn,
                returnHeading,
                ret,
                returnPickup: booking.return_pickup_location,
                returnDropoff: booking.return_dropoff_location,
                returnFlightNumber: booking.return_flight_number,
                adminNotes: booking.admin_notes,
                isChauffeur,
                itinerary: booking.customer_message,
            }),
        });
    } catch (e) {
        console.error('[CRM] Client confirmation email failed:', e);
    }

    revalidatePath('/crm');
    return { success: true };
}

export async function sendClientEmailAction(to: string, clientName: string, subject: string, body: string) {
    if (!to || !subject || !body) throw new Error('To, subject and body are required.');

    const htmlBody = body.replace(/\n/g, '<br>');

    await sendEmail({
        to,
        replyTo: ADMIN_EMAIL,
        subject,
        html: `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
                <div style="background:#0F1C2E;padding:32px;text-align:center;border-radius:12px 12px 0 0">
                    <h1 style="color:#C9A84C;margin:0;font-size:24px;letter-spacing:-0.5px">Italy Taxi Service</h1>
                    <p style="color:#ffffff99;font-size:11px;margin:8px 0 0;letter-spacing:2px;text-transform:uppercase">Premium Transfers Across Italy</p>
                </div>
                <div style="background:#ffffff;padding:40px;border:1px solid #eee;border-top:none">
                    <p style="color:#555;font-size:15px;line-height:1.8">Dear <strong>${clientName}</strong>,</p>
                    <div style="color:#333;font-size:15px;line-height:1.8;margin:20px 0">${htmlBody}</div>
                    <hr style="border:none;border-top:1px solid #eee;margin:32px 0">
                    <p style="color:#888;font-size:13px;line-height:1.6">
                        Best regards,<br>
                        <strong style="color:#0F1C2E">Italy Taxi Service Team</strong><br>
                        📧 <a href="mailto:italytaxiservicee@gmail.com" style="color:#C9A84C">italytaxiservicee@gmail.com</a>
                    </p>
                </div>
                <div style="background:#f9f9f9;padding:20px;text-align:center;border:1px solid #eee;border-top:none;border-radius:0 0 12px 12px">
                    <p style="color:#999;font-size:11px;margin:0">Italy Taxi Service &middot; italytaxiservice.com</p>
                </div>
            </div>
        `,
    });

    return { success: true };
}

export async function deleteContactAction(id: string) {
    try {
        const supabase = getServiceSupabase();
        const { error } = await supabase.from('contacts').delete().eq('id', id);
        
        if (error) {
            console.error('[CRM Action] Error deleting contact:', error);
            throw new Error(error.message);
        }
        
        revalidatePath('/crm');
        return { success: true };
    } catch (e: any) {
        console.error('[CRM Action] Exception deleting contact:', e);
        throw new Error(e.message || 'Failed to delete contact');
    }
}

export interface CreateManualLeadInput {
    full_name: string;
    email?: string;
    phone?: string;
    pickup_location: string;
    dropoff_location: string;
    booking_datetime: string;
    passengers: number;
    luggage?: string;
    flight_number?: string;
    source_form: string;
    status: 'pending' | 'confirmed' | 'cancelled';
    trip_selection: TripSelection;
    has_return_trip: boolean;
    return_pickup_location?: string;
    return_dropoff_location?: string;
    return_datetime?: string;
    return_flight_number?: string;
    admin_notes?: string;
    /* Carry the same two columns a website lead uses, so a chauffeur hire
     * entered by hand records its itinerary exactly the way the public form
     * does. Both are display-and-search only in the CRM and in the emails —
     * nothing branches on their value. Omitted on an ordinary transfer, where
     * they stay null and the row is byte-identical to before. */
    service_type?: string;
    customer_message?: string;
}

export async function createManualLeadAction(input: CreateManualLeadInput) {
    try {
        const supabase = getServiceSupabase();

        if (!input.full_name || !input.pickup_location || !input.dropoff_location || !input.booking_datetime) {
            throw new Error('Full name, pickup location, drop-off location, and trip date & time are required.');
        }

        const payload: Record<string, any> = {
            full_name: input.full_name,
            email: input.email ? input.email.trim() : '',
            phone: input.phone ? input.phone.trim() : '',
            pickup_location: input.pickup_location,
            dropoff_location: input.dropoff_location,
            booking_datetime: input.booking_datetime,
            passengers: Number(input.passengers) || 1,
            luggage: input.luggage || null,
            flight_number: input.flight_number || null,
            source_form: input.source_form || 'WhatsApp',
            status: input.status || 'confirmed',
            trip_selection: input.trip_selection || 'outbound',
            has_return_trip: input.has_return_trip || false,
            return_pickup_location: input.has_return_trip ? (input.return_pickup_location || null) : null,
            return_dropoff_location: input.has_return_trip ? (input.return_dropoff_location || null) : null,
            return_datetime: input.has_return_trip ? (input.return_datetime || null) : null,
            return_flight_number: input.has_return_trip ? (input.return_flight_number || null) : null,
            admin_notes: input.admin_notes || null,
            service_type: input.service_type || null,
            customer_message: input.customer_message || null,
        };

        let { data, error } = await supabase.from('bookings').insert([payload]).select('*').single();
        if (error && /column .* does not exist/i.test(error.message)) {
            // Fallback for missing return trip columns if table hasn't migrated
            const fallbackPayload = {
                full_name: payload.full_name,
                email: payload.email,
                phone: payload.phone,
                pickup_location: payload.pickup_location,
                dropoff_location: payload.dropoff_location,
                booking_datetime: payload.booking_datetime,
                passengers: payload.passengers,
                status: payload.status,
                source_form: payload.source_form,
                luggage: payload.luggage,
            };
            const res = await supabase.from('bookings').insert([fallbackPayload]).select('*').single();
            if (res.error) throw new Error(res.error.message);
            data = res.data;
        } else if (error) {
            throw new Error(error.message);
        }

        revalidatePath('/crm');
        return { success: true, data };
    } catch (e: any) {
        console.error('[CRM Action] Exception creating manual lead:', e);
        throw new Error(e.message || 'Failed to create manual lead');
    }
}

/* ────────────────────────────────────────────────────────────────────────────
 * Editing an existing lead.
 *
 * Deliberately separate from confirmBookingAction: that one forces
 * status -> 'confirmed' and emails the client and admin. Editing must be able
 * to correct a typo on an already-confirmed booking without re-notifying
 * anyone, so this action sends no email and only changes `status` if the
 * caller explicitly passes one.
 *
 * Only keys present on `input` are written, so a partial edit cannot blank a
 * field the form did not supply. `id` and `created_at` are never writable.
 * ──────────────────────────────────────────────────────────────────────────── */

export interface UpdateBookingInput {
    full_name?: string;
    email?: string | null;
    phone?: string | null;
    pickup_location?: string;
    dropoff_location?: string;
    booking_datetime?: string;
    flight_number?: string | null;
    passengers?: number | null;
    luggage?: string | null;
    trip_selection?: TripSelection;
    has_return_trip?: boolean;
    return_pickup_location?: string | null;
    return_dropoff_location?: string | null;
    return_datetime?: string | null;
    return_flight_number?: string | null;
    admin_notes?: string | null;
    status?: string;
    adults?: number | null;
    children?: number | null;
    child_ages?: string | null;
    customer_message?: string | null;
    locale?: string | null;
    luggage_cabin?: string | null;
    luggage_hold?: string | null;
    service_type?: string | null;
    source_form?: string | null;
    source_site?: string | null;
}

/** Columns a CRM edit is allowed to write. `id`, `created_at` and
 *  `idempotency_key` are intentionally absent: the first two are identity and
 *  audit data, and the third is the duplicate-submission guard. */
const EDITABLE_BOOKING_COLUMNS = [
    'full_name', 'email', 'phone', 'pickup_location', 'dropoff_location',
    'booking_datetime', 'flight_number', 'passengers', 'luggage',
    'trip_selection', 'has_return_trip', 'return_pickup_location',
    'return_dropoff_location', 'return_datetime', 'return_flight_number',
    'admin_notes', 'status', 'adults', 'children', 'child_ages',
    'customer_message', 'locale', 'luggage_cabin', 'luggage_hold',
    'service_type', 'source_form', 'source_site',
] as const;

/** Pulls the offending column name out of either error shape Postgres/PostgREST
 *  can return for an unknown column, so we can drop it and retry. */
function missingColumnFrom(message: string): string | null {
    const schemaCache = message.match(/Could not find the '([^']+)' column/i);
    if (schemaCache) return schemaCache[1];
    const pgMissing = message.match(/column "?([a-z0-9_]+)"? of relation/i)
        || message.match(/column "?([a-z0-9_]+)"? does not exist/i);
    return pgMissing ? pgMissing[1] : null;
}

export async function updateBookingAction(id: string, input: UpdateBookingInput) {
    if (!id) throw new Error('A booking id is required.');

    try {
        const supabase = getServiceSupabase();

        const payload: Record<string, any> = {};
        for (const col of EDITABLE_BOOKING_COLUMNS) {
            if (Object.prototype.hasOwnProperty.call(input, col)) {
                payload[col] = (input as Record<string, any>)[col];
            }
        }

        if (Object.keys(payload).length === 0) {
            return { success: true, data: null, skippedColumns: [] as string[] };
        }

        // Keep the return-leg fields consistent with the trip type, exactly as
        // confirmBookingAction does, so a lead switched back to one-way does
        // not keep stale return details.
        if (payload.trip_selection !== undefined) {
            const hasReturn = payload.trip_selection !== 'outbound';
            payload.has_return_trip = hasReturn;
            if (!hasReturn) {
                payload.return_pickup_location = null;
                payload.return_dropoff_location = null;
                payload.return_datetime = null;
                payload.return_flight_number = null;
            }
        }

        // Retry past columns this database does not have yet (pre-migration
        // schemas), rather than failing the whole edit. Mirrors the fallback in
        // confirmBookingAction but preserves every column that does exist.
        const skippedColumns: string[] = [];
        for (let attempt = 0; attempt < EDITABLE_BOOKING_COLUMNS.length + 1; attempt++) {
            const { data, error } = await supabase
                .from('bookings')
                .update(payload)
                .eq('id', id)
                .select('*')
                .single();

            if (!error) {
                revalidatePath('/crm');
                return { success: true, data, skippedColumns };
            }

            const missing = missingColumnFrom(error.message || '');
            if (missing && Object.prototype.hasOwnProperty.call(payload, missing)) {
                delete payload[missing];
                skippedColumns.push(missing);
                if (Object.keys(payload).length === 0) {
                    console.warn('[CRM Action] updateBooking: no known columns left to write');
                    return { success: true, data: null, skippedColumns };
                }
                continue;
            }

            console.error('[CRM Action] Error updating booking:', error);
            throw new Error(error.message);
        }

        throw new Error('Could not update booking: too many unknown columns.');
    } catch (e: any) {
        console.error('[CRM Action] Exception updating booking:', e);
        throw new Error(e.message || 'Failed to update booking');
    }
}
