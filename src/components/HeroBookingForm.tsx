'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, CalendarClock, Users, ArrowRight, ShieldCheck, MessageCircle } from 'lucide-react';
import { openLiveChat } from './LiveChat';

/**
 * HeroBookingForm — step one of a two-step booking flow, in the hero.
 *
 * Why this exists: the full BookingForm asks for journey details AND contact
 * details in one block, which is far too tall for a hero. The hero therefore
 * had no form at all and every visitor had to click through to /book-now
 * before they could start anything. With ~55 visitors a day producing one or
 * two leads, the owner identified that as the conversion problem.
 *
 * The split follows the natural seam:
 *   step 1 (here)      WHERE and WHEN — four fields, nothing personal asked,
 *                      so the cost of starting is almost zero
 *   step 2 (/book-now) WHO — name, email, phone, with step one pre-filled
 *
 * THE BOOKING FORM ITSELF IS NOT MODIFIED. This component submits nothing and
 * touches no server action, CRM or database. It carries four values to
 * /book-now as query parameters, where BookingForm reads them as initial
 * state. One submission path, no partial leads.
 *
 * ## Why this is a solid white card
 *
 * The first version used a translucent navy panel. Over a photographic hero
 * that reads as muddy and, worse, as decoration rather than as something you
 * can actually use. A solid white card at high contrast against the navy hero
 * is the pattern every high-converting travel booking site uses, for the
 * simple reason that it is unmistakably a form. The whole problem being
 * solved here is that visitors did not realise they could book, so looking
 * obviously like a booking widget is the entire job.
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

    /* text-base is load-bearing, not styling: any form control under 16px
       makes iOS Safari zoom the page in on focus and never zoom back. */
    const field =
        'w-full rounded-lg border border-gray-200 bg-[#F7F8FA] px-3 py-2.5 text-base text-navy ' +
        'placeholder:text-gray-400 focus:outline-none focus:border-gold focus:bg-white ' +
        'focus:ring-2 focus:ring-gold/25 transition appearance-none';

    const labelCls = 'flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-wider text-gray-500 mb-1';

    return (
        <form
            onSubmit={handleContinue}
            className="w-full max-w-md lg:max-w-none bg-white rounded-2xl shadow-2xl shadow-black/40 overflow-hidden"
        >
            <div className="bg-navy px-5 py-3.5">
                <p className="text-white font-montserrat text-[1.05rem] font-semibold leading-tight">
                    Get your transfer quote
                </p>
                <p className="text-white/55 text-[0.75rem] mt-0.5">
                    Takes under a minute &mdash; no payment now
                </p>
                {/* Two ways through, stated up front. Some visitors will fill a
                    form; others want to talk to someone. Offering both here,
                    rather than making them hunt for the chat bubble, is the
                    point. */}
                <p className="text-white/70 text-[0.75rem] mt-2 leading-snug">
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
            </div>

            <div className="p-5 space-y-3">
                <label className="block">
                    <span className={labelCls}>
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
                    <span className={labelCls}>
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

                <div className="grid grid-cols-[1.35fr_0.65fr] gap-3">
                    <label className="block min-w-0">
                        <span className={labelCls}>
                            <CalendarClock className="w-3.5 h-3.5 text-gold" /> Date &amp; time
                        </span>
                        <input
                            type="datetime-local"
                            value={datetime}
                            onChange={(e) => setDatetime(e.target.value)}
                            className={field}
                        />
                    </label>

                    <label className="block min-w-0">
                        <span className={labelCls}>
                            <Users className="w-3.5 h-3.5 text-gold" /> Guests
                        </span>
                        <select
                            value={passengers}
                            onChange={(e) => setPassengers(e.target.value)}
                            className={field}
                        >
                            <option value="">—</option>
                            {['1', '2', '3', '4', '5', '6', '7', '8', '8+'].map((n) => (
                                <option key={n} value={n}>{n}</option>
                            ))}
                        </select>
                    </label>
                </div>

                <button
                    type="submit"
                    className="w-full bg-gold text-navy font-bold py-3 rounded-lg hover:brightness-95 active:brightness-90 transition inline-flex items-center justify-center gap-2 text-[0.95rem] shadow-lg shadow-gold/25 mt-1"
                >
                    Continue Booking
                    <ArrowRight className="w-4 h-4" />
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[0.7rem] text-gray-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    Written quote first &mdash; you confirm before booking
                </p>
            </div>
        </form>
    );
}
