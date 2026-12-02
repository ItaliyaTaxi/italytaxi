"use client";

import Image from 'next/image';
import TaxiButton from './TaxiButton';
import HeroBookingForm from './HeroBookingForm';
import { useLanguage } from '@/context/LanguageContext';

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section suppressHydrationWarning className="relative min-h-screen min-h-[100svh] w-full flex items-center overflow-hidden font-inter py-24 md:py-28">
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
                {/* Gradient overlay sits above the image */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E]/90 via-[#0F1C2E]/60 to-transparent z-[1]" />
            </div>

            {/* Content Area */}
            <div suppressHydrationWarning className="relative z-10 container mx-auto px-5 sm:px-6">
                <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
                <div className="max-w-4xl">
                    <h1 className="text-white font-montserrat font-semibold leading-[1.1] mb-6">
                        <span className="text-[2.1rem] sm:text-5xl md:text-6xl block mb-2 animate-slide-left [animation-delay:0s]">{t.hero.line1}</span>
                        <span className="text-[2.1rem] sm:text-5xl md:text-7xl text-[#F4C430] font-serif italic block animate-slide-left [animation-delay:0.4s]">{t.hero.line2}</span>
                    </h1>

                    <div className="mb-8 space-y-2">
                        <p className="text-base sm:text-xl md:text-2xl text-gray-200 font-light tracking-wide uppercase animate-slide-left [animation-delay:0.6s]">
                            {t.hero.tagline1}
                        </p>
                        <p className="text-sm sm:text-lg md:text-xl text-gray-300 font-light italic animate-slide-left [animation-delay:0.8s]">
                            {t.hero.tagline2}
                        </p>
                    </div>

                    <div className="animate-slide-left [animation-delay:1s] hidden lg:block">
                        <TaxiButton href="/book-now">
                            {t.hero.cta}
                        </TaxiButton>
                    </div>
                </div>

                {/* Step one of the booking flow. On mobile it sits directly
                    under the headline, which is the whole point: the first
                    thing a phone visitor can do is start a booking. */}
                <div className="w-full lg:justify-self-end animate-slide-left [animation-delay:1s]">
                    <HeroBookingForm />
                </div>
                </div>
            </div>

            {/* Solid Gold Bottom Edge */}
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#F4C430] shadow-[0_-5px_15px_rgba(244,196,48,0.3)] z-10" />
        </section>
    );
}
