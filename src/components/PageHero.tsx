import Image from 'next/image';
import TaxiButton from './TaxiButton';
import Breadcrumb from './Breadcrumb';
import HeroBookingForm from './HeroBookingForm';

interface PageHeroProps {
    titleTop: string;
    titleBottom: string;
    description?: string;
    backgroundImage: string;
    buttonText?: string;
    buttonLink?: string;
    breadcrumbs?: { name: string; item: string }[];
    /** Step-one booking card in the hero, matching the homepage. On by
     *  default, because the whole point is that every landing page should
     *  let a visitor start a booking without clicking through first. Pass
     *  false on pages where that is wrong — the blog index does, since a
     *  reader arriving at an article list is not in a booking frame of
     *  mind and the card would just push the posts below the fold. */
    showBookingForm?: boolean;
}

export default function PageHero({
    titleTop,
    titleBottom,
    description,
    backgroundImage,
    buttonText = "RESERVE YOUR RIDE",
    buttonLink = "/book-now",
    breadcrumbs,
    showBookingForm = true
}: PageHeroProps) {

    /* Top padding has to clear the fixed TopBar + Navbar, which is taller
       than it looks and grows at each breakpoint as the logo scales up and
       the desktop link row comes in. Measured from NavbarContent, unscrolled:
       128px (xs), 144px (sm), 164px (md), 180px (lg). The padding below stays
       ahead of each of those. Safari was rendering the hero copy and the
       booking card underneath the nav links because the old values
       (112-144px) were short of them from md upwards. If the nav's logo size,
       padding or link row changes, these change with it. */
    return (
        <section className="relative min-h-screen min-h-[100svh] w-full flex items-center overflow-hidden font-inter pt-36 pb-16 sm:pt-40 md:pt-48 md:pb-20">
            {/* Background with darker gradient overlay */}
            <div className="absolute inset-0">
                <Image
                    src={backgroundImage}
                    alt={`${titleTop} ${titleBottom}`}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-[#0F1C2E]/50" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E]/85 via-[#0F1C2E]/40 to-transparent" />
            </div>

            {/* Content Area */}
            {/* lg:pr-28 — see Hero.tsx: clears the floating Trustpilot and live
                chat buttons pinned bottom-right. */}
            <div className="relative z-10 container mx-auto px-5 sm:px-6 lg:pr-28 xl:pr-32 w-full">
                <div className={showBookingForm
                    ? 'grid lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] gap-8 lg:gap-14 items-center lg:items-start'
                    : ''}>
                <div className={showBookingForm ? 'max-w-2xl lg:pt-6' : 'max-w-4xl'}>
                    {breadcrumbs && <Breadcrumb items={breadcrumbs} variant="light" />}
                    <h1 className="text-white font-montserrat font-semibold leading-[1.1] mb-6">
                        <span className={`${showBookingForm ? 'text-[2rem] sm:text-4xl md:text-5xl' : 'text-5xl md:text-6xl'} block mb-2 animate-slide-left [animation-delay:0.2s]`}>
                            {titleTop}
                        </span>
                        <span className={`${showBookingForm ? 'text-[2rem] sm:text-4xl md:text-5xl' : 'text-5xl md:text-7xl'} text-[#F4C430] font-serif italic block animate-slide-left [animation-delay:0.4s]`}>
                            {titleBottom}
                        </span>
                    </h1>

                    {description && (
                        <div className="mb-7 max-w-2xl animate-slide-left [animation-delay:0.6s]">
                            <p className={`${showBookingForm ? 'text-base md:text-lg' : 'text-lg md:text-xl'} text-gray-200 font-light leading-relaxed`}>
                                {description}
                            </p>
                        </div>
                    )}

                    <div className="animate-slide-left [animation-delay:0.8s]">
                        <TaxiButton href={buttonLink}>
                            {buttonText}
                        </TaxiButton>
                    </div>
                </div>

                {showBookingForm && (
                    <div className="w-full lg:mt-10 lg:justify-self-end animate-slide-left [animation-delay:0.3s]">
                        <HeroBookingForm />
                    </div>
                )}
                </div>
            </div>

            {/* Solid Gold Bottom Edge */}
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#F4C430] shadow-[0_-5px_15px_rgba(244,196,48,0.3)]" />
        </section>
    );
}
