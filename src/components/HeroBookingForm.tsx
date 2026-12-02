'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, CalendarClock, Users, ChevronRight } from 'lucide-react';

/**
 * HeroBookingForm — step one of a two-step booking flow.
 *
 * Why this exists: the full BookingForm asks for journey details AND
 * contact details in one block. That is far too tall to sit in a hero, so
 * the hero previously had no form at all and every visitor had to click
 * through to /book-now before they could start. The owner identified that
 * as the main reason the site was not converting.
 *
 * The split is deliberately along the natural seam:
 *
 *   step 1 (here)      WHERE and WHEN  — four fields, no commitment,
 *                      nothing personal, so the barrier to starting is low
 *   step 2 (/book-now) WHO             — name, email, phone, plus the full
 *                      journey detail, all pre-filled from step 1
 *
 * THE BOOKING FORM ITSELF IS NOT MODIFIED. This component does not submit
 * anything and touches no server action, CRM or database. It simply carries
 * four values to /book-now as query parameters, where BookingForm reads them
 * as defaultValues. The real submission still happens once, from the real
 * form, through the existing `submitBooking` action — so there is no second
 * code path to keep in sync and no partial lead written anywhere.
 *
 * The values ARE preserved across the hop, which is what the owner asked
 * for: a visitor who fills these four fields does not retype them.
 */
export default function HeroBookingForm() {
    const router = useRouter();
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [datetime, setDatetime] = useState('');
    const [passengers, setPassengers] = useState('');

    function handleContinue(e: React.FormEvent) {
        e.preventDefault();
        const params = new URLSearchParams();
        if (pickup.trim()) params.set('pickup', pickup.trim());
        if (dropoff.trim()) params.set('dropoff', dropoff.trim());
        if (datetime) params.set('datetime', datetime);
        if (passengers) params.set('passengers', passengers);
        const qs = params.toString();
        router.push(qs ? `/book-now?${qs}` : '/book-now');
    }

    const field =
        'w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white text-[0.95rem] ' +
        'placeholder:text-white/45 focus:outline-none focus:border-gold focus:bg-white/15 transition ' +
        // 16px minimum on the control itself stops iOS Safari auto-zooming
        // the whole page when a field receives focus.
        'text-base';

    return (
        <form
            onSubmit={handleContinue}
            className="bg-[#0F1C2E]/80 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 shadow-2xl w-full max-w-2xl"
        >
            <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.25em] mb-3.5">
                Start your booking
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
                <label className="block">
                    <span className="sr-only">Pickup location</span>
                    <span className="flex items-center gap-2 text-white/55 text-[0.7rem] mb-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gold" /> Pickup
                    </span>
                    <input
                        type="text"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        placeholder="Airport, hotel or address"
                        className={field}
                        autoComplete="off"
                    />
                </label>

                <label className="block">
                    <span className="sr-only">Drop-off location</span>
                    <span className="flex items-center gap-2 text-white/55 text-[0.7rem] mb-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gold" /> Drop-off
                    </span>
                    <input
                        type="text"
                        value={dropoff}
                        onChange={(e) => setDropoff(e.target.value)}
                        placeholder="Where are you going?"
                        className={field}
                        autoComplete="off"
                    />
                </label>

                <label className="block">
                    <span className="sr-only">Date and time</span>
                    <span className="flex items-center gap-2 text-white/55 text-[0.7rem] mb-1.5">
                        <CalendarClock className="w-3.5 h-3.5 text-gold" /> Date &amp; time
                    </span>
                    <input
                        type="datetime-local"
                        value={datetime}
                        onChange={(e) => setDatetime(e.target.value)}
                        // iOS Safari renders an empty datetime-local as blank
                        // rather than showing a placeholder, so the label above
                        // carries the meaning instead.
                        className={`${field} [color-scheme:dark]`}
                    />
                </label>

                <label className="block">
                    <span className="sr-only">Passengers</span>
                    <span className="flex items-center gap-2 text-white/55 text-[0.7rem] mb-1.5">
                        <Users className="w-3.5 h-3.5 text-gold" /> Passengers
                    </span>
                    <select
                        value={passengers}
                        onChange={(e) => setPassengers(e.target.value)}
                        className={`${field} [&>option]:text-black`}
                    >
                        <option value="">Select</option>
                        {['1', '2', '3', '4', '5', '6', '7', '8', '8+'].map((n) => (
                            <option key={n} value={n}>{n}</option>
                        ))}
                    </select>
                </label>
            </div>

            <button
                type="submit"
                className="mt-4 w-full bg-gold text-navy font-bold py-3.5 rounded-lg hover:brightness-95 active:brightness-90 transition inline-flex items-center justify-center gap-2 text-[0.95rem]"
            >
                Continue Booking
                <ChevronRight className="w-4 h-4" />
            </button>

            <p className="text-white/40 text-[0.68rem] mt-2.5 text-center">
                No payment now &mdash; you get a written quote first.
            </p>
        </form>
    );
}
