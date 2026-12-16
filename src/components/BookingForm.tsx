'use client';

import { useActionState, useEffect, useState } from 'react';
import { submitBooking } from '@/app/actions/booking';
import TaxiButton from './TaxiButton';
import TurnstileWidget from './TurnstileWidget';
import { useLanguage } from '@/context/LanguageContext';
import { HONEYPOT_FIELD } from '@/lib/security/antiSpam';

// Must match TURNSTILE_ACTIONS.booking in lib/security/turnstile.ts. Kept as a
// literal so the server-only verifier is not pulled into the client bundle.
const TURNSTILE_ACTION = 'booking-quote';

const initialState = {
    success: false,
    message: '',
};

export default function BookingForm({ sourceName = 'Book Now Page' }: { sourceName?: string }) {
    const [state, formAction, isPending] = useActionState(submitBooking, initialState);
    // URL-based, so server and client render the same label on /it/ pages.
    const { isNativeItalianRoute } = useLanguage();

    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [datetime, setDatetime] = useState('');
    const [flight, setFlight] = useState('');
    const [passengers, setPassengers] = useState('');

    /* Step-one hand-off from HeroBookingForm, which collects pickup,
       drop-off, date/time and passenger count in the hero and sends them here
       as query parameters so a visitor who started above the fold does not
       retype anything.

       Read in an effect from window.location rather than with
       useSearchParams() on purpose. useSearchParams() requires a Suspense
       boundary and opts the whole page out of static rendering; this form
       appears on well over a thousand prerendered pages, so that would be a
       very expensive way to buy a convenience. An effect runs after hydration,
       costs those pages nothing, and the prefill is a progressive enhancement
       that simply does not apply when the parameters are absent.

       Purely additive: fields, validation, the server action, the CRM and the
       database are all untouched, and with no parameters present the form
       behaves exactly as before.

       The eslint-disable below is deliberate. Syncing state from the URL once
       after mount is exactly what an effect is for, and the alternatives are
       worse here: a lazy initialiser reads `window` during render and would
       produce a hydration mismatch on every prerendered page, and
       useSearchParams() costs static rendering across the whole site. The
       effect runs once, with an empty dependency array. */
    useEffect(() => {
        const p = new URLSearchParams(window.location.search);
        const take = (k: string) => (p.get(k) ?? '').slice(0, 200);
        const nextPickup = take('pickup');
        const nextDropoff = take('dropoff');
        const nextDatetime = take('datetime');
        const nextPassengers = take('passengers');
        if (!nextPickup && !nextDropoff && !nextDatetime && !nextPassengers) return;
        /* eslint-disable react-hooks/set-state-in-effect */
        if (nextPickup) setPickup(nextPickup);
        if (nextDropoff) setDropoff(nextDropoff);
        if (nextDatetime) setDatetime(nextDatetime);
        if (nextPassengers) setPassengers(nextPassengers);
        /* eslint-enable react-hooks/set-state-in-effect */
    }, []);

    /* Trip type. Replaces the old "Add Return Trip" checkbox with a three-way
       choice, because a chauffeur booking is not a point-to-point transfer at
       all: the customer hires the car and driver for a number of hours and
       sets their own stops, so there is no single drop-off to ask for.

       `return_trip` is still posted as a hidden field when "Round trip" is
       chosen. HeroBookingForm posts that same checkbox and submits to the same
       server action, so keeping the field means neither form changes meaning
       for the server and the hero form needs no edit at all. */
    type TripType = 'outbound' | 'roundtrip' | 'chauffeur';
    const [tripType, setTripType] = useState<TripType>('outbound');
    const returnTrip = tripType === 'roundtrip';
    const isChauffeur = tripType === 'chauffeur';

    const [returnPickup, setReturnPickup] = useState('');
    const [returnDropoff, setReturnDropoff] = useState('');
    const [returnDatetime, setReturnDatetime] = useState('');
    const [returnFlight, setReturnFlight] = useState('');

    // Chauffeur-at-disposal details.
    const [chauffeurHours, setChauffeurHours] = useState('');
    const [chauffeurFinish, setChauffeurFinish] = useState('');
    const [stops, setStops] = useState<{ location: string; hours: string }[]>([
        { location: '', hours: '' },
    ]);

    const MAX_STOPS = 8;
    const updateStop = (index: number, patch: Partial<{ location: string; hours: string }>) =>
        setStops((current) => current.map((s, i) => (i === index ? { ...s, ...patch } : s)));
    const addStop = () =>
        setStops((current) => (current.length >= MAX_STOPS ? current : [...current, { location: '', hours: '' }]));
    const removeStop = (index: number) =>
        setStops((current) => (current.length <= 1 ? current : current.filter((_, i) => i !== index)));

    // A Turnstile token is redeemed exactly once at siteverify, so a rejected
    // attempt needs a fresh challenge before the visitor can retry.
    //
    // This must happen *after* the server responds, never during submission.
    // Bumping `attempt` remounts the widget, which resets its hidden input to
    // an empty string; doing that from the submit event raced React's
    // serialisation of the form and sent an empty token to the server, which
    // then correctly refused it. The widget showed "Success!" throughout,
    // because the replacement widget solved its own challenge immediately.
    const [token, setToken] = useState('');
    const [attempt, setAttempt] = useState(0);

    // Syncing with Cloudflare's widget, which is an external system: a new
    // challenge can only be requested once the server's verdict is known. The
    // rule guards against cascading renders, which a single bump per failed
    // submission does not cause.
    /* eslint-disable react-hooks/set-state-in-effect */
    useEffect(() => {
        if (state.message && !state.success) {
            setAttempt((n) => n + 1);
            setToken('');
        }
    }, [state]);
    /* eslint-enable react-hooks/set-state-in-effect */

    const handleSwapToReturn = () => {
        setReturnPickup(dropoff);
        setReturnDropoff(pickup);
        setReturnDatetime(datetime);
        setReturnFlight(flight);
    };

    if (state.success) {
        return (
            <div className="taxi-form-container relative py-16 px-10 text-center animate-fade-in">
                <div className="form-bg-stars">
                    <div className="form-star"></div>
                    <div className="form-star"></div>
                    <div className="form-star"></div>
                </div>
                <div className="relative z-10 space-y-6">
                    <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-gold/30">
                        <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                    </div>
                    <h3 className="text-3xl font-bold text-white">Request Received</h3>
                    <p className="text-gray-300 leading-relaxed max-w-md mx-auto italic">
                        We received your request. Shortly we will send you an email with the quotation details.
                    </p>
                    <div className="pt-8">
                        <button
                            onClick={() => window.location.reload()}
                            className="text-gold border-b border-gold hover:text-white hover:border-white transition-all text-sm font-bold tracking-widest uppercase"
                        >
                            Submit Another Request
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="taxi-form-container relative">
            {/* Shooting Stars background */}
            <div className="form-bg-stars">
                <div className="form-star"></div>
                <div className="form-star"></div>
                <div className="form-star"></div>
                <div className="form-star"></div>
            </div>

            <div className="relative z-10">
                <header className="mb-10 text-center">
                    <p className="form-flicker-title">Secure Your <span>Transfer</span></p>
                    <h3 className="form-main-title uppercase">GET QUOTE</h3>
                </header>

                <form action={formAction} className="space-y-6">
                    <input type="hidden" name="source_form" value={sourceName} />

                    {/* Honeypot. Off-screen rather than display:none, which some
                        bots skip, and excluded from the tab order and the
                        accessibility tree so no real visitor ever reaches it.
                        readOnly because autofill and password managers were
                        filling it and getting real customers refused — see
                        lib/security/antiSpam.ts. FormData still carries a
                        value that a script has written, so bots are
                        unaffected by it. */}
                    <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                        <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
                        <input
                            id={HONEYPOT_FIELD}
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

                    {/* Trip type, asked first because it decides which fields
                        below are relevant. `trip_type` is the field the server
                        reads; `return_trip` is kept for the round-trip case so
                        the server contract is identical to before. */}
                    <input type="hidden" name="trip_type" value={tripType} />
                    {returnTrip && <input type="hidden" name="return_trip" value="on" />}

                    <div className="space-y-2">
                        <label className="taxi-form-label">What do you need?</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Trip type">
                            {([
                                { value: 'outbound', label: 'One Way', hint: 'A to B' },
                                { value: 'roundtrip', label: 'Round Trip', hint: 'There and back' },
                                { value: 'chauffeur', label: 'Chauffeur Only', hint: 'By the hour, your stops' },
                            ] as { value: TripType; label: string; hint: string }[]).map((opt) => {
                                const active = tripType === opt.value;
                                return (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        role="radio"
                                        aria-checked={active}
                                        onClick={() => setTripType(opt.value)}
                                        className={`text-left px-4 py-3 rounded-xl border transition-all ${
                                            active
                                                ? 'border-gold bg-gold/10 text-white'
                                                : 'border-white/15 text-gray-300 hover:border-white/40'
                                        }`}
                                    >
                                        <span className="block text-sm font-bold">{opt.label}</span>
                                        <span className="block text-[11px] opacity-70 mt-0.5">{opt.hint}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="taxi-form-label">Full Name</label>
                            <input name="name" type="text" required placeholder="John Doe" className="taxi-form-input" />
                        </div>
                        <div className="space-y-1">
                            <label className="taxi-form-label">Email Address</label>
                            <input name="email" type="email" required placeholder="john@example.com" className="taxi-form-input" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="taxi-form-label">Phone Number</label>
                            <input name="phone" type="tel" required placeholder="+39 XXX XXX XXXX" className="taxi-form-input" />
                        </div>
                        <div className="space-y-1">
                            <label className="taxi-form-label">Date & Time</label>
                            <input
                                name="datetime"
                                type="datetime-local"
                                required
                                value={datetime}
                                onChange={(e) => setDatetime(e.target.value)}
                                className="taxi-form-input"
                            />
                        </div>
                    </div>

                    <div className={`grid grid-cols-1 gap-6 ${isChauffeur ? '' : 'md:grid-cols-2'}`}>
                        <div className="space-y-1">
                            <label className="taxi-form-label">{isChauffeur ? 'Start Location' : 'Pickup Location'}</label>
                            <input
                                name="pickup"
                                type="text"
                                required
                                placeholder="e.g., FCO Airport / Hotel Address"
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
                                className="taxi-form-input"
                            />
                        </div>
                        {isChauffeur ? (
                            /* No drop-off field at all for a chauffeur hire —
                               there is no single destination to ask for. The
                               server derives one from the finish location, or
                               from the start when the day ends where it began.
                               Deriving it in one place only, on the server,
                               keeps the form and a direct POST identical. */
                            null
                        ) : (
                            <div className="space-y-1">
                                <label className="taxi-form-label">Drop-off Location</label>
                                <input
                                    name="dropoff"
                                    type="text"
                                    required
                                    placeholder="e.g., Rome Center / Destination Address"
                                    value={dropoff}
                                    onChange={(e) => setDropoff(e.target.value)}
                                    className="taxi-form-input"
                                />
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="taxi-form-label">
                                Flight Number <span className="text-xs opacity-60 normal-case">(optional)</span>
                            </label>
                            <input
                                name="flight_number"
                                type="text"
                                placeholder="e.g., AZ610"
                                value={flight}
                                onChange={(e) => setFlight(e.target.value)}
                                className="taxi-form-input"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="taxi-form-label">Number of Passengers</label>
                            <select name="passengers" required value={passengers} onChange={(e) => setPassengers(e.target.value)} className="taxi-form-input [&>option]:text-black">
                                <option value="">Select passengers</option>
                                <option value="1">1 Passenger</option>
                                <option value="2">2 Passengers</option>
                                <option value="3">3 Passengers</option>
                                <option value="4">4 Passengers</option>
                                <option value="5">5 Passengers</option>
                                <option value="6">6 Passengers</option>
                                <option value="7">7 Passengers</option>
                                <option value="8">{isNativeItalianRoute ? '8+ (più di un veicolo)' : '8+ (more than one vehicle)'}</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="taxi-form-label">Luggage <span className="text-xs opacity-60 normal-case">(bags)</span></label>
                            <select name="luggage" className="taxi-form-input [&>option]:text-black">
                                <option value="">Select luggage</option>
                                <option value="Hand luggage only">Hand luggage only</option>
                                <option value="1">1 suitcase</option>
                                <option value="2">2 suitcases</option>
                                <option value="3">3 suitcases</option>
                                <option value="4">4 suitcases</option>
                                <option value="5">5 suitcases</option>
                                <option value="6">6 suitcases</option>
                                <option value="7+">7+ suitcases</option>
                            </select>
                        </div>
                    </div>

                    {isChauffeur && (
                        <div className="border-t border-white/10 pt-6 space-y-6 animate-fade-in">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Chauffeur Details</p>
                                <p className="text-[11px] text-gray-400 mt-1">
                                    The car and driver stay with you for the day. Tell us roughly where you would like
                                    to go and how long you want at each place — we will work the timing out with you.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="taxi-form-label">How Many Hours?</label>
                                    <select
                                        name="chauffeur_hours"
                                        required={isChauffeur}
                                        value={chauffeurHours}
                                        onChange={(e) => setChauffeurHours(e.target.value)}
                                        className="taxi-form-input [&>option]:text-black"
                                    >
                                        <option value="">Select hours</option>
                                        {['2', '3', '4', '5', '6', '7', '8', '9', '10'].map((h) => (
                                            <option key={h} value={h}>{h} hours</option>
                                        ))}
                                        <option value="Full day (10+)">Full day (10+ hours)</option>
                                        <option value="Not sure yet">Not sure yet</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="taxi-form-label">
                                        Finish At <span className="text-xs opacity-60 normal-case">(optional)</span>
                                    </label>
                                    <input
                                        name="chauffeur_finish"
                                        type="text"
                                        placeholder="Leave empty to return to the start"
                                        value={chauffeurFinish}
                                        onChange={(e) => setChauffeurFinish(e.target.value)}
                                        className="taxi-form-input"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="taxi-form-label">Stops Along the Way</label>
                                {stops.map((stop, i) => (
                                    <div key={i} className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-3 items-end">
                                        <div className="space-y-1">
                                            <input
                                                name="stop_location"
                                                type="text"
                                                placeholder={i === 0 ? 'e.g., Lucca' : 'e.g., Pisa'}
                                                value={stop.location}
                                                onChange={(e) => updateStop(i, { location: e.target.value })}
                                                className="taxi-form-input"
                                            />
                                        </div>
                                        <select
                                            name="stop_hours"
                                            value={stop.hours}
                                            onChange={(e) => updateStop(i, { hours: e.target.value })}
                                            className="taxi-form-input [&>option]:text-black sm:w-40"
                                            aria-label={`Time at stop ${i + 1}`}
                                        >
                                            <option value="">Time there</option>
                                            <option value="30 minutes">30 minutes</option>
                                            {['1', '2', '3', '4', '5'].map((h) => (
                                                <option key={h} value={`${h} hour${h === '1' ? '' : 's'}`}>
                                                    {h} hour{h === '1' ? '' : 's'}
                                                </option>
                                            ))}
                                            <option value="Just passing through">Just passing through</option>
                                        </select>
                                        <button
                                            type="button"
                                            onClick={() => removeStop(i)}
                                            disabled={stops.length <= 1}
                                            aria-label={`Remove stop ${i + 1}`}
                                            className={`px-3 py-3 rounded-xl border text-sm transition-all ${
                                                stops.length <= 1
                                                    ? 'border-white/10 text-gray-600 cursor-not-allowed'
                                                    : 'border-white/20 text-gray-300 hover:border-white/50 hover:text-white'
                                            }`}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                                {stops.length < MAX_STOPS && (
                                    <button
                                        type="button"
                                        onClick={addStop}
                                        className="text-xs font-bold uppercase tracking-widest text-gold border-b border-gold/60 hover:text-white hover:border-white transition-all"
                                    >
                                        + Add Another Stop
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {returnTrip && (
                        <div className="border-t border-white/10 pt-6 space-y-6 animate-fade-in">
                            <div className="flex items-center justify-between flex-wrap gap-3">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Return Trip Details</p>
                                <button
                                    type="button"
                                    onClick={handleSwapToReturn}
                                    className="text-xs font-bold uppercase tracking-widest text-gold border-b border-gold/60 hover:text-white hover:border-white transition-all"
                                >
                                    Return to the Pickup Details ↺
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="taxi-form-label">Return Pickup Location</label>
                                    <input
                                        name="return_pickup"
                                        type="text"
                                        required={returnTrip}
                                        placeholder="e.g., Rome Center / Destination Address"
                                        value={returnPickup}
                                        onChange={(e) => setReturnPickup(e.target.value)}
                                        className="taxi-form-input"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="taxi-form-label">Return Drop-off Location</label>
                                    <input
                                        name="return_dropoff"
                                        type="text"
                                        required={returnTrip}
                                        placeholder="e.g., FCO Airport / Hotel Address"
                                        value={returnDropoff}
                                        onChange={(e) => setReturnDropoff(e.target.value)}
                                        className="taxi-form-input"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="taxi-form-label">Return Date & Time</label>
                                    <input
                                        name="return_datetime"
                                        type="datetime-local"
                                        required={returnTrip}
                                        value={returnDatetime}
                                        onChange={(e) => setReturnDatetime(e.target.value)}
                                        className="taxi-form-input"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="taxi-form-label">
                                        Return Flight Number <span className="text-xs opacity-60 normal-case">(optional)</span>
                                    </label>
                                    <input
                                        name="return_flight_number"
                                        type="text"
                                        placeholder="e.g., AZ611"
                                        value={returnFlight}
                                        onChange={(e) => setReturnFlight(e.target.value)}
                                        className="taxi-form-input"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <TurnstileWidget
                        key={attempt}
                        action={TURNSTILE_ACTION}
                        onToken={setToken}
                        className="pt-2"
                    />

                    <div className="mt-8">
                        <TaxiButton
                            type="submit"
                            disabled={isPending || !token}
                            className={`w-full py-5 text-base relative overflow-hidden group ${isPending || !token ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            <span className="relative z-10">
                                {isPending ? 'PROCESSING...' : !token ? 'VERIFYING...' : 'Request Quotation'}
                            </span>
                            {!isPending && (
                                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-[-20deg]"></div>
                            )}
                        </TaxiButton>
                    </div>

                    {state.message && !state.success && (
                        <p className="mt-4 text-center text-sm text-red-400 font-mono">
                            {state.message}
                        </p>
                    )}

                    <p className="signup-link mt-6 text-center text-xs text-gray-400 font-mono tracking-wider">
                        Need immediate help? <a href="https://wa.me/923148932631" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">Message us on WhatsApp</a>
                    </p>
                </form>
            </div>
        </div>
    );
}
