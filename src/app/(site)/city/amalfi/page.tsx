import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import ServiceSchema from '@/components/ServiceSchema';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import {
    Plane, Ship, Building2, Route as RouteIcon, Clock, Car,
    MessageCircle, ChevronRight, MapPin, Footprints, CalendarClock, Luggage,
} from 'lucide-react';

/**
 * /city/amalfi — page-specific override.
 *
 * ## Why this file exists
 *
 * This URL was served by the shared `city/[slug]` template, which hardcodes a
 * set of claims we cannot support: a "99% Customer Satisfaction" figure, three
 * named testimonials with star rows, an "NCC" badge, "24/7", a free-waiting-time
 * figure, "complimentary onboard Wi-Fi … bottled water", "luxury Mercedes
 * V-Class minivans", and "Fixed price … No meters. No hidden fees."
 *
 * Those claims live in the shared template, so they also appear on every other
 * city page. Editing the template would change all of them at once, which is
 * out of scope. A static segment at this path takes ownership of /city/amalfi
 * from the dynamic [slug] route without adding a URL and without touching any
 * other city, which is the same pattern already used for Castello Banfi,
 * Cortina and Bergamo on this site.
 *
 * ## Positioning against /city/amalfi-coast
 *
 * /city/amalfi-coast already exists as a 372-line regional hub covering the
 * whole coast. To avoid two pages chasing "Amalfi Coast taxi", this page is
 * deliberately about **Amalfi the town** — its vehicle-access constraints, its
 * hotels, and the journeys that begin or end there — and links to the regional
 * page as the parent rather than competing with it. No canonical, redirect or
 * sitemap change is made here.
 *
 * ## Accuracy
 *
 * Nothing on this page states a price, a guaranteed pickup time, a guaranteed
 * journey duration, driver credentials, vehicle amenities, flight monitoring,
 * meet-and-greet, luggage handling or 24/7 availability. The single distance
 * and duration quoted is the figure this site already publishes on the Naples
 * Airport to Amalfi route page, and it is labelled approximate. Everything the
 * visitor is told about pickup is framed as "confirmed when the booking is
 * arranged", because the accessible meeting point in Amalfi genuinely depends
 * on the address.
 */

const CANONICAL = '/city/amalfi';

/**
 * The second half of the H1, with a leading space on purpose.
 *
 * PageHero renders the two halves as adjacent block spans with nothing between
 * them. They sit on separate lines so the page looks right either way, but
 * without this space the H1 extracts as "...Taxi Service inAmalfi" in any tool
 * that reads the markup rather than the rendered line boxes.
 */
const HERO_TITLE_BOTTOM = ' Amalfi';
const HERO_IMAGE = '/images/amalfi-town.jpg';
const DUOMO_IMAGE = '/images/amalfi-duomo.jpg';
const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20private%20transfer%20in%20Amalfi.';

export const metadata: Metadata = {
    // Absolute: the title already carries the brand, so it skips the layout's
    // "%s | Italy Taxi Service" template rather than doubling it.
    title: { absolute: 'Amalfi Private Transfers & Taxi Service | Italy Taxi Service' },
    description:
        'Arrange a private transfer or taxi in Amalfi for airport journeys, hotels and trips along the Amalfi Coast. Share your journey details and request a quote.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Amalfi Private Transfers & Taxi Service | Italy Taxi Service',
        description:
            'Private transfers to and from Amalfi — Naples Airport, the cruise port, Rome, Sorrento and the neighbouring Amalfi Coast towns.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: 'Amalfi, with the campanile of the Duomo di Sant’Andrea above the town' }],
    },
};

/* ── Services, each one a page that already exists on this site ───────────── */

const services = [
    {
        icon: Plane,
        title: 'Airport transfers',
        body: 'Journeys between Amalfi and Naples Airport, the closest airport to the town, or from Rome when you are flying into Fiumicino or Ciampino.',
        href: '/services/airport-transfers',
        cta: 'Airport transfer service',
    },
    {
        icon: Building2,
        title: 'Hotel and villa transfers',
        body: 'Door-to-door where the road reaches the door, and to the nearest accessible point where it does not. The meeting place is agreed before you travel.',
        href: '/services/hotel-transfers',
        cta: 'Hotel transfer service',
    },
    {
        icon: RouteIcon,
        title: 'City-to-city journeys',
        body: 'Longer runs between Amalfi and Rome, Naples, Salerno or Sorrento, travelling straight through rather than changing trains and buses with luggage.',
        href: '/services/city-to-city',
        cta: 'City-to-city service',
    },
    {
        icon: Ship,
        title: 'Cruise port transfers',
        body: 'Transfers between Amalfi and Naples Cruise Port, planned around your ship’s schedule rather than the coach queue.',
        href: '/services/cruise-port-transfers',
        cta: 'Cruise port service',
    },
    {
        icon: Clock,
        title: 'Hourly private driver',
        body: 'A car and driver held for an agreed block of time, for several stops along the coast in one day instead of separate bookings.',
        href: '/services/hourly-taxi',
        cta: 'Hourly service',
    },
    {
        icon: MapPin,
        title: 'Private sightseeing journeys',
        body: 'Full-day coastal itineraries with stops you choose, including Ravello, Positano and the villages in between.',
        href: '/services/private-tours',
        cta: 'Private tours',
    },
];

