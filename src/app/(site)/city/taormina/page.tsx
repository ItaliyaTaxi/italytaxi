import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import ServiceSchema from '@/components/ServiceSchema';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import {
    Plane, PlaneLanding, PlaneTakeoff, Mountain, Waves, Car, Building2,
    ChevronRight, MessageCircle, MapPin, Users, Luggage, CalendarClock, Info,
} from 'lucide-react';

/**
 * /city/taormina — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared city/[slug] template. A static segment here
 * takes the URL over without adding one, the pattern already used by
 * /city/amalfi, /airport/bergamo and /airport/turin. Confirmed after build via
 * the prerender manifest's srcRoute.
 *
 * ## Why an override
 *
 * Taormina has no entry in cityData.ts, so the shared template skipped its
 * rich-content blocks and rendered its thinnest form: a one-line description
 * plus the template's hardcoded furniture. That furniture is the problem. It
 * carries a "99% Customer Satisfaction" figure, three testimonials with star
 * rows, an NCC badge, "24/7", a free-waiting-time figure, "complimentary
 * onboard Wi-Fi ... bottled water", "luxury Mercedes V-Class minivans" and
 * "Fixed price ... No meters. No hidden fees." All of it lives in the shared
 * template, so removing it there would change every city page at once.
 * Neither the template, cityData.ts nor page-data.ts is touched here.
 *
 * ## Sources
 *
 * OFFICIAL — Comune di Taormina, via the municipal pages linked from
 * comune.taormina.me.it under Turismo (parcheggi.aspx, pass-transito-e-sosta.aspx,
 * trasporto-urbano.aspx), all revised 27 September 2023:
 *   - "Il parcheggio 'Porta Catania', si sviluppa su 5 piani e può contenere
 *     fino ad un massimo di 650 autovetture."
 *   - "Il parcheggio 'Lumbi' al piano inferiore può accogliere 50 Autopulman"
 *     and "nei piani superiori ha una capienza massima di 850 autovetture."
 *   - "E' disponibile un servizio navetta dal parcheggio 'Lumbi' a 'Porta
 *     Messina'." — no frequency or timetable is given, so none is stated here.
 *   - Parcheggio Porta Pasquale and Parcheggio Mazzarò are listed without
 *     description.
 *   - "I soli veicoli che dal 1/01/2010 possono circolare nel centro storico
 *     di Taormina" are those "muniti dei nuovi PASS colorati (Azzurri, Gialli,
 *     Verdi e Rossi)", issued to residents, non-resident property and business
 *     owners, non-resident public service and non-resident tourist categories.
 *     The pages do not define the centro storico boundary or any hours.
 *
 * SECONDARY — Wikipedia, used only where the municipal pages are silent and
 * labelled as approximate in the copy: Taormina is on the east coast of
 * Sicily "on a cliff overlooking the Ionian Sea"; Mazzarò is a frazione of the
 * same comune; Isola Bella is a nature reserve just south of the town, with
 * "a narrow path that often connects the island to the mainland beach";
 * Giardini Naxos lies further south; an aerial tramway built in 1992 reaches
 * the beaches including Isola Bella.
 *
 * THIS SITE'S OWN DATA — the Catania Airport to Taormina route page publishes
 * approximately 60 km and about one hour. That figure is reused here, labelled
 * approximate, rather than a new one being invented.
 *
 * NOT PUBLISHED, because no source confirmed it: the term "ZTL" (the municipal
 * pages never use it), any permit hours or zone boundary, whether Corso
 * Umberto is pedestrianised, the shuttle's frequency, the cable car's operator
 * or journey time, the distances to Castelmola and Letojanni, and a precise
 * elevation — Wikipedia's own infobox (204 m) and body text (about 250 m)
 * disagree, so the copy says "roughly 200 metres".
 */

const CANONICAL = '/city/taormina';

const HERO_IMAGE = '/images/taormina-theatre-etna.jpg';
const HERO_ALT =
    'The ruins of the ancient theatre at Taormina, with the town behind it and Mount Etna on the horizon';

const COAST_IMAGE = '/images/taormina-town-coast.jpg';
const COAST_ALT =
    'Taormina seen from above: the hilltop town and the theatre headland, with the Ionian Sea far below';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20private%20transfer%20in%20Taormina.';

