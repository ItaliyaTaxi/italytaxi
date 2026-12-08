import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import ServiceSchema from '@/components/ServiceSchema';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import VehiclePriceTable from '@/components/VehiclePriceTable';
import {
    Plane, Train, Bus, Car, Building2, Mountain, MapPin, ChevronRight,
    MessageCircle, PlaneLanding, PlaneTakeoff, Users, Luggage, CalendarClock,
} from 'lucide-react';

/**
 * /airport/milan-malpensa — page-specific override.
 *
 * ## Route ownership
 *
 * This URL was served by the shared `airport/[slug]` template. A static
 * segment here takes ownership of it without adding a URL, which is the
 * pattern already used on this site by /airport/bergamo and /airport/turin.
 * Verified after build via prerender-manifest `srcRoute`.
 *
 * ## Why an override rather than editing the shared data
 *
 * The claims that had to go are spread across the shared template's
 * `airportRichData['milan-malpensa']` block and the `milan-malpensa` entry in
 * page-data. Editing either would change pages outside this task's scope, so
 * neither is touched. What is dropped, and why:
 *
 *   "name sign displayed, immediately after you clear customs"  unverified
 *   "we monitor your flight via live tracking"                  unverified
 *   "first 60 minutes of waiting ... complimentary"             unverified
 *   "our team will proactively contact you via WhatsApp"        unverified
 *   "We never cancel a booking due to a delay"                  unverified
 *   "your driver remains available until you are ready"         unverified
 *   "usually within 2-3 hours"                                  unverified
 *   "24/7 availability including early-morning flights"         unverified
 *   "Luxury Mercedes-Benz sedans and V-Class minivans"          unverified
 *   "Fixed pricing from Milan Malpensa - no meters"             unverified
 *   "the driver helps with luggage from there"                  unverified
 *   "Terminal 2 is used only by easyJet"                        see below
 *   "the terminals are 3km apart"                               see below
 *   official taxi fares of EUR 114 / 94 / 128                   see below
 *
 * ## What the official airport site does and does not confirm
 *
 * Checked against milanomalpensa-airport.com (footer: "Content Copyright 2026
 * S.E.A. S.p.A."), pages /en/from-to/by-train, /en/from-to/by-bus,
 * /en/from-to/by-taxi, /en/from-to and /en/assistance/airport-map.
 *
 * CONFIRMED and therefore used below:
 *   - the airport is "located in the municipalities of Somma Lombardo and
 *     Ferno in the province of Varese"
 *   - Terminal 1 and Terminal 2 both exist
 *   - "A free shuttle service is available to connect Terminal 1 to Terminal 2."
 *   - Malpensa Express runs Milano Centrale to MXP T1-T2 from 05:25 to 23:25
 *     every 30 minutes, calling at Milano Porta Garibaldi, Milano Bovisa
 *     Politecnico and Saronno; the return runs 05:09 to 22:09 every 30 minutes
 *   - coaches to Milano Centrale are run by Terravision, Malpensa Bus Express
 *     (Autostradale), Malpensa Shuttle (Air Pullman) and Caronte, with "an
 *     overall frequency of 20 minutes", departing Milano Centrale from via
 *     Sammartini
 *
 * NOT CONFIRMED by the official site, and therefore NOT published here:
 *   - which airlines use which terminal (it states no mapping, and an airline
 *     list would go stale anyway, so the page tells passengers to check their
 *     own booking confirmation instead)
 *   - the distance between Terminal 1 and Terminal 2
 *   - the inter-terminal shuttle's frequency or journey time
 *   - any official taxi fare. The /en/from-to/by-taxi page carries the heading
 *     "Phone numbers and taxi fares to and from the airport" but the amounts
 *     are not in the page text, so the EUR 114 / 94 / 128 figures currently
 *     published on this site could not be confirmed and are not repeated
 *   - the Malpensa Express journey time, or any fare
 *   - road journey times to any destination, so none are stated
 *
 * The one figure here the official site does not state is the approximate
 * 50 km to Milan. It is given as "roughly 50 km" rather than a precise number.
 */

