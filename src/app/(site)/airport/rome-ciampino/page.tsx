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
    Plane, PlaneLanding, PlaneTakeoff, Train, Bus, Car,
    ChevronRight, MessageCircle, MapPin, Users, Luggage, CalendarClock, AlertTriangle,
} from 'lucide-react';

/**
 * /airport/rome-ciampino — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared airport/[slug] template, which has no
 * airportRichData entry for 'rome-ciampino' — so the page rendered its
 * thinnest form. A static segment here takes the URL over without adding one,
 * the pattern already used by /airport/bergamo, /airport/turin and
 * /airport/milan-malpensa. Confirmed after build via prerender-manifest
 * srcRoute.
 *
 * ## Claims audit
 *
 * The shared data entry for this airport (page-data.ts) and the live meta
 * description carry claims that are not republished here:
 *
 *   "fixed pricing to all Rome neighbourhoods"      contradicts the quote model
 *   "Fixed-price transfers to all Rome districts"   same
 *   "No meters and no hidden fees"                  same
 *   "Faster than bus to Termini then metro"         unsupported comparison
 *   "24/7 service for all Ciampino flight times"    NOT confirmed — see below
 *   "most reliable and affordable"                  unsupported superlatives
 *   "top-rated English-speaking drivers"            unsupported
 *   sedan 3 pax + 2 bags / minivan 7 pax + 7 bags   unverified fleet inventory
 *   "preferred by Ryanair and Wizz Air"             see airlines note below
 *
 * Owner-confirmed on 2026-11-30, and therefore RETAINED:
 *   - meet and greet at arrivals
 *   - NCC-licensed drivers
 *
 * Owner-corrected on 2026-11-30, and therefore NOT stated anywhere here:
 *   - 24/7 availability. Cover is "subject to availability", so early and late
 *     flights are described as requestable, never as guaranteed.
 *
 * Airlines: the airline mix is deliberately described as "mostly low-cost"
 * without naming carriers. Wikipedia supports Ryanair as a base and "two
 * low-cost carriers"; Wizz Air appears in no source checked. Allocations
 * change, so no list is hardcoded.
 *
 * ## Sources
 *
 * OFFICIAL — Aeroporti di Roma (adr.it), the airport operator, pages
 * /pax-cia-ciampino, /pax-cia-bus, /pax-cia-train, /pax-cia-taxi,
 * /pax-cia-to-from and /pax-cia-car-and-scooter:
 *   - "Welcome to Rome Ciampino 'G.B. Pastine' Airport"
 *   - "just 15 km from Rome"; the airport "is in Via Appia Nuova"
 *   - "All the bus stops are opposite International Departures."
 *   - Daily coaches to Roma Termini are run by SIT, Terravision and
 *     RomeAirportBus-Schiaffini; ATRAL runs to Ciampino railway station and
 *     Roma Anagnina; ATAC runs lines 720 and 520.
 *   - The "Ciampino Airlink" is a Trenitalia combined bus-and-train service
 *     whose bus "leaves every 20 minutes from the square opposite the airport".
 *   - "Taxi service is available at the Arrivals Terminal."
 * DELIBERATELY NOT PUBLISHED, though ADR does state them: the official fixed
 * taxi fares. ADR's own page says they are "fixed by the responsible
 * municipality and may change, even without notice", and the page carries a
 * COVID-era caveat suggesting the figures may already be stale. A price
 * reprinted here would silently go wrong, so the page tells readers to check
 * with the airport, the municipality or the operator instead. Do not reinstate
 * the figures without re-verifying them against a current source.
 *
 * SECONDARY — Wikipedia, used only where ADR is silent and flagged as
 * approximate in the copy: the IATA code CIA, a single one-storey passenger
 * terminal, Rome's secondary international airport, and the low-cost mix.
 *
 * NOT PUBLISHED because unverified: any road journey time, any compass
 * bearing stated as fact (ADR gives no direction; Wikipedia says 12.0 km
 * south-south-east against ADR's 15 km, so the copy says "about 15 km" and
 * "south-east of the city" without a precise figure), the number of terminals
 * as an official fact, and any NCC pickup arrangement at the kerb, which no
 * ADR page describes.
 */

const CANONICAL = '/airport/rome-ciampino';

/**
 * No photograph of Ciampino exists in the project or on Pexels/Unsplash, and
 * the existing /images/rome airport.png is an aerial of the Tyrrhenian coast
 * on approach to Fiumicino — sea and beach, where Ciampino is inland. Using it
 * would misrepresent the airport. This is an honest generic alternative: a
 * transfer vehicle at an airport kerbside, with alt text that describes the
 * photograph and does not claim it is Ciampino.
 */