export const metadata: Metadata = {
    // Absolute: the title already carries the brand, so it bypasses the
    // layout's "%s | Italy Taxi Service" template rather than doubling it.
    title: { absolute: 'Taormina Private Transfers & Taxi Service | Italy Taxi Service' },
    description:
        'Arrange a private transfer or taxi in Taormina for Catania Airport, hotels and journeys around eastern Sicily. Share your travel details and request a quote.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Taormina Private Transfers & Taxi Service | Italy Taxi Service',
        description:
            'Private transfers to and from Taormina — Catania Airport, hotels, the coast below the town, and eastern Sicily.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── The three levels of Taormina. This is the page's signature section:
      the town's geography is the thing that decides every pickup here. ───── */

const levels = [
    {
        tier: 'Above the town',
        name: 'Castelmola',
        body: 'A separate village on the ridge above Taormina, reached by a narrow climbing road. Journeys up are requested like any other.',
    },
    {
        tier: 'The town',
        name: 'Taormina centro storico',
        body: 'The historic centre, roughly 200 metres above the sea on its cliff. Driving into it is permit-controlled, which is what shapes where a car can meet you.',
        highlight: true,
    },
    {
        tier: 'The shoreline below',
        name: 'Mazzarò and Isola Bella',
        body: 'Mazzarò is part of the same comune as Taormina, on the water directly below the town. Isola Bella sits just south of it, a nature reserve in a small bay joined to the beach by a narrow path.',
    },
];

/* ── Verified routes only. Each href returned 200 when checked. ──────────── */

const airportJourneys = [
    {
        icon: PlaneLanding,
        dir: 'Arriving',
        title: 'Catania Airport to Taormina',
        body: 'The usual arrival journey. Our route page for it gives approximately 60 km and about an hour, which varies with traffic and the time of day.',
        href: '/route/catania-airport-to-taormina-taxi',
        label: 'Catania Airport to Taormina transfer',
        needs: ['Flight number and arrival date', 'Passengers and luggage', 'Your accommodation address in full'],
    },
    {
        icon: PlaneTakeoff,
        dir: 'Departing',
        title: 'Taormina to Catania Airport',
        body: 'The return leg has its own page. Worth arranging at the same time as the arrival, while you still have the details to hand.',
        href: '/route/taormina-to-catania-airport-taxi',
        label: 'Taormina to Catania Airport transfer',
        needs: ['Your flight departure time', 'The pickup address and the time you want', 'Passengers and luggage'],
    },
];

/**
 * Confirmed: transfers to all four of these can be requested starting from
 * Taormina, quoted individually. None of them has a Taormina-origin route page,
 * so each link points at the Catania Airport page for the same destination and
 * the anchor text says so. No distance, duration, price or availability is
 * stated for the Taormina-origin version, because none is verified.
 */
const regionalRoutes = [
    { name: 'Syracuse', href: '/route/catania-airport-to-syracuse-taxi', label: 'Catania Airport to Syracuse transfer page', note: 'South down the coast, and the most common full-day request of the four.' },
    { name: 'Noto', href: '/route/catania-airport-to-noto-taxi', label: 'Catania Airport to Noto transfer page', note: 'Baroque town in the far south-east, often paired with Syracuse.' },
    { name: 'Ragusa', href: '/route/catania-airport-to-ragusa-taxi', label: 'Catania Airport to Ragusa transfer page', note: 'Inland in the Val di Noto.' },
    { name: 'Agrigento', href: '/route/catania-airport-to-agrigento-taxi', label: 'Catania Airport to Agrigento transfer page', note: 'Across the island to the Valley of the Temples.' },
];

const quoteFactors = [
    { icon: MapPin, label: 'Pickup and destination', body: 'The full addresses. In Taormina this decides where a vehicle can actually stop.' },
    { icon: CalendarClock, label: 'Date and time', body: 'When you land, or when you need collecting.' },
    { icon: Users, label: 'Passengers', body: 'How many of you there are, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, so what you have actually fits.' },
    { icon: Plane, label: 'Flight details', body: 'Your flight number where the journey connects to one.' },
    { icon: Car, label: 'Special requirements', body: 'Child seats, accessibility needs, or extra stops on the way.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so the visible text and the structured data cannot drift. ─ */

const faqs = [
    {
        q: 'Can I book a private transfer from Catania Airport to Taormina?',
        a: 'Yes, that is the most common Taormina journey. Send your flight number, arrival date, passenger and luggage numbers and the address you are going to, and you will get a quotation for it before anything is confirmed.',
        link: { text: 'Catania Airport to Taormina', href: '/route/catania-airport-to-taormina-taxi' },
    },
    {
        q: 'Can I arrange the return from Taormina to Catania Airport?',
        a: 'Yes, and it is worth booking both legs together. Send your flight departure time, the pickup address and the time you would like to be collected.',
        link: { text: 'Taormina to Catania Airport', href: '/route/taormina-to-catania-airport-taxi' },
    },
    {
        q: 'Can a car reach my hotel in the historic centre?',
        a: 'Sometimes, but not always. The comune restricts driving in the centro storico to vehicles holding one of its coloured permits, so where a vehicle can stop depends on your address. The meeting point is agreed with you before the day rather than assumed.',
    },
    {
        q: 'Where will the driver meet me if the car cannot reach the door?',
        a: 'At the nearest point a vehicle may legally stop, confirmed with you in advance so you can judge the walk with your luggage. Taormina also has public car parks, including Porta Catania and Lumbi, and the comune states that a shuttle service runs from the Lumbi car park to Porta Messina.',
    },
    {
        q: 'Can I request a transfer between Taormina and Giardini Naxos?',
        a: 'Yes. Giardini Naxos is a short journey south along the coast below the town, and transfers in either direction can be requested.',
    },
    {
        q: 'Can I arrange transport down to Mazzarò or Isola Bella?',
        a: 'Yes. Mazzarò is on the shoreline below Taormina and is part of the same comune; Isola Bella lies just south of it. A cable car also connects the town to the beaches below, which some visitors prefer for a short hop.',
    },
    {
        q: 'Can I request a transfer up to Castelmola?',
        a: 'Yes. Castelmola is the village on the ridge above Taormina, reached by a narrow climbing road. Tell us your exact pickup point in Taormina when you ask.',
    },
    {
        q: 'Can I arrange transport from Taormina to Mount Etna?',
        a: 'Yes. A private transfer to an agreed destination on the mountain can be requested from Taormina, including a journey where the driver waits while you spend time there and then brings you back. It is quoted individually. What it does not include is a guided excursion: there is no mountain guide, no guided commentary and no sightseeing-guide service.',
        link: { text: 'a journey where the driver waits', href: '/services/private-tours' },
    },
    {
        q: 'Can I travel from Taormina to Syracuse, Noto, Ragusa or Agrigento?',
        a: 'Yes, all four can be requested starting from Taormina and are quoted individually from your pickup address, the date and time and the number of passengers. Send the destination with your enquiry and say that you are starting in Taormina.',
    },
    {
        q: 'What information do you need to quote a Taormina transfer?',
        a: 'Pickup address, destination, travel date and time, passenger count, luggage, any flight details, and whether you need child seats or have accessibility requirements.',
    },
    {
        q: 'Can you take a group with a lot of luggage?',
        a: 'Tell us the number of passengers and the number of cases when you request the quote and the vehicle is matched to them. Mention anything oversized, because it changes what will fit.',
    },
];

const relatedLinks = [
    { href: '/airport/catania-fontanarossa', label: 'Catania Fontanarossa Airport (CTA)', note: 'The airport most Taormina journeys start at' },
    { href: '/distance/catania-airport-to-taormina-distance', label: 'Catania Airport to Taormina distance', note: 'Route and travel time' },
    { href: '/beach-transfer/taormina-beach-transfer', label: 'Taormina beach transfers', note: 'Journeys down to the shoreline' },
    { href: '/blog/catania-airport-to-taormina', label: 'Getting from Catania Airport to Taormina', note: 'Guide to the options' },
    { href: '/blog/messina-cruise-port-to-taormina-etna', label: 'Messina cruise port to Taormina', note: 'For passengers arriving by ship' },
    { href: '/services/airport-transfers', label: 'Airport transfers in Italy', note: 'How airport bookings work' },
];

export default function TaorminaCityPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Private Transfers and Taxi Service in Taormina"
                description="Private transfer and taxi service for journeys to and from Taormina, Sicily, including Catania Fontanarossa Airport, hotels in the historic centre, the coast at Mazzarò and Isola Bella, and destinations across eastern Sicily."
                url={CANONICAL}
                image={HERO_IMAGE}
            />

            {/* ── A. Hero ──────────────────────────────────────────────────── */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <Image src={HERO_IMAGE} alt={HERO_ALT} fill priority className="object-cover object-center" sizes="100vw" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0F1C2E]/95 via-[#0F1C2E]/80 to-[#0F1C2E]/40" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-20 md:pt-36 md:pb-28">
                    <Breadcrumb
                        items={[
                            { name: 'Home', item: '/' },
                            { name: 'Cities', item: '/city' },
                            { name: 'Taormina', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Taormina · Sicily
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service in Taormina
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Request a private transfer between Taormina and Catania Airport, your
                            hotel, the coast below the town, or anywhere else in eastern Sicily.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Each journey is quoted on its own details. Send us what you need and you
                            will have a price for it before anything is booked.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#taormina-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Taormina Private Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Request Your Taormina Taxi Quote
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. The three levels — the page's signature section ───────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Getting around Taormina
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Taormina is built on three levels, and that is the whole story
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            The town sits on a cliff above the Ionian Sea on Sicily&apos;s east coast,
                            with a village above it and a shoreline below. Almost every practical
                            question about a transfer here comes back to which level you are on.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-[1fr_1.05fr] gap-12 items-center">
                        <ol className="relative space-y-0">
                            {levels.map((l, i) => (
                                <li key={l.name} className="relative pl-12 pb-9 last:pb-0">
                                    {i < levels.length - 1 && (
                                        <span className="absolute left-[0.95rem] top-9 bottom-0 w-px bg-gray-200" aria-hidden="true" />
                                    )}
                                    <span
                                        className={`absolute left-0 top-1 w-8 h-8 rounded-full grid place-items-center ${
                                            l.highlight ? 'bg-gold text-navy' : 'bg-navy/5 text-navy'
                                        }`}
                                        aria-hidden="true"
                                    >
                                        {i === 0 ? <Mountain className="w-4 h-4" /> : i === 1 ? <Building2 className="w-4 h-4" /> : <Waves className="w-4 h-4" />}
                                    </span>
                                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-1.5">
                                        {l.tier}
                                    </p>
                                    <h3 className="text-navy font-bold text-lg mb-2">{l.name}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{l.body}</p>
                                </li>
                            ))}
                        </ol>

                        <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[3/2]">
                            <Image src={COAST_IMAGE} alt={COAST_ALT} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B2. Vehicle access — built on the municipal sources ──────── */}
            <section className="bg-navy py-20 md:py-28 relative overflow-hidden">
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{ backgroundImage: 'radial-gradient(#F4C430 0.5px, transparent 0.5px)', backgroundSize: '26px 26px' }}
                    aria-hidden="true"
                />
                <div className="max-w-6xl mx-auto px-5 relative">
                    <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                        Where a car can meet you
                    </p>
                    <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                        Driving into the historic centre is permit-controlled
                    </h2>
                    <p className="text-white/70 leading-relaxed max-w-3xl mb-12">
                        This is the part worth understanding before you book, because it decides
                        where your pickup actually happens.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                        <div className="bg-white/[0.05] border border-white/10 rounded-xl p-7">
                            <h3 className="text-white font-bold mb-3">What the comune says</h3>
                            <p className="text-white/65 text-sm leading-relaxed mb-4">
                                The municipality operates a colour-coded permit system for the centro
                                storico: since 1 January 2010 only vehicles carrying one of its
                                permits may drive there. The categories cover residents,
                                non-resident property and business owners, public service and
                                visitors.
                            </p>
                            <p className="text-white/50 text-xs leading-relaxed">
                                The municipal pages set out the permit categories but do not publish
                                the zone boundary or any hours, so we do not state either here.
                            </p>
                        </div>
                        <div className="bg-white/[0.05] border border-white/10 rounded-xl p-7">
                            <h3 className="text-white font-bold mb-3">What it means for your transfer</h3>
                            <p className="text-white/65 text-sm leading-relaxed">
                                The meeting point depends on your address rather than being the same
                                for everyone, and it is agreed with you before the day. Send the full
                                address when you request the quote, and say if you already know your
                                entrance is up steps or along a lane — that detail is the most useful
                                thing you can give us.
                            </p>
                        </div>
                    </div>

                    <div className="bg-gold/10 border border-gold/25 rounded-xl p-7">
                        <div className="flex items-start gap-3">
                            <Info className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                            <div>
                                <h3 className="text-gold font-bold mb-3">The town&apos;s public car parks</h3>
                                <p className="text-white/75 text-sm leading-relaxed mb-3">
                                    The comune lists four: <strong className="text-white">Porta Catania</strong>,
                                    on five levels with space for up to 650 cars;{' '}
                                    <strong className="text-white">Lumbi</strong>, whose lower level takes
                                    50 coaches and whose upper levels hold up to 850 cars; plus{' '}
                                    <strong className="text-white">Porta Pasquale</strong> and{' '}
                                    <strong className="text-white">Mazzarò</strong>. It also states that a
                                    shuttle service runs from the Lumbi car park to Porta Messina.
                                </p>
                                <p className="text-white/45 text-xs leading-relaxed">
                                    No timetable for that shuttle is published, so none is given here.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── C. Catania Airport ───────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Airport transfers
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Catania Fontanarossa is the airport for Taormina
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Catania Fontanarossa (CTA) is where almost every Taormina transfer begins
                            or ends. Arrivals and departures need different details, so they are set
                            out separately.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {airportJourneys.map((j) => (
                            <div key={j.href} className="border border-gray-200 rounded-xl p-7 md:p-8 flex flex-col">
                                <div className="flex items-center gap-3 mb-4">
                                    <j.icon className="w-6 h-6 text-gold" aria-hidden="true" />
                                    <span className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em]">
                                        {j.dir}
                                    </span>
                                </div>
                                <h3 className="text-navy font-bold text-xl mb-3">{j.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-6">{j.body}</p>
                                <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-3">
                                    Send us
                                </p>
                                <ul className="space-y-2 mb-7 flex-1">
                                    {j.needs.map((n) => (
                                        <li key={n} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                                            <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2" aria-hidden="true" />
                                            {n}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href={j.href}
                                    className="text-navy font-semibold text-sm inline-flex items-center gap-1 hover:text-gold transition"
                                >
                                    {j.label}
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── D/E. Regional journeys, and the transfer-vs-tour clarifier ─ */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-12">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Eastern Sicily
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Journeys beyond Taormina
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Transfers to Syracuse, Noto, Ragusa and Agrigento can all be requested
                            starting from Taormina. Each one is quoted individually from your pickup
                            address, the date and time, and how many of you are travelling. The
                            pages linked below describe the same destinations from Catania Airport,
                            so use them for background and tell us you are starting in Taormina.
                        </p>
                    </div>

                    <div className="divide-y divide-gray-200 border-y border-gray-200 mb-12">
                        {regionalRoutes.map((r) => (
                            <Link
                                key={r.href}
                                href={r.href}
                                className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-6 hover:bg-white transition px-2 -mx-2 rounded-lg"
                            >
                                <p className="sm:w-40 shrink-0 text-navy font-bold group-hover:text-gold transition">
                                    {r.name}
                                </p>
                                <p className="text-gray-600 text-sm leading-relaxed flex-1">{r.note}</p>
                                <ChevronRight className="w-5 h-5 text-navy/30 group-hover:text-gold transition shrink-0 hidden sm:block" />
                                <span className="sr-only">{r.label}</span>
                            </Link>
                        ))}
                    </div>

                    <div className="bg-white border-l-4 border-gold rounded-r-xl p-7">
                        <div className="flex items-center gap-3 mb-4">
                            <Mountain className="w-5 h-5 text-gold" aria-hidden="true" />
                            <h3 className="text-navy font-bold">Mount Etna: a private transfer, not a tour</h3>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed mb-3">
                            Private transport to Mount Etna can be requested from Taormina. That
                            means a car and driver taking you to an agreed destination on the
                            mountain, and, if you want it, waiting there while you spend time and
                            bringing you back. It is quoted individually like any other journey.
                        </p>
                        <p className="text-gray-600 text-sm leading-relaxed mb-3">
                            What it is not is a guided excursion. There is no mountain guide, no
                            guided commentary and no sightseeing-guide service, and we do not
                            arrange entrance tickets, crater walks or cable-car bookings. Those are
                            separate things to book yourself; we get you there and back.
                        </p>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Our{' '}
                            <Link href="/route/catania-airport-to-mount-etna-taxi" className="text-gold font-semibold hover:underline">
                                Catania Airport to Mount Etna page
                            </Link>{' '}
                            covers the same destination from the airport. For a driver held for an
                            agreed block of time, see{' '}
                            <Link href="/services/private-tours" className="text-gold font-semibold hover:underline">
                                private journeys with waiting time
                            </Link>{' '}
                            or{' '}
                            <Link href="/services/hourly-taxi" className="text-gold font-semibold hover:underline">
                                hourly hire
                            </Link>
                            .
                        </p>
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
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no price list for Taormina transfers. The same airport run can
                            end at a hotel a car can reach or at a lane it cannot, and that changes
                            the job. These are the details a quotation is built from.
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

            {/* ── H/J. Booking ─────────────────────────────────────────────── */}
            <section id="taormina-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Request a quote
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Taormina Private Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing.
                        </p>
                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter your pickup location.',
                                'Enter the destination.',
                                'Add the travel date and time.',
                                'Tell us how many passengers and how much luggage.',
                                'Add your flight number where relevant.',
                                'Send the request.',
                                'Review the quotation and the arrangements before confirming.',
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

            {/* ── I. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Taormina Transfers — Frequently Asked Questions"
                badge="Taormina questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">
                        Related pages
                    </h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The airport, the coast below the town, and guides to the journeys most often
                        paired with a stay in Taormina.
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