/* ── Journeys. Every href below was confirmed to return 200. ──────────────── */

const journeys = [
    {
        place: 'Naples Airport (NAP)',
        note: 'The closest airport to Amalfi. The route page gives approximately 70 km and around 1 hour 45 minutes, which varies with the season and the coast road.',
        href: '/route/naples-airport-to-amalfi-taxi',
        label: 'Naples Airport to Amalfi transfer',
    },
    {
        place: 'Naples Cruise Port',
        note: 'For passengers arriving or departing by ship at Molo Beverello, continuing to Amalfi by road.',
        href: '/route/naples-cruise-port-to-amalfi-taxi',
        label: 'Naples Cruise Port to Amalfi transfer',
    },
    {
        place: 'Napoli Centrale station',
        note: 'If you arrive into Naples by train, the onward leg to Amalfi can be arranged to meet you at the station.',
        href: '/route/napoli-centrale-to-amalfi-taxi',
        label: 'Napoli Centrale to Amalfi transfer',
    },
    {
        place: 'Rome',
        note: 'A long transfer travelled in one journey rather than a train to Naples and an onward connection with luggage.',
        href: '/route/rome-to-amalfi-taxi',
        label: 'Rome to Amalfi transfer',
    },
    {
        place: 'Sorrento',
        note: 'The short coastal hop across the peninsula, and a common pairing when guests split a stay between the two.',
        href: '/route/sorrento-to-amalfi-taxi',
        label: 'Sorrento to Amalfi transfer',
    },
    {
        place: 'Naples city',
        note: 'Journeys between the city and the coast, including the villages either side of Amalfi.',
        href: '/route/naples-to-amalfi-coast-taxi',
        label: 'Naples to Amalfi Coast transfer',
    },
];

/* ── What actually determines the quotation ───────────────────────────────── */

const quoteFactors = [
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses, because access in Amalfi varies street by street.' },
    { icon: CalendarClock, label: 'Date and time', body: 'Coastal traffic is seasonal, and early or late journeys plan differently.' },
    { icon: Car, label: 'Passengers', body: 'How many of you are travelling, which decides the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything oversized, so the vehicle actually fits it.' },
    { icon: Plane, label: 'Flight or ship details', body: 'Where the journey connects to an arrival or a departure.' },
    { icon: Footprints, label: 'Child seats', body: 'Ages of any children travelling, requested when you book.' },
];

/* ── FAQs. FAQSection renders these and emits the FAQPage schema from the
      same array, so the visible text and the structured data cannot drift. ── */

const faqs = [
    {
        q: 'Can I book a private taxi in Amalfi?',
        a: 'Yes. Send your pickup point, destination, date, time, passenger count and luggage, and we come back with a quotation for that journey before anything is confirmed.',
    },
    {
        q: 'Can I arrange a transfer from Amalfi to Naples Airport?',
        a: 'Yes, in both directions. The Naples Airport to Amalfi transfer page covers the same journey in detail, including the route and the approximate travel time.',
        link: { text: 'Naples Airport to Amalfi transfer page', href: '/route/naples-airport-to-amalfi-taxi' },
    },
    {
        q: 'Can I book an Amalfi to Rome transfer?',
        a: 'Yes. It is a long journey, so it is worth sending your preferred departure time with the request. The Rome to Amalfi route page describes the same journey in the other direction.',
        link: { text: 'Rome to Amalfi route page', href: '/route/rome-to-amalfi-taxi' },
    },
    {
        q: 'Where will the driver meet me at my hotel in Amalfi?',
        a: 'At the nearest point a vehicle can legally and safely reach, which is agreed with you before the day. Parts of Amalfi are reached only on foot or by steps, so the meeting point depends on your address rather than being the same for everyone.',
    },
    {
        q: 'Can I travel from Amalfi to Positano or Ravello?',
        a: 'Yes, both are short coastal journeys from Amalfi. Tell us which you want and whether you would like to stop on the way, and the quotation will reflect it.',
    },
    {
        q: 'Can I request a private driver by the hour in Amalfi?',
        a: 'Yes. An hourly booking holds a car and driver for an agreed period, which suits a day with several stops along the coast better than booking each leg separately.',
        link: { text: 'hourly booking', href: '/services/hourly-taxi' },
    },
    {
        q: 'What information do you need to quote an Amalfi transfer?',
        a: 'Pickup address, destination, travel date and time, how many passengers, how much luggage, any flight or ship details, and whether you need child seats.',
    },
    {
        q: 'Can I arrange the return journey at the same time?',
        a: 'Yes. Send both legs in one request and they can be quoted together, which is usually easier than arranging the return separately once you have arrived.',
    },
];