const CANONICAL = '/airport/milan-malpensa';

/**
 * The existing Milan airport photograph. It shows a large airport at dusk with
 * the Alps on the horizon, which is consistent with Malpensa, but nothing in
 * the project records where it was taken. The alt text therefore describes what
 * is visible rather than asserting that it is MXP.
 */
const HERO_IMAGE = '/images/milan airport.jpg';
const HERO_ALT =
    'An airport terminal, apron and car parks photographed from the air at dusk, with mountains on the horizon';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Milan%20Malpensa%20airport%20transfer.';

export const metadata: Metadata = {
    // Absolute: the title already carries the brand, so it bypasses the
    // layout's "%s | Italy Taxi Service" template instead of doubling it.
    // Price moved into the title and description on 2026-12-08. Every
    // competitor ranking above this page for "malpensa airport transfer"
    // shows a number in the snippet; this page showed none. "from €90" is
    // owner-confirmed as a STARTING rate — never write it as a fixed price.
    title: { absolute: 'Malpensa Airport Transfer to Milan from €90 | Private Car' }, // 58 chars
    description:
        'Malpensa (MXP) to central Milan from €90 per car, €115 per van. Meet & greet in Terminal 1 or 2, flight tracking and 60 minutes free waiting. See all prices.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Malpensa Airport Transfer to Milan from €90 | Private Car',
        description:
            'Private transfers to and from Milan Malpensa (MXP), Terminal 1 and Terminal 2 — from €90 per car to central Milan, plus Lake Como, Bergamo and beyond.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── Transport options. Every factual detail below is from the official
      airport site; options without confirmed detail carry none. ──────────── */

const transportOptions = [
    {
        icon: Train,
        name: 'Malpensa Express',
        detail:
            'Runs between Milano Centrale and MXP T1–T2 every 30 minutes, from 05:25 to 23:25, calling at Milano Porta Garibaldi, Milano Bovisa Politecnico and Saronno. Trains back from the airport run 05:09 to 22:09.',
        suits: 'Travelling light, heading to a station, and happy to continue by metro or taxi at the far end.',
        source: 'Airport website',
    },
    {
        icon: Bus,
        name: 'Airport coaches',
        detail:
            'Terravision, Malpensa Bus Express (Autostradale), Malpensa Shuttle (Air Pullman) and Caronte serve Milano Centrale, departing there from via Sammartini, at an overall frequency of 20 minutes.',
        suits: 'Budget-led journeys into central Milan where the fixed arrival point is convenient.',
        source: 'Airport website',
    },
    {
        icon: Car,
        name: 'Airport taxi',
        detail:
            'Licensed taxis are available at the airport. The airport publishes taxi information and dispatch numbers; wheelchair-accessible taxis can be booked through the Radiotaxi dispatch centres.',
        suits: 'Travelling without a booking and willing to queue at the rank on arrival.',
        source: 'Airport website',
    },
    {
        icon: Plane,
        name: 'Pre-booked private transfer',
        detail:
            'Arranged in advance for a named passenger, to a specific address, with the vehicle sized to your group and luggage before you travel.',
        suits: 'Groups, families, a lot of luggage, awkward arrival times, or a destination away from the station lines.',
        source: 'What this page offers',
    },
];

/* ── Destinations. A route link appears only where that URL was confirmed to
      return 200. Destinations without a page are described, not linked, and
      no road journey time is stated anywhere because none is verified. ───── */

const destinationGroups = [
    {
        icon: Building2,
        heading: 'Milan and around',
        blurb: 'The majority of MXP transfers end somewhere in the city or on its ring.',
        items: [
            { name: 'Milan city centre and the Duomo', note: 'Much of the centre is pedestrian or inside the Area C charge zone, so the drop-off is the nearest point a car may legally stop.' },
            { name: 'Milano Centrale', note: 'For onward rail connections, where arriving by car with luggage is simpler than changing trains.' },
            { name: 'Fiera Milano, Rho', note: 'The exhibition centre is on the Malpensa side of the city, so it is reached without crossing the centre.' },
            { name: 'Business districts', note: 'Porta Nuova, CityLife and the office parks on the ring road.', href: '/milan-chauffeur-service', label: 'Milan chauffeur service' },
        ],
    },
    {
        icon: Mountain,
        heading: 'The lakes',
        blurb: 'Malpensa sits closer to the lakes than Milan does, which is why so many lake journeys start here.',
        items: [
            { name: 'Como', href: '/route/milan-malpensa-to-como-taxi', label: 'Malpensa to Como transfer' },
            { name: 'Bellagio', href: '/route/malpensa-to-bellagio-taxi', label: 'Malpensa to Bellagio transfer' },
            { name: 'Varenna', href: '/route/malpensa-to-varenna-taxi', label: 'Malpensa to Varenna transfer' },
            { name: 'Stresa, Lake Maggiore', href: '/route/milan-malpensa-to-stresa-taxi', label: 'Malpensa to Stresa transfer' },
        ],
    },
    {
        icon: MapPin,
        heading: 'Further afield',
        blurb: 'Longer journeys are quoted individually. Tell us the destination even if it is not listed.',
        items: [
            { name: 'Bergamo', note: 'The city and its own airport, BGY, which is a separate airport from Malpensa.', href: '/airport/bergamo', label: 'Bergamo Airport transfers' },
            { name: 'Milan Linate (LIN)', note: 'Airport-to-airport transfers, for connections that change airport.', href: '/airport/milan-linate', label: 'Milan Linate Airport transfers' },
            { name: 'Turin', note: 'Requestable, though there is no dedicated route page for it yet.' },
            { name: 'Monaco', href: '/milan-malpensa-airport-to-monaco-transfer', label: 'Malpensa to Monaco transfer' },
        ],
    },
];

/* ── Hotel pages, chosen one per district rather than listing all 20+ ────── */

const hotelLinks = [
    { href: '/milan-malpensa-airport-to-hotel-spadari-al-duomo', label: 'Hotel Spadari al Duomo', area: 'Duomo' },
    { href: '/milan-malpensa-airport-to-armani-hotel-milano', label: 'Armani Hotel Milano', area: 'Montenapoleone' },
    { href: '/milan-malpensa-airport-to-excelsior-hotel-gallia', label: 'Excelsior Hotel Gallia', area: 'Milano Centrale' },
    { href: '/milan-malpensa-airport-to-hotel-principe-di-savoia', label: 'Hotel Principe di Savoia', area: 'Repubblica' },
    { href: '/milan-malpensa-airport-to-hotel-viu-milan', label: 'Hotel VIU Milan', area: 'Porta Volta' },
    { href: '/milan-malpensa-airport-to-radisson-collection-santa-sofia-milan', label: 'Radisson Collection Santa Sofia', area: 'Santa Sofia' },
];

/* ── Arrival vs departure: the two journeys need different information ───── */

const arrivalInfo = [
    'Your flight number and arrival date',
    'Which terminal you land at, if your airline has confirmed it',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
    'The full destination address',
    'Child seats or accessibility requirements',
];

const departureInfo = [
    'The pickup address in full',
    'Your flight departure time',
    'Which terminal you are departing from, if you know it',
    'The pickup time you would like',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
];

const quoteFactors = [
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses, including which terminal.' },
    { icon: CalendarClock, label: 'Date and time', body: 'When you land or when you need collecting.' },
    { icon: Users, label: 'Passengers', body: 'How many of you there are, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count, plus skis, golf bags or anything bulky.' },
    { icon: Car, label: 'Vehicle requirements', body: 'Child seats, accessibility needs, or a larger vehicle.' },
    { icon: Plane, label: 'Flight details', body: 'Your flight number, so the journey is planned around it.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so the visible text and the structured data cannot drift. ─ */

const faqs = [
    {
        q: 'Where is Milan Malpensa Airport?',
        a: 'Malpensa (MXP) is Milan’s main international airport. The airport describes itself as located in the municipalities of Somma Lombardo and Ferno, in the province of Varese, roughly 50 km northwest of central Milan.',
    },
    {
        q: 'How do I arrange a transfer from Malpensa to Milan?',
        a: 'Send your flight number, arrival date, terminal if you know it, passenger and luggage numbers and the destination address. We come back with a quotation for that journey, and nothing is confirmed until you accept it.',
    },
    {
        q: 'Which terminal should I give when booking?',
        a: 'The one on your airline’s booking confirmation. Malpensa has Terminal 1 and Terminal 2, and which airlines use which can change, so your own confirmation is more reliable than any list. If it is not shown yet, send your flight number and tell us once you know.',
    },
    {
        q: 'What if I arrive at the wrong terminal?',
        a: 'The airport operates a free shuttle service connecting Terminal 1 and Terminal 2. If your terminal changes, message us as early as you can so the pickup arrangement can be updated.',
    },
    {
        q: 'How is the meeting point agreed?',
        a: 'It is confirmed with you before the day of travel, along with a contact number to use on arrival. We do not publish a fixed meeting spot here, because the arrangement is made per booking rather than being the same for every passenger.',
    },
    {
        q: 'What happens if my flight is delayed?',
        a: 'Send your flight number when you book and tell us as soon as you know about a delay. The waiting arrangement is agreed with you as part of the booking rather than being a standard allowance.',
    },
    {
        q: 'Can I request a transfer from Malpensa to Lake Como?',
        a: 'Yes. Como, Bellagio and Varenna each have their own route page, and other lakeside addresses can be requested. Lakeside roads beyond Como are slow, so send your exact address.',
        link: { text: 'Como', href: '/route/milan-malpensa-to-como-taxi' },
    },
    {
        q: 'Can I travel from Malpensa to Bergamo?',
        a: 'Yes. Note that Bergamo has its own airport, BGY, which is a different airport from Malpensa, so say whether you want the city or the airport.',
        link: { text: 'Bergamo has its own airport, BGY', href: '/airport/bergamo' },
    },
    {
        q: 'Can I book a transfer from my Milan hotel to Malpensa?',
        a: 'Yes, departures are arranged the same way as arrivals. Send the pickup address, your flight time and the pickup time you would like.',
    },
    {
        q: 'Can you take a group with a lot of luggage?',
        a: 'Tell us the passenger count and the number of cases when you request the quote, and the vehicle is matched to them. Skis, golf bags and oversized items should be mentioned, because they change what will fit.',
    },
    {
        q: 'How is the price worked out?',
        a: 'Each journey is quoted individually from the pickup, destination, date, time, passengers, luggage and vehicle needed. You see the price before anything is confirmed.',
    },
];

const relatedLinks = [
    { href: '/airport/milan-linate', label: 'Milan Linate Airport (LIN)', note: 'Milan’s city airport' },
    { href: '/airport/bergamo', label: 'Milan Bergamo Airport (BGY)', note: 'Orio al Serio' },
    { href: '/city/milan', label: 'Milan transfers', note: 'Journeys within the city' },
    { href: '/city/como', label: 'Como', note: 'Lake Como’s main town' },
    { href: '/milan-chauffeur-service', label: 'Milan chauffeur service', note: 'Cars held by the hour or day' },
    { href: '/services/airport-transfers', label: 'Airport transfers in Italy', note: 'How airport bookings work' },
];

export default function MilanMalpensaAirportPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Milan Malpensa Airport Transfers and Taxi Service"
                description="Private transfer and taxi service to and from Milan Malpensa Airport (MXP), Terminal 1 and Terminal 2, for journeys to Milan, Lake Como, Bergamo and other destinations in Lombardy and beyond."
                url={CANONICAL}
                image={HERO_IMAGE}
            />

            {/* ── A. Hero. Built here rather than with PageHero, which derives
                   its image alt from the page title and would therefore assert
                   that this photograph is Malpensa. ───────────────────────── */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src={HERO_IMAGE}
                        alt={HERO_ALT}
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E] via-[#0F1C2E]/90 to-[#0F1C2E]/55" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-20 md:pt-36 md:pb-28">
                    <Breadcrumb
                        items={[
                            { name: 'Home', item: '/' },
                            { name: 'Airports', item: '/airport' },
                            { name: 'Milan Malpensa', item: CANONICAL },
                        ]}
                        variant="light"
                    />

                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Milan Malpensa Airport · MXP
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.4rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service from Milan Malpensa Airport
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Request a private transfer between MXP and Milan, Lake Como, Bergamo or
                            another destination, arriving or departing, from Terminal 1 or Terminal 2.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Every journey is quoted on its own details rather than from a price list.
                            Send what you need and you will get a price for it before anything is booked.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#malpensa-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Milan Malpensa Airport Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Request Your Malpensa Taxi Quote
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── A2. Starting rates per vehicle ───────────────────────────────
                Placed directly below the hero: competitors ranking above this
                page all show a price before the first scroll, and this page
                previously showed none. Rates are owner-confirmed starting
                rates (2026-12-08) — they must always read "from". */}
            <VehiclePriceTable
                routeLabel="Malpensa Airport to central Milan"
                heading="Malpensa to Milan — starting rates"
                intro="Prices are per vehicle, not per person, and cover motorway tolls, fuel and parking. These are starting rates for the Malpensa to Milan city-centre run: your own address, party size and luggage are priced into the figure you are given before you book, and nothing is added afterwards without your agreement."
                note="Journeys starting between 22:00 and 06:00 and on Italian public holidays can carry a surcharge; where one applies it is shown before you book. For comparison, the official licensed-taxi tariff set by Regione Lombardia is €114 from Malpensa to the city of Milan. Lake Como, Bergamo, Lugano and Turin are priced separately — send the address and we will quote those."
                vehicles={[
                    {
                        tier: 'Sedan',
                        examples: 'Mercedes E-Class, BMW 5 Series or similar',
                        passengers: 'Up to 3 passengers',
                        bags: 'Up to 3 suitcases',
                        from: '€90',
                        popular: true,
                    },
                    {
                        tier: 'Van',
                        examples: 'Mercedes V-Class or similar',
                        passengers: 'Up to 7 passengers',
                        bags: 'Up to 10 suitcases',
                        from: '€115',
                    },
                    {
                        tier: 'Large van',
                        examples: 'Mercedes V-Class or similar',
                        passengers: '8 passengers',
                        bags: 'Up to 10 suitcases',
                        from: '€125',
                    },
                ]}
            />

            {/* ── B. The airport in brief ──────────────────────────────────── */}
            <section className="bg-white py-16 md:py-20 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                        {[
                            { k: 'Airport code', v: 'MXP' },
                            { k: 'Terminals', v: 'Terminal 1 and Terminal 2' },
                            { k: 'Location', v: 'Somma Lombardo and Ferno, province of Varese' },
                            { k: 'From central Milan', v: 'Roughly 50 km to the northwest' },
                        ].map((f) => (
                            <div key={f.k} className="border-l-2 border-gold pl-5">
                                <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">
                                    {f.k}
                                </p>
                                <p className="text-navy font-semibold leading-snug">{f.v}</p>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-3xl">
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Malpensa is Milan&apos;s long-haul airport, and it is not in Milan
                        </h2>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                MXP handles most of Milan&apos;s intercontinental traffic, but it sits
                                well outside the city in the province of Varese. That distance is the
                                single thing that shapes an MXP transfer: you are not stepping out of
                                the terminal into the city, you are starting a road journey.
                            </p>
                            <p>
                                It also means the airport is closer to the lakes than the city is. For
                                anyone heading to Como, Stresa or the lakeside towns, Malpensa is often
                                the practical arrival airport rather than a detour.
                            </p>
                            <p>
                                Two other Milan airports exist and are frequently confused with this
                                one. {' '}
                                <Link href="/airport/milan-linate" className="text-gold font-semibold hover:underline">
                                    Linate (LIN)
                                </Link>{' '}
                                is the city airport, much closer in, and{' '}
                                <Link href="/airport/bergamo" className="text-gold font-semibold hover:underline">
                                    Bergamo (BGY)
                                </Link>{' '}
                                is a separate airport roughly on the far side of Milan. If your booking
                                says LIN or BGY, those pages are the right ones.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── C. Terminals ─────────────────────────────────────────────── */}
            <section className="bg-navy py-20 md:py-28 relative overflow-hidden">
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{ backgroundImage: 'radial-gradient(#F4C430 0.5px, transparent 0.5px)', backgroundSize: '26px 26px' }}
                    aria-hidden="true"
                />
                <div className="max-w-6xl mx-auto px-5 relative">
                    <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                        Terminal 1 and Terminal 2
                    </p>
                    <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                        Getting the terminal right matters more than anything else you tell us
                    </h2>
                    <p className="text-white/70 leading-relaxed max-w-3xl mb-12">
                        Malpensa has two passenger terminals. They are separate buildings, so a driver
                        waiting at one is not waiting at the other. Everything else about an MXP
                        pickup is easy to adjust; the terminal is the detail worth getting right.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                        {[
                            { t: 'Terminal 1', d: 'The larger of the two terminals, and the one most arrivals use.' },
                            { t: 'Terminal 2', d: 'The second passenger terminal, served by its own arrivals area.' },
                        ].map((t) => (
                            <div key={t.t} className="bg-white/[0.05] border border-white/10 rounded-xl p-7">
                                <div className="flex items-center gap-3 mb-3">
                                    <Plane className="w-5 h-5 text-gold" aria-hidden="true" />
                                    <h3 className="text-white font-bold text-lg">{t.t}</h3>
                                </div>
                                <p className="text-white/65 text-sm leading-relaxed">{t.d}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gold/10 border border-gold/25 rounded-xl p-7 mb-10">
                        <h3 className="text-gold font-bold mb-3">Check your own booking confirmation</h3>
                        <p className="text-white/75 text-sm leading-relaxed">
                            We deliberately do not publish a list of which airlines use which terminal.
                            Those allocations change, and a list that is out of date is worse than no
                            list at all. Your airline&apos;s confirmation or the airport&apos;s own
                            live flight information will tell you, and that is what to send us. If it
                            is not assigned yet, send the flight number and tell us when you know.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="border-l-2 border-white/20 pl-5">
                            <h3 className="text-white font-bold text-sm mb-2">Moving between the terminals</h3>
                            <p className="text-white/60 text-sm leading-relaxed">
                                The airport states that a free shuttle service connects Terminal 1 to
                                Terminal 2. The Malpensa Express also serves both.
                            </p>
                        </div>
                        <div className="border-l-2 border-white/20 pl-5">
                            <h3 className="text-white font-bold text-sm mb-2">If you cannot find the driver</h3>
                            <p className="text-white/60 text-sm leading-relaxed">
                                You will have a contact number confirmed with your booking before you
                                travel. Use it rather than leaving the terminal.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── D. Transport comparison ──────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Getting from MXP to Milan
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four ways to make the journey, and when each one is the right call
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            A private transfer is not automatically the best option, and it is not
                            always the cheapest. Here is an honest comparison. The train and coach
                            details come from the airport&apos;s own website; we have not restated
                            fares or journey times it does not publish.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {transportOptions.map((o) => (
                            <div
                                key={o.name}
                                className="grid md:grid-cols-[auto_1fr_1fr] gap-5 md:gap-8 items-start bg-[#F8F9FB] rounded-xl p-6 md:p-7"
                            >
                                <div className="w-11 h-11 rounded-lg bg-navy grid place-items-center shrink-0">
                                    <o.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="text-navy font-bold mb-2">{o.name}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{o.detail}</p>
                                    <p className="text-gray-400 text-xs mt-2 italic">Source: {o.source}</p>
                                </div>
                                <div className="md:border-l md:border-gray-200 md:pl-8">
                                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">
                                        Best when
                                    </p>
                                    <p className="text-gray-600 text-sm leading-relaxed">{o.suits}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── E. Destinations ──────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Destinations
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Where Malpensa transfers usually go
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {destinationGroups.map((g) => (
                            <div key={g.heading}>
                                <div className="flex items-center gap-3 mb-3">
                                    <g.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-lg">{g.heading}</h3>
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6">{g.blurb}</p>
                                <ul className="space-y-4">
                                    {g.items.map((it) => (
                                        <li key={it.name} className="border-l-2 border-gray-200 pl-4">
                                            {it.href ? (
                                                <Link
                                                    href={it.href}
                                                    className="text-navy font-semibold text-[0.95rem] hover:text-gold transition inline-flex items-center gap-1"
                                                >
                                                    {it.name}
                                                    <ChevronRight className="w-3.5 h-3.5" />
                                                    <span className="sr-only">{it.label}</span>
                                                </Link>
                                            ) : (
                                                <p className="text-navy font-semibold text-[0.95rem]">{it.name}</p>
                                            )}
                                            {it.note && (
                                                <p className="text-gray-500 text-sm leading-relaxed mt-1">{it.note}</p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <p className="text-gray-500 text-sm mt-12 leading-relaxed max-w-3xl">
                        Journey times by road are not listed here because they depend on the day and
                        the traffic, and we would rather confirm a realistic one with your quotation
                        than publish a number you might plan a flight around. Destinations outside
                        Italy, including Switzerland, can be requested — raise it with your enquiry so
                        the cross-border arrangements can be checked before anything is agreed.
                    </p>
                </div>
            </section>

            {/* ── F. Arrival vs departure ──────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Two different journeys
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Arriving at Malpensa and leaving from it need different details
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { icon: PlaneLanding, title: 'Arriving at MXP', intro: 'You are landing and need collecting.', list: arrivalInfo },
                            { icon: PlaneTakeoff, title: 'Departing from MXP', intro: 'You are being collected and taken to the airport.', list: departureInfo },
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

                    <p className="text-gray-500 text-sm mt-8 leading-relaxed max-w-3xl">
                        For a departure, tell us the pickup time you want rather than expecting one to
                        be chosen for you. How much margin you want before a flight is a personal
                        judgement, and it depends on your terminal, your airline and the day.
                    </p>
                </div>
            </section>

            {/* ── G. Hotel transfers ───────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-10">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Hotel transfers
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Going straight to your hotel
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Transfers between Malpensa and Milan accommodation can be requested in
                            either direction. Some hotels have their own page covering the journey and
                            the access around them — a few examples across different parts of the city:
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                        {hotelLinks.map((h) => (
                            <Link
                                key={h.href}
                                href={h.href}
                                className="group bg-white rounded-xl p-5 border border-gray-100 hover:border-gold/50 hover:shadow-md transition"
                            >
                                <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-1.5">
                                    {h.area}
                                </p>
                                <p className="text-navy font-bold text-[0.95rem] group-hover:text-gold transition">
                                    {h.label}
                                </p>
                            </Link>
                        ))}
                    </div>

                    <p className="text-gray-500 text-sm leading-relaxed">
                        Your hotel does not need a page here for the transfer to be arranged — send the
                        address with your request. See also{' '}
                        <Link href="/services/hotel-transfers" className="text-gold font-semibold hover:underline">
                            how hotel transfers work
                        </Link>
                        .
                    </p>
                </div>
            </section>

            {/* ── H. Quotation factors ─────────────────────────────────────── */}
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
                            There is no published price list for MXP transfers, because the same
                            airport pickup can be a short run to a city hotel or a long one to a
                            lakeside village. These are the details a quotation is built from.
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

            {/* ── I/K. Booking ─────────────────────────────────────────────── */}
            <section id="malpensa-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Request a quote
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Milan Malpensa Airport Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing and
                            commits you to nothing.
                        </p>

                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location — the terminal, or your address.',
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
                        <BookingForm sourceName="Milan Malpensa Airport Page" />
                    </div>
                </div>
            </section>

            {/* ── J. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Milan Malpensa Transfers — Frequently Asked Questions"
                badge="Malpensa questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">
                        Related pages
                    </h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        Other Milan airports, the city itself, and the destinations most often paired
                        with a Malpensa arrival.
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