const HERO_IMAGE = '/images/airport-kerbside-transfer.jpg';
const HERO_ALT =
    'A white minivan waiting at an airport terminal kerbside under a canopy, with a second vehicle behind it';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Rome%20Ciampino%20airport%20transfer.';

export const metadata: Metadata = {
    /**
     * 66 characters. Absolute, so it bypasses the layout's
     * "%s | Italy Taxi Service" template rather than doubling the brand.
     *
     * Structure is deliberate: the primary keyword is unchanged and sits
     * first, where it carries the most weight; the call to action sits in the
     * middle where a scanning reader meets it; the brand closes. "Book a Taxi"
     * also carries the secondary keyword.
     */
    title: { absolute: 'Rome Ciampino Airport Transfers — Book a Taxi | Italy Taxi Service' },
    description:
        'Arrange a private transfer from Rome Ciampino Airport to central Rome, hotels and other destinations. Share your journey details and request a quotation.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Rome Ciampino Airport Transfers — Book a Taxi | Italy Taxi Service',
        description:
            'Private transfers to and from Rome Ciampino (CIA) — central Rome, Termini, Trastevere, the Vatican and beyond.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── CIA vs FCO. The single most useful thing this page can do. ─────────── */

const airportComparison = [
    { row: 'Airport', cia: 'Rome Ciampino “G.B. Pastine”', fco: 'Rome Fiumicino' },
    { row: 'Code on your ticket', cia: 'CIA', fco: 'FCO' },
    { row: 'Distance from Rome', cia: 'About 15 km, south-east and inland', fco: 'Further out, on the coast side' },
    { row: 'Scale', cia: 'The smaller of the two, mostly low-cost airlines', fco: 'Rome’s main international airport' },
    { row: 'Rail link', cia: 'No station at the airport — a bus connects to Ciampino station', fco: 'Has its own railway station' },
];

/* ── Transport options. Every detail is from the airport operator's own
      site; where ADR publishes no figure, none is given. ─────────────────── */

const transportOptions = [
    {
        icon: Bus,
        name: 'Airport coaches to Termini',
        detail:
            'SIT, Terravision and RomeAirportBus-Schiaffini each run a daily link to Roma Termini. The airport states that all bus stops are opposite International Departures, and that tickets can be bought online, from authorised agents in the Arrival Terminal, or on board.',
        suits: 'Travelling light to the Termini area, and happy to continue from there.',
        source: 'Airport website',
    },
    {
        icon: Train,
        name: 'Ciampino Airlink (bus + train)',
        detail:
            'A Trenitalia combined bus-and-train service. The airport states the bus leaves every 20 minutes from the square opposite the airport, runs to Ciampino station, and connects onward towards Termini.',
        suits: 'Reaching a station on the rail line, if you do not mind one change with your luggage.',
        source: 'Airport website',
    },
    {
        icon: Bus,
        name: 'Local ATRAL and ATAC buses',
        detail:
            'ATRAL links the airport to Ciampino railway station and to Roma Anagnina. ATAC runs line 720 to Roma Laurentina and line 520 to Roma Cinecittà and Subaugusta, which connect to the metro.',
        suits: 'The cheapest way in, if your destination is near a metro stop and you travel light.',
        source: 'Airport website',
    },
    {
        icon: Car,
        name: 'Official airport taxi',
        detail:
            'The airport states that taxi service is available at the Arrivals Terminal, that authorised taxis are white with a TAXI roof sign, and warns against accepting rides from people approaching you inside the terminal.',
        suits: 'Arriving without a booking and willing to queue at the rank.',
        source: 'Airport website',
    },
    {
        icon: Plane,
        name: 'Pre-booked private transfer',
        detail:
            'Arranged in advance for a named passenger, to a specific address, with the vehicle matched to your group and luggage before you travel, and the meeting arrangement agreed beforehand.',
        suits: 'Groups, families, a lot of luggage, awkward flight times, or an address away from the bus and metro lines.',
        source: 'What this page offers',
    },
];

/* ── Rome destinations. Each href was confirmed to return 200. ──────────── */

const romeDestinations = [
    { name: 'The historic centre', note: 'Much of it is inside a ZTL or pedestrianised, so the drop-off is the nearest point a vehicle may legally stop. Tell us the full address and we will tell you where that is.' },
    { name: 'Termini', note: 'For onward rail, or a hotel in the station district.' },
    { name: 'Trastevere', note: 'Narrow lanes and restricted streets, so the same caveat applies as for the centre.' },
    { name: 'The Vatican area', note: 'Prati and Borgo addresses are usually straightforward to reach by car.' },
    { name: 'The Colosseum area', note: 'Monti and Celio, where access varies street by street.' },
    { name: 'Rome more widely', note: 'EUR, the suburbs and the ring road are all requestable.', href: '/city/rome', label: 'Rome transfers and city journeys' },
];

const arrivalInfo = [
    'Your flight number and arrival date',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
    'The full destination address',
    'Child seats or accessibility requirements',
];

const departureInfo = [
    'The pickup address in full',
    'Your flight departure time and date',
    'The pickup time you would like',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
];

const quoteFactors = [
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses, which decide where a vehicle can legally stop.' },
    { icon: CalendarClock, label: 'Date and time', body: 'When you land, or when you need collecting.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, so it actually fits.' },
    { icon: Plane, label: 'Flight details', body: 'Your flight number, so the journey is planned around it.' },
    { icon: Car, label: 'Special requirements', body: 'Child seats, accessibility needs, or extra stops.' },
];

const hotelLinks = [
    { href: '/rome-ciampino-airport-to-hotel-artemide-transfer', label: 'Hotel Artemide', area: 'Via Nazionale' },
    { href: '/rome-ciampino-airport-to-hotel-pantheon-transfer', label: 'Hotel Pantheon', area: 'Pantheon' },
    { href: '/rome-ciampino-airport-to-hotel-santa-maria-transfer', label: 'Hotel Santa Maria', area: 'Trastevere' },
    { href: '/rome-ciampino-airport-to-le-meridien-visconti-rome-transfer', label: 'Le Méridien Visconti', area: 'Prati / Vatican' },
    { href: '/rome-ciampino-airport-to-hotel-capo-d-africa-transfer', label: 'Hotel Capo d’Africa', area: 'Colosseum' },
    { href: '/rome-ciampino-airport-to-hotel-de-russie-transfer', label: 'Hotel de Russie', area: 'Piazza del Popolo' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ───────── */

const faqs = [
    {
        q: 'Where is Rome Ciampino Airport?',
        a: 'Ciampino, full name Rome Ciampino “G.B. Pastine” Airport and shown as CIA on tickets, is on Via Appia Nuova south-east of Rome. The airport describes itself as just 15 km from the city, and unlike Fiumicino it is inland rather than near the coast.',
    },
    {
        q: 'What is the difference between Ciampino and Fiumicino?',
        a: 'They are two separate airports on opposite sides of Rome, both run by the same operator. Fiumicino (FCO) is Rome’s main international airport and has its own railway station; Ciampino (CIA) is the smaller one, used mostly by low-cost airlines, with no station at the airport itself. Check the code on your ticket before booking a transfer.',
        link: { text: 'Fiumicino (FCO)', href: '/airport/rome-fiumicino' },
    },
    {
        q: 'How do I arrange a transfer from Ciampino Airport to Rome?',
        a: 'Send your flight number, arrival date, how many passengers and cases you have, and the destination address. We come back with a quotation for that journey, and nothing is confirmed until you accept it.',
    },
    {
        q: 'Will someone meet me at arrivals?',
        a: 'Yes. Transfers include a meet and greet at arrivals, and the meeting arrangement is confirmed with you before the day of travel, along with a contact number to use once you land.',
    },
    {
        q: 'Can I book a transfer from my Rome hotel back to Ciampino?',
        a: 'Yes, departures are arranged the same way as arrivals. Send the pickup address, your flight time and the pickup time you would like.',
    },
    {
        q: 'Can you collect me for a very early or very late flight?',
        a: 'Early and late journeys can be requested and are subject to availability, so it is worth asking as far ahead as you can rather than assuming a slot is open. We confirm whether we can cover the time when we quote.',
    },
    {
        q: 'Can I request a transfer to the Vatican or Trastevere?',
        a: 'Yes, both are regular destinations. Parts of Trastevere and the centre are inside restricted or pedestrian zones, so the drop-off may be the nearest point a vehicle can legally reach rather than the door. We tell you where that is when we confirm.',
    },
    {
        q: 'What happens if my flight is delayed?',
        a: 'Send your flight number when you book and let us know as soon as you are aware of a delay. The waiting arrangement is agreed with you as part of the booking rather than being a standard allowance.',
    },
    {
        q: 'What information do you need for a quotation?',
        a: 'Pickup location, destination, travel date and time, passenger count, luggage, your flight number where relevant, and any child seat or accessibility requirements.',
    },
    {
        q: 'Can you take a group with a lot of luggage?',
        a: 'Tell us the number of passengers and cases when you request the quote and the vehicle is matched to them. Mention skis, golf bags or anything oversized, because they change what will fit.',
    },
];

const relatedLinks = [
    { href: '/airport/rome-fiumicino', label: 'Rome Fiumicino Airport (FCO)', note: 'Rome’s main airport' },
    { href: '/route/rome-ciampino-to-rome-fiumicino-taxi', label: 'Ciampino to Fiumicino transfer', note: 'Airport to airport' },
    { href: '/distance/rome-fiumicino-to-ciampino-distance', label: 'Fiumicino to Ciampino distance', note: 'Route and travel time' },
    { href: '/city/rome', label: 'Rome transfers', note: 'Journeys within the city' },
    { href: '/blog/fiumicino-or-ciampino-which-airport', label: 'Fiumicino or Ciampino?', note: 'Choosing between the two' },
    { href: '/blog/driver-pickup-rome-ciampino', label: 'Driver pickup at Ciampino', note: 'How arrivals work' },
    { href: '/route/ciampino-to-naples-taxi', label: 'Ciampino to Naples', note: 'Long-distance south' },
    { href: '/route/ciampino-to-sorrento-taxi', label: 'Ciampino to Sorrento', note: 'For the Amalfi Coast' },
    { href: '/services/airport-transfers', label: 'Airport transfers in Italy', note: 'How airport bookings work' },
];

export default function RomeCiampinoAirportPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Rome Ciampino Airport Transfers and Taxi Service"
                description="Private transfer and taxi service to and from Rome Ciampino Airport (CIA), for journeys to central Rome, Termini, Trastevere, the Vatican area and other destinations."
                url={CANONICAL}
                image={HERO_IMAGE}
            />

            {/* ── A. Hero ──────────────────────────────────────────────────── */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <Image src={HERO_IMAGE} alt={HERO_ALT} fill priority className="object-cover object-center" sizes="100vw" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E] via-[#0F1C2E]/92 to-[#0F1C2E]/55" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-20 md:pt-36 md:pb-28">
                    <Breadcrumb
                        items={[
                            { name: 'Home', item: '/' },
                            { name: 'Airports', item: '/airport' },
                            { name: 'Rome Ciampino', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Rome Ciampino Airport · CIA
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service from Rome Ciampino Airport
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Request a private transfer between CIA and central Rome, your hotel or
                            another destination — arriving or departing, with a meet and greet at
                            arrivals.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Every journey is quoted on its own details rather than from a price
                            list, and journeys are subject to availability. Send what you need and
                            you will have a price before anything is booked.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#ciampino-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Rome Ciampino Airport Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Request Your Ciampino Taxi Quote
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. The airport in brief ──────────────────────────────────── */}
            <section className="bg-white py-16 md:py-20 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                        {[
                            { k: 'Code on your ticket', v: 'CIA' },
                            { k: 'Full name', v: 'Rome Ciampino “G.B. Pastine” Airport' },
                            { k: 'Distance from Rome', v: 'About 15 km, inland to the south-east' },
                            { k: 'Address', v: 'Via Appia Nuova' },
                        ].map((f) => (
                            <div key={f.k} className="border-l-2 border-gold pl-5">
                                <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">{f.k}</p>
                                <p className="text-navy font-semibold leading-snug">{f.v}</p>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-3xl">
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Rome&apos;s smaller airport, and the one with no railway station
                        </h2>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                Ciampino sits inland south-east of Rome, on the Via Appia Nuova. It
                                is the smaller of the city&apos;s two airports and is used mostly by
                                low-cost airlines, which is why so many visitors arrive here without
                                having planned how they are getting into town.
                            </p>
                            <p>
                                The practical difference from Fiumicino is simple: Ciampino has no
                                railway station of its own. Every public option out of here begins
                                with a bus, whether that bus goes to Termini directly or drops you at
                                Ciampino station to pick up a train. That one fact shapes the whole
                                journey, particularly with luggage.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── G. CIA or FCO — moved up, it is the most useful thing here ── */}
            <section className="bg-navy py-20 md:py-28 relative overflow-hidden">
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{ backgroundImage: 'radial-gradient(#F4C430 0.5px, transparent 0.5px)', backgroundSize: '26px 26px' }}
                    aria-hidden="true"
                />
                <div className="max-w-5xl mx-auto px-5 relative">
                    <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                        Check before you book
                    </p>
                    <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                        Ciampino and Fiumicino are two different airports
                    </h2>
                    <p className="text-white/70 leading-relaxed max-w-3xl mb-10">
                        They sit on opposite sides of Rome and are run by the same operator, which
                        is exactly why they get confused. Booking a transfer to the wrong one is the
                        most expensive mistake available here, so it is worth thirty seconds with
                        your ticket.
                    </p>

                    <div className="overflow-x-auto -mx-5 px-5">
                        <table className="w-full min-w-[34rem] text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/15">
                                    <th scope="col" className="py-4 pr-4 text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] w-40">
                                        &nbsp;
                                    </th>
                                    <th scope="col" className="py-4 px-4 text-gold text-sm font-bold">Ciampino</th>
                                    <th scope="col" className="py-4 pl-4 text-white/70 text-sm font-bold">Fiumicino</th>
                                </tr>
                            </thead>
                            <tbody>
                                {airportComparison.map((r) => (
                                    <tr key={r.row} className="border-b border-white/10 align-top">
                                        <th scope="row" className="py-4 pr-4 text-white/45 text-xs font-semibold uppercase tracking-wide">
                                            {r.row}
                                        </th>
                                        <td className="py-4 px-4 text-white text-sm leading-relaxed">{r.cia}</td>
                                        <td className="py-4 pl-4 text-white/55 text-sm leading-relaxed">{r.fco}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="text-white/55 text-sm mt-8 leading-relaxed">
                        Flying into the other one?{' '}
                        <Link href="/airport/rome-fiumicino" className="text-gold font-semibold hover:underline">
                            Our Fiumicino page
                        </Link>{' '}
                        covers that airport, and there is a{' '}
                        <Link href="/route/rome-ciampino-to-rome-fiumicino-taxi" className="text-gold font-semibold hover:underline">
                            direct transfer between the two
                        </Link>{' '}
                        if your connection changes airport.
                    </p>
                </div>
            </section>

            {/* ── C. Getting into Rome ─────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Getting from CIA into Rome
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Five ways in, and when each one makes sense
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            A private transfer is not automatically the best choice and it is not
                            the cheapest. Here is an honest comparison. The bus, train and taxi
                            details come from the airport operator&apos;s own website; no fares or
                            journey times are reprinted, because those change and a stale figure
                            here would be worse than none.
                        </p>
                    </div>

                    <div className="space-y-5 mb-12">
                        {transportOptions.map((o) => (
                            <div key={o.name} className="grid md:grid-cols-[auto_1fr_1fr] gap-5 md:gap-8 items-start bg-[#F8F9FB] rounded-xl p-6 md:p-7">
                                <div className="w-11 h-11 rounded-lg bg-navy grid place-items-center shrink-0">
                                    <o.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="text-navy font-bold mb-2">{o.name}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{o.detail}</p>
                                    <p className="text-gray-400 text-xs mt-2 italic">Source: {o.source}</p>
                                </div>
                                <div className="md:border-l md:border-gray-200 md:pl-8">
                                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">Best when</p>
                                    <p className="text-gray-600 text-sm leading-relaxed">{o.suits}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white border-l-4 border-gold rounded-r-xl p-7 shadow-sm ring-1 ring-gray-100">
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                            <div>
                                <h3 className="text-navy font-bold mb-3">On prices, check the source</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-3">
                                    We deliberately do not reprint official taxi tariffs or public
                                    transport fares here. Municipal taxi rates and operator ticket
                                    prices change, and the airport&apos;s own notice says its fixed
                                    fares may change without warning — so a figure copied onto this
                                    page could be wrong by the time you read it.
                                </p>
                                <p className="text-gray-500 text-xs leading-relaxed">
                                    Check the current rate with the airport, the municipality or the
                                    operator before you travel. Our own transfers are not covered by
                                    any of those tariffs: each one is quoted individually from your
                                    journey details.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── D. Rome destinations ─────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-12">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Destinations</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Where Ciampino transfers go in Rome
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Rome&apos;s restricted and pedestrian zones mean the drop-off point
                            matters as much as the address. We do not claim access to every street.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-x-10 gap-y-6 mb-12">
                        {romeDestinations.map((d) => (
                            <div key={d.name} className="border-l-2 border-gray-200 pl-5">
                                {d.href ? (
                                    <Link href={d.href} className="text-navy font-bold hover:text-gold transition inline-flex items-center gap-1">
                                        {d.name}
                                        <ChevronRight className="w-3.5 h-3.5" />
                                        <span className="sr-only">{d.label}</span>
                                    </Link>
                                ) : (
                                    <p className="text-navy font-bold">{d.name}</p>
                                )}
                                <p className="text-gray-600 text-sm leading-relaxed mt-1.5">{d.note}</p>
                            </div>
                        ))}
                    </div>

                    <h3 className="text-navy font-bold text-lg mb-5">Hotel transfers from Ciampino</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                        {hotelLinks.map((h) => (
                            <Link key={h.href} href={h.href} className="group bg-white rounded-xl p-5 border border-gray-100 hover:border-gold/50 hover:shadow-md transition">
                                <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-1.5">{h.area}</p>
                                <p className="text-navy font-bold text-[0.95rem] group-hover:text-gold transition">{h.label}</p>
                            </Link>
                        ))}
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Your hotel does not need a page here — send the address with your request.
                        See also{' '}
                        <Link href="/services/hotel-transfers" className="text-gold font-semibold hover:underline">
                            how hotel transfers work
                        </Link>
                        .
                    </p>
                </div>
            </section>

            {/* ── E/F. Arrivals and departures ─────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Two different journeys</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Arriving at Ciampino and leaving from it need different details
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        {[
                            { icon: PlaneLanding, title: 'Arriving at CIA', intro: 'You are landing and need collecting.', list: arrivalInfo },
                            { icon: PlaneTakeoff, title: 'Departing from CIA', intro: 'You are being collected and taken to the airport.', list: departureInfo },
                        ].map((c) => (
                            <div key={c.title} className="border border-gray-200 bg-[#F8F9FB] rounded-xl p-7 md:p-8">
                                <div className="flex items-center gap-3 mb-2">
                                    <c.icon className="w-6 h-6 text-gold" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-xl">{c.title}</h3>
                                </div>
                                <p className="text-gray-500 text-sm mb-6">{c.intro}</p>
                                <ul className="space-y-3">
                                    {c.list.map((item) => (
                                        <li key={item} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                                            <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="border-l-2 border-gold pl-5">
                            <h3 className="text-navy font-bold text-sm mb-2">How the meeting works</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Transfers include a meet and greet at arrivals. The exact
                                arrangement, and a contact number to use when you land, are
                                confirmed with you before the day rather than left to chance.
                            </p>
                        </div>
                        <div className="border-l-2 border-gold pl-5">
                            <h3 className="text-navy font-bold text-sm mb-2">Early and late flights</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Journeys outside normal hours can be requested and are subject to
                                availability. Ask as far ahead as you can, and we will confirm
                                whether the time can be covered when we quote.
                            </p>
                        </div>
                    </div>

                    <p className="text-gray-500 text-sm mt-8 leading-relaxed max-w-3xl">
                        For a departure, tell us the pickup time you want rather than expecting one
                        to be chosen for you. How much margin you leave before a flight is a
                        personal judgement and depends on your airline and the day.
                    </p>
                </div>
            </section>

            {/* ── H. Quote factors ─────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Your quotation</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no published price list. The same Ciampino pickup can end at a
                            hotel a car can reach or at a restricted lane it cannot, and that changes
                            the job.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {quoteFactors.map((f) => (
                            <div key={f.label} className="flex gap-4 bg-white rounded-xl p-6 border border-gray-100">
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

            {/* ── I/K. Booking ─────────────────────────────────────────────── */}
            <section id="ciampino-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Rome Ciampino Airport Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing.
                        </p>
                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location — the airport, or your address.',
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
                        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gold font-semibold hover:underline">
                            <MessageCircle className="w-5 h-5" />
                            Prefer WhatsApp? Message us instead
                        </a>
                    </div>

                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl">
                        <BookingForm sourceName="Rome Ciampino Airport Page" />
                    </div>
                </div>
            </section>

            {/* ── J. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Rome Ciampino Transfers — Frequently Asked Questions"
                badge="Ciampino questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        Rome&apos;s other airport, the city itself, and the longer journeys people
                        most often book from a Ciampino arrival.
                    </p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {relatedLinks.map((l) => (
                            <Link key={l.href} href={l.href} className="group bg-white rounded-xl p-5 border border-gray-100 hover:border-gold/50 hover:shadow-md transition">
                                <p className="text-navy font-bold text-[0.95rem] mb-1 group-hover:text-gold transition">{l.label}</p>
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