/* ── Related destinations and guides, all confirmed to return 200 ─────────── */

const relatedLinks = [
    { href: '/city/amalfi-coast', label: 'Amalfi Coast transfers', note: 'The whole coast, village by village' },
    { href: '/city/positano', label: 'Positano', note: 'West along the SS163' },
    { href: '/city/ravello', label: 'Ravello', note: 'In the hills above the town' },
    { href: '/city/sorrento', label: 'Sorrento', note: 'Across the peninsula' },
    { href: '/airport/naples', label: 'Naples Airport transfers', note: 'The closest airport to Amalfi' },
    { href: '/distance/naples-airport-to-amalfi-distance', label: 'Naples Airport to Amalfi distance', note: 'Route and travel time' },
    { href: '/tour/amalfi-coast', label: 'Amalfi Coast private tour', note: 'A full day along the coast' },
];

export default function AmalfiCityPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Private Transfers and Taxi Service in Amalfi"
                description="Private transfer and taxi service for journeys to and from Amalfi, including Naples Airport, Naples Cruise Port, Rome, Sorrento and the neighbouring Amalfi Coast towns."
                url={CANONICAL}
                image={HERO_IMAGE}
            />

            <PageHero
                titleTop="Private Transfers and Taxi Service in"
                titleBottom={HERO_TITLE_BOTTOM}
                description="Tell us where you are starting, where you are going and when. We confirm the journey and the price with you before anything is booked."
                backgroundImage={HERO_IMAGE}
                buttonText="Get a Quote for Your Amalfi Private Transfer"
                buttonLink="#amalfi-quote"
                breadcrumbs={[
                    { name: 'Home', item: '/' },
                    { name: 'Cities', item: '/city' },
                    { name: 'Amalfi', item: CANONICAL },
                ]}
            />

            {/* ── A. What this page is for ─────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Amalfi, Campania
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            A town built into a cliff, which is the whole reason transport here needs planning
                        </h2>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                Amalfi sits in a narrow valley on the Campanian coast, reached by one
                                coastal road. The centre is compact and largely pedestrian, and a good
                                deal of the accommodation sits above the road, up steps or along lanes
                                no car can enter. That single fact shapes every transfer that begins or
                                ends here.
                            </p>
                            <p>
                                This page covers journeys to and from Amalfi itself. For transfers
                                across the wider region, including Positano, Praiano and the villages
                                towards Salerno, the{' '}
                                <Link href="/city/amalfi-coast" className="text-gold font-semibold hover:underline">
                                    Amalfi Coast transfer page
                                </Link>{' '}
                                is the better starting point.
                            </p>
                            <p>
                                We arrange private transfers on request. You send the journey, we come
                                back with a price for it, and you decide. Nothing is charged by meter
                                and nothing is confirmed before you have seen the quotation.
                            </p>
                        </div>
                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href="#amalfi-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Amalfi Private Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-2 border-navy/15 text-navy font-bold px-7 py-4 rounded-lg hover:border-navy/40 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Ask on WhatsApp
                            </a>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[3/2]">
                            <Image
                                src={DUOMO_IMAGE}
                                alt="The majolica-tiled campanile of the Duomo di Sant&apos;Andrea rising above the houses of Amalfi"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 45vw"
                            />
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-navy text-white rounded-xl px-6 py-5 shadow-2xl hidden sm:block max-w-[15rem]">
                            <p className="text-gold text-[0.65rem] font-bold uppercase tracking-[0.25em] mb-2">
                                One road in
                            </p>
                            <p className="text-sm leading-relaxed text-white/80">
                                The SS163 is the coastal road that connects Amalfi to its neighbours.
                                It is narrow, and in summer it is slow.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. What you can arrange ──────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            What you can arrange
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Six kinds of journey, all requested the same way
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((s) => (
                            <div
                                key={s.title}
                                className="bg-white rounded-xl p-7 border border-gray-100 hover:border-gold/40 hover:shadow-lg transition flex flex-col"
                            >
                                <s.icon className="w-8 h-8 text-gold mb-5" aria-hidden="true" />
                                <h3 className="text-navy font-bold text-lg mb-3">{s.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1">{s.body}</p>
                                <Link
                                    href={s.href}
                                    className="text-navy font-semibold text-sm inline-flex items-center gap-1 hover:text-gold transition"
                                >
                                    {s.cta}
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── C. Pickup and vehicle access — the Amalfi-specific section ── */}
            <section className="bg-navy py-20 md:py-28 relative overflow-hidden">
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{ backgroundImage: 'radial-gradient(#F4C430 0.5px, transparent 0.5px)', backgroundSize: '26px 26px' }}
                    aria-hidden="true"
                />
                <div className="max-w-5xl mx-auto px-5 relative">
                    <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                        Pickup and access
                    </p>
                    <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                        Where a car can actually meet you in Amalfi
                    </h2>
                    <p className="text-white/70 leading-relaxed max-w-3xl mb-12">
                        This is the part of an Amalfi transfer that most often surprises visitors, so
                        it is worth being plain about it rather than promising door-to-door everywhere.
                    </p>

                    <ol className="space-y-5">
                        {[
                            {
                                h: 'The meeting point depends on your address',
                                p: 'Amalfi has one through road and a network of lanes, steps and passages leading off it. Some accommodation is directly on a road a car can use; some is several flights of steps above it. There is no single pickup point that is correct for every booking, so yours is agreed with you when the transfer is arranged.',
                            },
                            {
                                h: 'Tell us the exact address, not just the hotel name',
                                p: 'A full address, and a note if you already know your entrance is up steps or along a pedestrian lane, is the single most useful thing you can send. It is what decides where the driver waits and how much time the leg needs.',
                            },
                            {
                                h: 'Expect a short walk in some parts of town',
                                p: 'Where a vehicle cannot reach your door, the meeting point will be the nearest place it can stop. We will tell you where that is in advance so it is not a surprise on the morning you are leaving, and so you can judge the walk with your luggage.',
                            },
                            {
                                h: 'Central Amalfi is busy around the waterfront',
                                p: 'The area near the seafront and the main square carries most of the town’s traffic, coaches included. Allowing a little extra time for a pickup there, particularly in high season, is sensible.',
                            },
                            {
                                h: 'Give yourself more time in summer',
                                p: 'Through the peak months the coast road carries far more traffic than it was built for, and a journey that is comfortable in April can take considerably longer in August. Departure times are worth planning around that.',
                            },
                        ].map((step, i) => (
                            <li key={step.h} className="flex gap-5 bg-white/[0.04] border border-white/10 rounded-xl p-6">
                                <span className="shrink-0 w-9 h-9 rounded-lg bg-gold text-navy font-bold grid place-items-center text-sm">
                                    {i + 1}
                                </span>
                                <div>
                                    <h3 className="text-white font-bold mb-2">{step.h}</h3>
                                    <p className="text-white/65 text-sm leading-relaxed">{step.p}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ── D. Journeys to and from Amalfi ───────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Journeys
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Where Amalfi transfers usually start and finish
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Each of these has its own page with more detail. All of them can be
                            requested in either direction, whichever way the page is written.
                        </p>
                    </div>

                    <div className="divide-y divide-gray-100 border-y border-gray-100">
                        {journeys.map((j) => (
                            <Link
                                key={j.href}
                                href={j.href}
                                className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 py-6 hover:bg-[#F8F9FB] transition px-2 -mx-2 rounded-lg"
                            >
                                <div className="sm:w-56 shrink-0">
                                    <p className="text-navy font-bold group-hover:text-gold transition">{j.place}</p>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed flex-1">{j.note}</p>
                                <span className="text-navy/40 group-hover:text-gold transition shrink-0 hidden sm:block">
                                    <ChevronRight className="w-5 h-5" />
                                </span>
                                <span className="sr-only">{j.label}</span>
                            </Link>
                        ))}
                    </div>

                    <p className="text-gray-500 text-sm mt-8 leading-relaxed">
                        Travelling somewhere not listed? Send it with your request. Journey times along
                        the coast depend heavily on the season and the time of day, so they are
                        confirmed with your quotation rather than promised in advance.
                    </p>
                </div>
            </section>

            {/* ── E. Roads and timing ──────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-14">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            The coast road
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            What the SS163 is actually like
                        </h2>
                        <div className="space-y-4 text-gray-600 leading-relaxed text-[0.95rem]">
                            <p>
                                The SS163 Amalfitana is the road that links the coastal towns. It is
                                narrow, it winds, and in places two larger vehicles cannot pass each
                                other without one giving way. It is also one of the most striking
                                drives in Italy, which is part of why it is busy.
                            </p>
                            <p>
                                A private transfer does not make the road wider. What it changes is
                                that you are not driving it, not looking for parking at the other end,
                                and not moving luggage between a bus and a ferry. In high season the
                                traffic affects every vehicle on the road equally, ours included.
                            </p>
                            <p>
                                Where a route is genuinely quicker inland, that is the one to take.
                                Which applies to your journey depends on where you are going, and is
                                something to raise when you request the quote.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {[
                            { t: 'Early departures are usually easier', d: 'Before the day’s coach and day-trip traffic builds, the coast road moves more freely.' },
                            { t: 'Peak season is genuinely slower', d: 'Through the summer months the same journey can take noticeably longer than in spring or autumn.' },
                            { t: 'Luggage is the deciding factor for many', d: 'Public transport along the coast exists and is inexpensive, but it is hard work with cases and connections.' },
                            { t: 'Late arrivals need planning, not assumptions', d: 'If your flight or ship arrives late in the evening, say so in the request so the journey can be confirmed properly.' },
                        ].map((c) => (
                            <div key={c.t} className="bg-white rounded-xl p-6 border border-gray-100">
                                <h3 className="text-navy font-bold text-base mb-2">{c.t}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{c.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── F/G. Quote factors ───────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Your quotation
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What we need in order to price your journey
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Every Amalfi transfer is quoted individually, because the access and the
                            timing differ so much between addresses and seasons. These are the details
                            that decide it.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {quoteFactors.map((f) => (
                            <div key={f.label} className="flex gap-4 bg-[#F8F9FB] rounded-xl p-6">
                                <f.icon className="w-6 h-6 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                                <div>
                                    <h3 className="text-navy font-bold text-sm mb-1.5">{f.label}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{f.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── H/K. Booking form ────────────────────────────────────────── */}
            <section id="amalfi-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Request a quote
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Amalfi Private Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we will come back to you with a price for it. There is
                            nothing to pay to ask, and nothing is booked until you have seen and
                            accepted the quotation.
                        </p>

                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter your pickup point and destination.',
                                'Add the travel date and time.',
                                'Tell us how many passengers and how much luggage.',
                                'Add flight or ship details if the journey connects to one.',
                                'Send the request and we reply with a quotation.',
                                'Review the journey and the price before confirming.',
                            ].map((step, i) => (
                                <li key={step} className="flex gap-4 text-white/75 text-sm leading-relaxed">
                                    <span className="shrink-0 w-6 h-6 rounded-full border border-gold/50 text-gold grid place-items-center text-xs font-bold">
                                        {i + 1}
                                    </span>
                                    {step}
                                </li>
                            ))}
                        </ol>

                        <a
                            href={WHATSAPP}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-gold font-semibold hover:underline"
                        >
                            <MessageCircle className="w-5 h-5" />
                            Prefer WhatsApp? Message us instead
                        </a>
                    </div>

                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl">
                        <BookingForm sourceName="City Transfer Page" />
                    </div>
                </div>
            </section>

            {/* ── I. FAQs — FAQSection emits the FAQPage schema from this
                   same array, so visible text and schema stay identical. ──── */}
            <FAQSection
                faqs={faqs}
                title="Amalfi Transfers — Frequently Asked Questions"
                badge="Amalfi questions"
            />

            {/* ── J. Related destinations ──────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">
                        Nearby destinations and guides
                    </h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        Amalfi is one town on a coast full of them. These pages cover the places most
                        often combined with it.
                    </p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {relatedLinks.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className="group bg-white rounded-xl p-5 border border-gray-100 hover:border-gold/50 hover:shadow-md transition"
                            >
                                <p className="text-navy font-bold text-[0.95rem] mb-1 group-hover:text-gold transition">
                                    {l.label}
                                </p>
                                <p className="text-gray-500 text-sm">{l.note}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
