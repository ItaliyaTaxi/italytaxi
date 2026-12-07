'use client';

import { useActionState, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { submitBooking } from '@/app/actions/booking';
import TurnstileWidget from './TurnstileWidget';
import { openLiveChat } from './LiveChat';
import { HONEYPOT_FIELD } from '@/lib/security/antiSpam';
import {
    MapPin, CalendarClock, Users, ArrowRight, ArrowLeft, ShieldCheck,
    MessageCircle, User, Mail, Phone, Luggage, Plane, Check, Repeat,
} from 'lucide-react';

/**
 * HeroBookingForm — the whole booking request, in the hero, in steps.
 *
 * ## What changed and why
 *
 * This used to collect four journey fields and then `router.push()` to
 * /book-now, where the visitor met the full form and had to start again with
 * the personal questions. Clarity session recordings showed what that costs:
 * visitors fill the hero card, land on a new page, and leave. A page
 * navigation mid-flow is an exit point, and this one sat exactly where intent
 * was highest.
 *
 * So the navigation is gone. The same form the /book-now page uses is now
 * completed in place, in two or three steps:
 *
 *   step 1  WHERE and WHEN  — pickup, drop-off, date/time, passengers
 *   step 2  WHO             — name, email, phone, bags, flight number
 *   step 3  RETURN LEG      — only if the visitor asks for one
 *
 * Nothing about the submission changed. Same server action (`submitBooking`),
 * same field names, same Turnstile action, same honeypot, same CRM record,
 * same emails. The /book-now page and its BookingForm are untouched and still
 * work exactly as they did — this is a second door into one unchanged room.
 *
 * ## Why every field stays mounted
 *
 * Inactive steps are hidden with the `hidden` attribute rather than
 * unmounted, so their values are still in the form when it is finally
 * submitted. `required` is applied only to the step on screen: a `required`
 * field inside a `display:none` container makes the browser refuse to submit
 * with "an invalid form control is not focusable", and the visitor gets a
 * form that silently does nothing. Each step is instead gated by its own
 * check before the visitor can advance, and the server re-validates all of
 * it regardless — the browser has never been the authority here.
 *
 * ## The card must stay short
 *
 * It sits in the hero on ~1,000 pages. Step one is the same four fields as
 * before, so the hero is exactly as tall as it was; the later steps replace
 * those fields rather than extending the card.
 */

// Must match TURNSTILE_ACTIONS.booking in lib/security/turnstile.ts. A literal,
// so the server-only verifier is not pulled into the client bundle.
const TURNSTILE_ACTION = 'booking-quote';

const initialState = { success: false, message: '' };

/* Values must match BookingForm's, because both forms feed one lead model and
   the owner reads the result in one CRM.

   Passengers in particular is not cosmetic: booking.ts does
   `Number(formData.get('passengers')) || 1`, so a value of "8+" parses to NaN
   and silently becomes a booking for ONE passenger. The label says 8+, the
   value stays numeric. */
const PASSENGER_OPTIONS: { value: string; label: string }[] = [
    { value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' },
    { value: '4', label: '4' }, { value: '5', label: '5' }, { value: '6', label: '6' },
    { value: '7', label: '7' }, { value: '8', label: '8+' },
];

const LUGGAGE_OPTIONS: { value: string; label: string }[] = [
    { value: 'Hand luggage only', label: 'Hand luggage only' },
    { value: '1', label: '1 suitcase' },
    { value: '2', label: '2 suitcases' },
    { value: '3', label: '3 suitcases' },
    { value: '4', label: '4 suitcases' },
    { value: '5', label: '5 suitcases' },
    { value: '6', label: '6 suitcases' },
    { value: '7+', label: '7+ suitcases' },
];

export default function HeroBookingForm() {
    const pathname = usePathname();
    const [state, formAction, isPending] = useActionState(submitBooking, initialState);

    const [step, setStep] = useState(1);
    const [stepError, setStepError] = useState('');

    // Step 1 — the journey.
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [datetime, setDatetime] = useState('');
    const [passengers, setPassengers] = useState('');

    // Step 2 — the person.
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [returnTrip, setReturnTrip] = useState(false);

    // Step 3 — the return leg.
    const [returnPickup, setReturnPickup] = useState('');
    const [returnDropoff, setReturnDropoff] = useState('');
    const [returnDatetime, setReturnDatetime] = useState('');

    /* A Turnstile token is redeemed exactly once at siteverify, so a rejected
       attempt needs a fresh challenge. Remounting the widget (by changing its
       key) is how that is requested. This must happen after the server
       answers, never during submission — doing it from the submit handler
       races React's serialisation of the form and sends an empty token. */
    const [token, setToken] = useState('');
    const [attempt, setAttempt] = useState(0);

    /* eslint-disable react-hooks/set-state-in-effect */
    useEffect(() => {
        if (state.message && !state.success) {
            setAttempt((n) => n + 1);
            setToken('');
        }
    }, [state]);
    /* eslint-enable react-hooks/set-state-in-effect */

    const lastStep = returnTrip ? 3 : 2;
    const totalSteps = returnTrip ? 3 : 2;

    /** Gate for leaving a step. Returns an empty string when the step is complete. */
    function whatsMissing(which: number): string {
        if (which === 1) {
            if (!pickup.trim()) return 'Where should the driver collect you?';
            if (!dropoff.trim()) return 'Where are you going?';
            if (!datetime) return 'Pick the date and time of your transfer.';
            if (!passengers) return 'How many passengers are travelling?';
            return '';
        }
        if (which === 2) {
            if (!name.trim()) return 'Please add your name.';
            if (!email.trim()) return 'Please add an email address — the quote is sent there.';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'That email address does not look right.';
            if (!phone.trim()) return 'Please add a phone number.';
            return '';
        }
        if (which === 3) {
            if (!returnPickup.trim()) return 'Where should we collect you for the return?';
            if (!returnDropoff.trim()) return 'Where is the return journey going?';
            if (!returnDatetime) return 'Pick the date and time of the return.';
            return '';
        }
        return '';
    }

    function goNext() {
        const missing = whatsMissing(step);
        if (missing) { setStepError(missing); return; }
        setStepError('');
        setStep((s) => s + 1);
    }

    function goBack() {
        setStepError('');
        setStep((s) => Math.max(1, s - 1));
    }

    /* The final submit is a real submit button, so this only has to stop a
       half-finished form from reaching the server; it is not the validation. */
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        const missing = whatsMissing(1) || whatsMissing(2) || (returnTrip ? whatsMissing(3) : '');
        if (missing) {
            e.preventDefault();
            setStepError(missing);
        }
    }

    /** Mirror the outbound journey into the return leg, reversed. */
    function swapForReturn() {
        setReturnPickup(dropoff);
        setReturnDropoff(pickup);
    }

    const field =
        /* text-base is load-bearing, not styling: any form control under 16px
           makes iOS Safari zoom the page in on focus and never zoom back. */
        'w-full rounded-lg border border-gray-200 bg-[#F7F8FA] px-3 py-2.5 text-base text-navy ' +
        'placeholder:text-gray-400 focus:outline-none focus:border-gold focus:bg-white ' +
        'focus:ring-2 focus:ring-gold/25 transition appearance-none';

    const labelCls =
        'flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-wider text-gray-500 mb-1';

    // ── Sent ──────────────────────────────────────────────────────────────
    if (state.success) {
        return (
            <div className="w-full max-w-md lg:max-w-none bg-white rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
                <div className="bg-navy px-5 py-3.5">
                    <p className="text-white font-montserrat text-[1.05rem] font-semibold leading-tight">
                        Request received
                    </p>
                </div>
                <div className="p-6 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                        <Check className="w-6 h-6 text-emerald-600" />
                    </div>
                    <p className="text-navy text-[0.95rem] font-semibold">Thank you{name ? `, ${name.split(' ')[0]}` : ''}.</p>
                    <p className="text-gray-500 text-[0.85rem] leading-relaxed">
                        We have your journey details. Shortly we will email you the quotation.
                    </p>
                    <button
                        type="button"
                        onClick={openLiveChat}
                        className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-navy underline underline-offset-2 hover:text-gold transition"
                    >
                        <MessageCircle className="w-3.5 h-3.5" /> Need it sooner? Use live chat
                    </button>
                </div>
            </div>
        );
    }

    return (
        <form
            action={formAction}
            onSubmit={handleSubmit}
            className="w-full max-w-md lg:max-w-none bg-white rounded-2xl shadow-2xl shadow-black/40 overflow-hidden"
        >
            {/* Carried with the submission, unchanged in shape — the server
                reads these exactly as it does from the /book-now form. The
                page path rides along in source_form so the owner can see
                which page produced the lead. */}
            {/* Plain ASCII on purpose: this string lands in the database, in
                two emails and in whatever the owner exports from the CRM, and
                a punctuation dash buys nothing in return for that exposure. */}
            <input type="hidden" name="source_form" value={`Hero Form (${pathname})`} />

            {/* Honeypot: off-screen rather than display:none, out of the tab
                order and the accessibility tree, and readOnly so that no
                browser autofill or password manager can put a value in it.
                See lib/security/antiSpam.ts for why that last part matters. */}
            <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                <label htmlFor={`hero-${HONEYPOT_FIELD}`}>Leave this field empty</label>
                <input
                    id={`hero-${HONEYPOT_FIELD}`}
                    name={HONEYPOT_FIELD}
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    readOnly
                    defaultValue=""
                    data-lpignore="true"
                    data-1p-ignore="true"
                    data-bwignore="true"
                    data-form-type="other"
                />
            </div>

            <div className="bg-navy px-5 py-3.5">
                <div className="flex items-baseline justify-between gap-3">
                    <p className="text-white font-montserrat text-[1.05rem] font-semibold leading-tight">
                        {step === 1 ? 'Get your transfer quote' : step === 2 ? 'Where shall we send it?' : 'Your return journey'}
                    </p>
                    <span className="text-white/50 text-[0.7rem] font-semibold shrink-0">
                        Step {step} of {totalSteps}
                    </span>
                </div>

                {/* Progress. Three thin bars read faster than a number and
                    show how little is left, which is the point. */}
                <div className="flex gap-1.5 mt-2.5">
                    {Array.from({ length: totalSteps }, (_, i) => (
                        <span
                            key={i}
                            className={`h-1 flex-1 rounded-full transition-colors ${i < step ? 'bg-gold' : 'bg-white/20'}`}
                        />
                    ))}
                </div>

                {step === 1 && (
                    <p className="text-white/70 text-[0.75rem] mt-2.5 leading-snug">
                        Fill in the form to get your quote by email, or{' '}
                        <button
                            type="button"
                            onClick={openLiveChat}
                            className="inline-flex items-center gap-1 text-gold font-semibold underline underline-offset-2 hover:brightness-110 transition"
                        >
                            <MessageCircle className="w-3 h-3" />
                            use live chat
                        </button>
                    </p>
                )}
            </div>

            <div className="p-5 space-y-3">
                {/* ── Step 1: the journey ─────────────────────────────── */}
                <div hidden={step !== 1} className="space-y-3">
                    <label className="block">
                        <span className={labelCls}><MapPin className="w-3.5 h-3.5 text-gold" /> Pickup</span>
                        <input
                            name="pickup"
                            type="text"
                            required={step === 1}
                            value={pickup}
                            onChange={(e) => setPickup(e.target.value)}
                            placeholder="Airport, hotel or address"
                            className={field}
                            autoComplete="off"
                        />
                    </label>

                    <label className="block">
                        <span className={labelCls}><MapPin className="w-3.5 h-3.5 text-gold" /> Drop-off</span>
                        <input
                            name="dropoff"
                            type="text"
                            required={step === 1}
                            value={dropoff}
                            onChange={(e) => setDropoff(e.target.value)}
                            placeholder="Where are you going?"
                            className={field}
                            autoComplete="off"
                        />
                    </label>

                    <div className="grid grid-cols-[1.35fr_0.65fr] gap-3">
                        <label className="block min-w-0">
                            <span className={labelCls}><CalendarClock className="w-3.5 h-3.5 text-gold" /> Date &amp; time</span>
                            <input
                                name="datetime"
                                type="datetime-local"
                                required={step === 1}
                                value={datetime}
                                onChange={(e) => setDatetime(e.target.value)}
                                className={field}
                            />
                        </label>

                        <label className="block min-w-0">
                            <span className={labelCls}><Users className="w-3.5 h-3.5 text-gold" /> Guests</span>
                            <select
                                name="passengers"
                                required={step === 1}
                                value={passengers}
                                onChange={(e) => setPassengers(e.target.value)}
                                className={`${field} [&>option]:text-black`}
                            >
                                <option value="">—</option>
                                {PASSENGER_OPTIONS.map((o) => (
                                    <option key={o.value} value={o.value}>{o.label}</option>
                                ))}
                            </select>
                        </label>
                    </div>
                </div>

                {/* ── Step 2: the person ──────────────────────────────── */}
                <div hidden={step !== 2} className="space-y-3">
                    <label className="block">
                        <span className={labelCls}><User className="w-3.5 h-3.5 text-gold" /> Full name</span>
                        <input
                            name="name"
                            type="text"
                            required={step === 2}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            className={field}
                            autoComplete="name"
                        />
                    </label>

                    <label className="block">
                        <span className={labelCls}><Mail className="w-3.5 h-3.5 text-gold" /> Email</span>
                        <input
                            name="email"
                            type="email"
                            required={step === 2}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className={field}
                            autoComplete="email"
                        />
                    </label>

                    <label className="block">
                        <span className={labelCls}><Phone className="w-3.5 h-3.5 text-gold" /> Phone</span>
                        <input
                            name="phone"
                            type="tel"
                            required={step === 2}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+39 XXX XXX XXXX"
                            className={field}
                            autoComplete="tel"
                        />
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                        <label className="block min-w-0">
                            <span className={labelCls}><Luggage className="w-3.5 h-3.5 text-gold" /> Bags</span>
                            <select name="luggage" className={`${field} [&>option]:text-black`}>
                                <option value="">—</option>
                                {LUGGAGE_OPTIONS.map((o) => (
                                    <option key={o.value} value={o.value}>{o.label}</option>
                                ))}
                            </select>
                        </label>

                        <label className="block min-w-0">
                            <span className={labelCls}><Plane className="w-3.5 h-3.5 text-gold" /> Flight</span>
                            <input
                                name="flight_number"
                                type="text"
                                placeholder="Optional"
                                className={field}
                                autoComplete="off"
                            />
                        </label>
                    </div>

                    <label className="flex items-center gap-2.5 cursor-pointer select-none pt-0.5">
                        <input
                            type="checkbox"
                            name="return_trip"
                            checked={returnTrip}
                            onChange={(e) => setReturnTrip(e.target.checked)}
                            className="w-4 h-4 accent-[#C9A84C]"
                        />
                        <span className="text-[0.8rem] font-semibold text-navy flex items-center gap-1.5">
                            <Repeat className="w-3.5 h-3.5 text-gold" /> Add a return trip
                        </span>
                    </label>
                </div>

                {/* ── Step 3: the return leg ──────────────────────────── */}
                <div hidden={step !== 3} className="space-y-3">
                    <button
                        type="button"
                        onClick={swapForReturn}
                        className="text-[0.72rem] font-bold uppercase tracking-wider text-navy underline underline-offset-2 hover:text-gold transition"
                    >
                        Reverse my outbound journey ↺
                    </button>

                    <label className="block">
                        <span className={labelCls}><MapPin className="w-3.5 h-3.5 text-gold" /> Return pickup</span>
                        <input
                            name="return_pickup"
                            type="text"
                            required={step === 3}
                            value={returnPickup}
                            onChange={(e) => setReturnPickup(e.target.value)}
                            placeholder="Where we collect you"
                            className={field}
                            autoComplete="off"
                        />
                    </label>

                    <label className="block">
                        <span className={labelCls}><MapPin className="w-3.5 h-3.5 text-gold" /> Return drop-off</span>
                        <input
                            name="return_dropoff"
                            type="text"
                            required={step === 3}
                            value={returnDropoff}
                            onChange={(e) => setReturnDropoff(e.target.value)}
                            placeholder="Where you are going"
                            className={field}
                            autoComplete="off"
                        />
                    </label>

                    <div className="grid grid-cols-[1.35fr_0.65fr] gap-3">
                        <label className="block min-w-0">
                            <span className={labelCls}><CalendarClock className="w-3.5 h-3.5 text-gold" /> Return date &amp; time</span>
                            <input
                                name="return_datetime"
                                type="datetime-local"
                                required={step === 3}
                                value={returnDatetime}
                                onChange={(e) => setReturnDatetime(e.target.value)}
                                className={field}
                            />
                        </label>

                        <label className="block min-w-0">
                            <span className={labelCls}><Plane className="w-3.5 h-3.5 text-gold" /> Flight</span>
                            <input
                                name="return_flight_number"
                                type="text"
                                placeholder="Optional"
                                className={field}
                                autoComplete="off"
                            />
                        </label>
                    </div>
                </div>

                {/* Turnstile, from step 2 onward: it needs a moment to solve,
                    and mounting it here means the token is ready by the time
                    the visitor has typed their details. Mounting it on step 1
                    would make the very first thing in the hero a challenge
                    widget, which is exactly the friction being removed. */}
                {step >= 2 && (
                    <TurnstileWidget key={attempt} action={TURNSTILE_ACTION} onToken={setToken} className="pt-1" />
                )}

                {(stepError || (state.message && !state.success)) && (
                    <p className="text-[0.8rem] text-red-600 leading-snug">
                        {stepError || state.message}
                    </p>
                )}

                {/* ── Controls ────────────────────────────────────────── */}
                <div className="flex items-center gap-2 pt-0.5">
                    {step > 1 && (
                        <button
                            type="button"
                            onClick={goBack}
                            className="shrink-0 px-3 py-3 rounded-lg border border-gray-200 text-navy hover:bg-gray-50 transition"
                            aria-label="Back to the previous step"
                        >
                            <ArrowLeft className="w-4 h-4" />
                        </button>
                    )}

                    {step < lastStep ? (
                        <button
                            type="button"
                            onClick={goNext}
                            className="flex-1 bg-gold text-navy font-bold py-3 rounded-lg hover:brightness-95 active:brightness-90 transition inline-flex items-center justify-center gap-2 text-[0.95rem] shadow-lg shadow-gold/25"
                        >
                            Continue
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    ) : (
                        <button
                            type="submit"
                            disabled={isPending || !token}
                            className={`flex-1 bg-gold text-navy font-bold py-3 rounded-lg transition inline-flex items-center justify-center gap-2 text-[0.95rem] shadow-lg shadow-gold/25 ${
                                isPending || !token ? 'opacity-70 cursor-not-allowed' : 'hover:brightness-95 active:brightness-90'
                            }`}
                        >
                            {isPending ? 'Sending…' : !token ? 'Checking your browser…' : 'Get my quote'}
                            {!isPending && token && <ArrowRight className="w-4 h-4" />}
                        </button>
                    )}
                </div>

                <p className="flex items-center justify-center gap-1.5 text-[0.7rem] text-gray-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    Written quote first &mdash; you confirm before booking
                </p>
            </div>
        </form>
    );
}
