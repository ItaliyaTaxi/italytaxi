"use client";

import Image from 'next/image';
import TaxiButton from './TaxiButton';
import HeroBookingForm from './HeroBookingForm';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldCheck, PlaneLanding, UserCheck, Banknote } from 'lucide-react';

/**
 * Hero.
 *
 * Layout: copy on the LEFT, booking form on the RIGHT, per the owner after
 * seeing the reverse rendered.
 *
 * Two things that were broken in the first attempt and are fixed here:
 *
 *  1. The navbar is `fixed` (and now sits below a fixed TopBar), so it takes
 *     no space in flow. The old `py-24` was not enough clearance once a tall
 *     card was in the grid, and the form ended up overlapping the nav links
 *     while the headline was pushed off the bottom of the screen. The top
 *     padding is now explicit and generous enough for TopBar + nav.
 *  2. `items-center` with a very tall card made the grid row taller than the
 *     viewport. The card is now compact, and the grid aligns to the top on
 *     large screens so the copy does not drift downward as the card grows.
 *
 * The trust row is factual only — NCC licensing, flight tracking, meet and
 * greet and the quote-first model are all owner-confirmed. No ratings or
 * review counts appear here: real reviews live on Trustpilot and must never
 * be written into page code.
 */

const TRUST = [
    { icon: ShieldCheck, label: 'NCC-licensed drivers' },
    { icon: PlaneLanding, label: 'Flight tracking' },
    { icon: UserCheck, label: 'Meet & greet' },
    { icon: Banknote, label: 'Price agreed upfront' },
];

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section
            suppressHydrationWarning
            className="relative min-h-screen min-h-[100svh] w-full flex items-center overflow-hidden font-inter pt-36 pb-16 sm:pt-40 md:pt-48 md:pb-20"
        >
            {/* ── Hero background ────────────────────────────────────────────────
                Using Next.js <Image alt="Taxi service vehicle in Italy" fill priority> instead of CSS background-image so that:
                  • Next.js serves AVIF/WebP (hero.png ~3 MB → ~400-600 KB)
                  • Browser receives an early <link rel="preload"> hint (LCP fix)
                  • fetchPriority="high" tells the browser to fetch this before
                    other images and non-critical resources
            ──────────────────────────────────────────────────────────────────── */}
            <div className="absolute inset-0" suppressHydrationWarning>
                <Image
                    src="/images/hero.webp"
                    alt="Luxury Private Taxi Service in Italy - Professional Drivers and Transfers"
                    fill
                    priority
                    quality={85}
                    sizes="100vw"
                    className="object-cover object-center"
                    fetchPriority="high"
                    placeholder="blur"
                    blurDataURL="data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoEAAMAAUAmJaQCdAEO/gHOAAA="
                />
                {/* Base scrim for overall legibility, then extra weight on the
                    left where the copy sits. */}
                <div className="absolute inset-0 bg-[#0F1C2E]/50 z-[1]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E]/85 via-[#0F1C2E]/40 to-transparent z-[1]" />
            </div>

            {/* Content Area */}
            {/* lg:pr-28 keeps the right-hand card clear of the floating column
                (Trustpilot + live chat launcher) pinned to the bottom-right of
                the viewport. Those are ~56px wide at right-8, so the content
                edge has to stop short of them or they overlap the card. If the
                floating buttons move or resize, this padding moves with them. */}
            <div suppressHydrationWarning className="relative z-10 container mx-auto px-5 sm:px-6 lg:pr-28 xl:pr-32 w-full">
                <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] gap-8 lg:gap-14 items-center lg:items-start">

                    {/* ── Left: the pitch ─────────────────────────────── */}
                    <div className="max-w-2xl lg:pt-6">
                        <h1 className="text-white font-montserrat font-semibold leading-[1.08] mb-5">
                            <span className="text-[2rem] sm:text-4xl md:text-5xl lg:text-[3.4rem] block mb-1.5 animate-slide-left [animation-delay:0s]">
                                {t.hero.line1}
                            </span>
                            <span className="text-[2rem] sm:text-4xl md:text-5xl lg:text-[3.4rem] text-[#F4C430] font-serif italic block animate-slide-left [animation-delay:0.4s]">
                                {t.hero.line2}
                            </span>
                        </h1>

                        {/* Service range, directly under the H1: one scannable
                            line that says we are not only an airport service.
                            The bullets are plain text rather than a list so it
                            wraps naturally on a narrow screen. */}
                        <p className="text-[0.8rem] sm:text-sm md:text-base text-gold/90 font-medium tracking-wide mb-4 animate-slide-left [animation-delay:0.5s]">
                            {t.hero.services}
                        </p>

                        <div className="mb-7 space-y-1.5 max-w-xl">
                            <p className="text-sm sm:text-base md:text-lg text-gray-200 font-light animate-slide-left [animation-delay:0.6s]">
                                {t.hero.tagline1}
                            </p>
                            <p className="text-[0.85rem] sm:text-[0.95rem] md:text-base text-gray-300 font-light animate-slide-left [animation-delay:0.8s]">
                                {t.hero.tagline2}
                            </p>
                        </div>

                        {/* ── Trust row ───────────────────────────────── */}
                        <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5 mb-7 max-w-lg animate-slide-left [animation-delay:0.9s]">
                            {TRUST.map(({ icon: Icon, label }) => (
                                <li key={label} className="flex items-center gap-2 text-white/85 text-[0.78rem] sm:text-sm">
                                    <span className="w-7 h-7 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0">
                                        <Icon className="w-3.5 h-3.5 text-gold" />
                                    </span>
                                    <span className="leading-tight">{label}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="animate-slide-left [animation-delay:1s] hidden lg:block">
                            <TaxiButton href="/book-now">
                                {t.hero.cta}
                            </TaxiButton>
                        </div>
                    </div>

                    {/* ── Right: step one of the booking flow ─────────── */}
                    {/* lg:mt-10 — the navbar is fixed and spans the full width, so on
                        large screens its links land directly on the card header.
                        A small offset clears them without pushing the card down
                        the page. */}
                    <div className="w-full lg:mt-10 lg:justify-self-end animate-slide-left [animation-delay:0.3s]">
                        <HeroBookingForm />
                    </div>
                </div>
            </div>

            {/* Solid Gold Bottom Edge */}
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#F4C430] shadow-[0_-5px_15px_rgba(244,196,48,0.3)] z-10" />
        </section>
    );
}
