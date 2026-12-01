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
    Plane, Ship, TrainFront, Mountain, Route as RouteIcon,
    Clock, Users, Luggage, MapPin, CalendarClock, Car, Wallet, CreditCard,
    ChevronRight, MessageCircle, AlertTriangle, Footprints,
} from 'lucide-react';

/**
 * /city/amalfi-coast — bespoke regional transfer hub.
 *
 * ## Route ownership
 *
 * Already a page-specific override (created 2026-11-19), so no route change
 * is involved. The slug, canonical and robots policy are unchanged. Neither
 * cityData.ts nor the shared city template is touched.
 *
 * ## What this rebuild replaces
 *
 * The previous version rendered through PageHero with /images/almafi.webp and
 * carried "24/7" twice and "door-to-door" twice. It is replaced rather than
 * patched because the regional hub needs a different shape from a city page:
 * its job is to explain a coastline and route people to the thirty-odd
 * Campania pages that already exist, not to re-describe each town.
 *
 * ## The image problem, and its scope
 *
 * /images/almafi.webp is the file identified during the /city/amalfi rebuild
 * as showing Positano while being used to illustrate Amalfi. It is referenced
 * in more than forty places across the project — page-data.ts, day-trips,
 * distance pages, the Italian translations, route-expansion and several
 * standalone pages. Fixing that sitewide is a separate, much larger job and
 * is NOT attempted here. This page simply stops using it.
 *
 * The replacement hero shows cliffs, sea and hillside houses and names no
 * town, because its Pexels alt text names none — a regional photograph for a
 * regional page. A second image reuses the verified Amalfi town photograph
 * added during the /city/amalfi rebuild, re-encoded smaller for this slot.
 *
 * ## Research: what is verified and what is not
 *
 * OFFICIAL — UNESCO, whc.unesco.org/en/statesparties/it: the Italian listing
 * carries "Costiera Amalfitana (1997)". That is the inscription name and
 * year, confirmed on UNESCO's own domain. The property page itself
 * (whc.unesco.org/en/list/830) returns HTTP 403, so the inscription criteria
 * and UNESCO's own list of comuni could NOT be read and are not published.
 *
 * OFFICIAL — Comune di Amalfi, comune.amalfi.sa.it, "Viabilità residenti"
 * page (published 29/03/2023, "Ultimo aggiornamento: 01/09/2026"):
 *   - "La zona verde è zona a traffico limitato" — the historic centre is a
 *     limited traffic zone.
 *   - Pedestrian-area access is granted by category, including "ai veicoli
 *     del servizio pubblico non di linea (taxi e noleggio con conducente)
 *     quando l'area pedonale sia la partenza o l'arrivo della corsa-servizio"
 *     — taxis and NCC vehicles, when the pedestrian area is the start or the
 *     end of the journey.
 *   - The page also lists daily closure windows, but those are written for
 *     "la stagione turistica 2025" and dated to that season, so NO time
 *     windows are published here. The rule shape is published; the 2025
 *     clock times are not.
 *
 * OFFICIAL — Comune di Amalfi BusPass regulation: coach parking and
 * passenger loading in Amalfi runs through a booking service, with advance
 * booking required, "un minimo di due ore consecutive", bookings no more than
 * "90 giorni" ahead, payment in advance and a "30 minuti" arrival tolerance.
 * No vehicle length, width, weight or seat limit appears in the regulation.
 *
 * NOT VERIFIED, therefore NOT PUBLISHED:
 *   - The SS163's official length or endpoints. Three different figures were
 *     found in secondary sources — 40 km Vietri to Positano, 50.36 km
 *     Sorrento to Amalfi, and about 80 km Salerno to Positano. They cannot
 *     all be right, and ANAS, the road authority, refused the connection
 *     (stradeanas.it, ECONNREFUSED). No distance or endpoint is stated.
 *   - Any official vehicle width, length or size restriction on the SS163.
 *     None was found in any readable official source. Nothing is claimed.
 *   - Any road journey time between any pair of towns.
 *   - UNESCO's own comuni list. The thirteen-comune composition is
 *     secondary-sourced and the page labels it as commonly defined rather
 *     than asserting it as official.
 *
 * On Sorrento and Salerno: the secondary source places the coast "south of
 * the Sorrentine Peninsula", with Sorrento appearing only among the
 * Sorrentine Peninsula comuni, and Salerno named as the city at the eastern
 * base rather than as a coast town. No official source confirmed either
 * exclusion, so the page frames this as the practical distinction that
 * affects the drive rather than as an official ruling. It matters
 * commercially: people book "the Amalfi Coast" meaning Sorrento and are
 * surprised by a different journey.
 *
 * ## Claims not made
 *
 * No 24/7, no flight tracking, no luggage assistance, no English-speaking
 * drivers, no vehicle brands, no passenger or luggage capacities, no fixed
 * prices, no fares of any kind, no guided tours or commentary, no guaranteed
 * journey times, no universal hotel-door access, and no promise that a cruise
 * excursion returns to the ship in time. NCC licensing is stated because the
 * owner has confirmed it.
 */

const CANONICAL = '/city/amalfi-coast';

const HERO_IMAGE = '/images/amalfi-coast-cliffs.webp';
const HERO_ALT =
    'The Amalfi Coast seen along the water, with pale houses stepping down a wooded cliff into the sea and open Tyrrhenian water to the horizon';

const TOWN_IMAGE = '/images/amalfi-town-view.webp';
const TOWN_ALT =
    'The town of Amalfi packed into its valley between steep headlands, its pastel houses rising in terraces above the waterfront';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20an%20Amalfi%20Coast%20transfer.';

export const metadata: Metadata = {
    // 66 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template.
    title: { absolute: 'Amalfi Coast Private Transfers & Taxi Service | Italy Taxi Service' },
    description:
        'Private transfers across the Amalfi Coast — Naples Airport and cruise port, hotels, and journeys between Positano, Amalfi and Ravello. Quoted per journey.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Amalfi Coast Private Transfers & Taxi Service | Italy Taxi Service',
        description:
            'Private road transfers across the Amalfi Coast, from Naples Airport, Naples cruise port and Salerno to Positano, Praiano, Amalfi, Ravello and the coastal towns.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE: the coast as a line, west to east, with the two places
      people wrongly place on it shown OFF the line at either end. Real
      geography, no invented routes. Towns without a page are named without
      a link. ──────────────────────────────────────────────────────────── */

const coastLine = [
    { name: 'Positano', href: '/city/positano', note: 'Western end, steep and famous' },
    { name: 'Praiano', href: null, note: 'Quieter, between the two' },
    { name: 'Furore', href: null, note: 'The fjord' },
    { name: 'Conca dei Marini', href: null, note: null },
    { name: 'Amalfi', href: '/city/amalfi', note: 'The centre, and the old republic' },
    { name: 'Atrani', href: null, note: 'Next door to Amalfi' },
    { name: 'Minori', href: null, note: null },
    { name: 'Maiori', href: null, note: 'The widest beach' },
    { name: 'Cetara', href: null, note: 'A working fishing town' },
    { name: 'Vietri sul Mare', href: null, note: 'Eastern end, the ceramics town' },
];

const offTheLine = [
    {
        name: 'Sorrento',
        where: 'North side of the peninsula',
        body: 'Across the ridge, facing the Bay of Naples rather than the Tyrrhenian. Commonly sold as "Amalfi Coast" and frequently booked that way, but the drive to it is a different journey — and so is the drive from it to Positano.',
        href: '/city/sorrento',
    },
    {
        name: 'Ravello',
        where: 'Above the coast, not on it',
        body: 'Inland and high up, reached by climbing from the coast road rather than along it. That climb is the whole character of the journey, which is why Ravello is treated separately here.',
        href: '/city/ravello',
    },
    {
        name: 'Salerno',
        where: 'The city at the eastern end',
        body: 'A full-sized city in the same province, where the coast road finishes. A useful arrival point by train or ship rather than a coastal village.',
        href: null,
    },
];

/* ── Arrival points. Each href confirmed against the build manifest. ──── */

const arrivals = [
    {
        icon: Plane,
        name: 'Naples Airport',
        code: 'NAP',
        body: 'The usual way in. Send the flight number and arrival date with your destination — the road journey differs a great deal depending on whether you are going to Sorrento, Positano or the far end of the coast.',
        links: [
            { label: 'Naples Airport transfers', href: '/airport/naples' },
            { label: 'to Positano', href: '/route/naples-airport-to-positano-taxi' },
            { label: 'to Amalfi', href: '/route/naples-airport-to-amalfi-taxi' },
            { label: 'to Ravello', href: '/route/naples-airport-to-ravello-taxi' },
            { label: 'to Praiano', href: '/route/naples-airport-to-praiano-taxi' },
            { label: 'to Sorrento', href: '/route/naples-airport-to-sorrento-taxi' },
        ],
    },
    {
        icon: Ship,
        name: 'Naples cruise port',
        code: 'Molo Beverello / Stazione Marittima',
        body: 'Ships dock in the city itself. Send the ship name, the docking time and — this is the part that matters — the all-aboard time, so the day can be planned backwards from it rather than forwards from breakfast.',
        links: [
            { label: 'Cruise port to Amalfi', href: '/route/naples-cruise-port-to-amalfi-taxi' },
            { label: 'Cruise port to Sorrento', href: '/route/naples-cruise-port-to-sorrento-taxi' },
            { label: 'Cruise port guide', href: '/blog/naples-cruise-port-to-amalfi-sorrento' },
        ],
    },
    {
        icon: Ship,
        name: 'Salerno cruise port',
        code: 'Eastern end of the coast',
        body: 'The other side of the coast entirely, and much closer to Vietri, Maiori and Amalfi than Naples is. There is no dedicated route page for it yet, so send the details with your request and it is quoted like any other journey.',
        links: [
            { label: 'Salerno cruise port guide', href: '/blog/salerno-cruise-port-to-amalfi-coast' },
        ],
    },
    {
        icon: TrainFront,
        name: 'Naples city and Centrale',
        code: 'Rail arrivals',
        body: 'Arriving by train puts you in the middle of Naples rather than at the airport, which is a different pickup. Say which station and which platform exit you will use.',
        links: [
            { label: 'Napoli Centrale to Amalfi', href: '/route/napoli-centrale-to-amalfi-taxi' },
            { label: 'Napoli Centrale to Positano', href: '/route/napoli-centrale-to-positano-taxi' },
            { label: 'Naples to the coast', href: '/route/naples-to-amalfi-coast-taxi' },
        ],
    },
];

/* ── Journeys along and above the coast, where a page exists. ─────────── */

const betweenTowns = [
    { from: 'Sorrento', to: 'Positano', href: '/route/sorrento-to-positano-taxi' },
    { from: 'Sorrento', to: 'Amalfi', href: '/route/sorrento-to-amalfi-taxi' },
    { from: 'Positano', to: 'Ravello', href: '/route/positano-to-ravello-taxi' },
];

/* ── Terms-backed. ──────────────────────────────────────────────────────── */

const waitingPolicy = [
    { k: 'International flights', v: '60 minutes from actual landing time' },
    { k: 'Domestic flights', v: '30 minutes from actual landing time' },
    { k: 'Hotel or address pickups', v: '15 minutes from the scheduled time', emphasis: true },
    { k: 'Train station pickups', v: '60 minutes from your train’s arrival' },
];

const quoteIncludes = [
    'Motorway tolls and road charges',
    'Fuel and parking',
    'Waiting time within the complimentary period',
    'No charge added at the end without prior agreement',
];

const quoteFactors = [
    { icon: MapPin, label: 'Pickup and destination', body: 'The full address. On this coast it decides where a vehicle can physically stop.' },
    { icon: CalendarClock, label: 'Date and time', body: 'Summer on the coast road is a different proposition from February.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything oversized — it matters where the last stretch is on foot.' },
    { icon: Car, label: 'Stops along the way', body: 'Pompeii on the way south, or a second town, changes the journey.' },
    { icon: Clock, label: 'Any fixed deadline', body: 'A flight, or a ship’s all-aboard time, which the plan is built backwards from.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ─────── */

const faqs = [
    {
        q: 'How do I book a private transfer on the Amalfi Coast?',
        a: 'Send the pickup and destination addresses, the date and time, how many passengers and cases you have, and any stop you want on the way. We come back with a quotation for that journey. Nothing is confirmed until you accept it, and the price you accept is the price you pay.',
    },
    {
        q: 'Is Sorrento on the Amalfi Coast?',
        a: 'Not really, and the distinction is worth knowing before you book. Sorrento sits on the northern side of the Sorrentine Peninsula facing the Bay of Naples, while the Amalfi Coast runs along the southern side. Plenty of accommodation is marketed as "Amalfi Coast" when it is in or near Sorrento. It is a perfectly good base and we travel there constantly — it is simply a different drive, and from Sorrento you cross the peninsula to reach Positano and Amalfi.',
        link: { text: 'Sorrento transfers', href: '/city/sorrento' },
    },
    {
        q: 'Can I travel from Naples Airport to Positano or Amalfi?',
        a: 'Yes, these are among the journeys we are asked for most. Send the flight number and the full address of where you are staying, because the coastal stretch is slow and the exact property decides where the vehicle can set you down. Each of the main destinations has its own page with more detail.',
        link: { text: 'Naples Airport to Positano', href: '/route/naples-airport-to-positano-taxi' },
    },
    {
        q: 'Can I book a transfer from a cruise ship?',
        a: 'Yes, from Naples and from Salerno. Send the ship name, the docking time and the all-aboard time, and the day is planned backwards from the deadline. One honest caveat: we cannot guarantee that any shore excursion returns you to the ship by a particular moment. The coast road does what it does, and a cruise line will not hold a sailing. We plan with margin and tell you if what you want is not realistic.',
        link: { text: 'Naples cruise port to Amalfi', href: '/route/naples-cruise-port-to-amalfi-taxi' },
    },
    {
        q: 'Can the driver collect me from my hotel door?',
        a: 'Sometimes, and it depends entirely on the address. A great deal of accommodation on this coast is reached by stepped lanes, private paths or streets no vehicle may enter, and some hotels are several flights of steps above or below the road. Send the exact address and we will tell you the closest point a vehicle can reach before you book, rather than discovering it with your cases in hand.',
    },
    {
        q: 'Can a car reach the centre of Amalfi itself?',
        a: 'With care, and subject to the town’s own rules. The Comune di Amalfi operates the historic centre as a limited traffic zone with a pedestrian area inside it, and its published rules allow access to taxis and NCC hire vehicles when the pedestrian area is the start or the end of the journey. Those rules carry time restrictions that the comune sets by season, so the practical arrangement is confirmed with you when we quote rather than assumed.',
    },
    {
        q: 'Can I request several stops in one journey?',
        a: 'Yes. Tell us every place you want to call at and roughly how long at each, and the whole thing is quoted as one journey — Naples to Pompeii to Positano, say, or Amalfi up to Ravello and on to Positano. Worth listing the stops when you ask: adding them afterwards changes the booking details, which under our Terms can revise the price.',
    },
    {
        q: 'Is a private transfer with stops the same as a guided tour?',
        a: 'No, and we would rather be clear about it. This is private road transport: a car and a driver taking you between the places you have asked for. It is not a guided tour, there is no guide and no commentary, and we do not sell excursions or arrange entry tickets. If you want a guided experience, you want a different kind of company.',
    },
    {
        q: 'How long does a journey along the coast take?',
        a: 'No times appear on this page, deliberately. The coast road is narrow, winding and carved into cliffs, and in summer a short distance on a map can take a long time in a car — while the same stretch in winter may take half as long. Published figures for this coast vary wildly even between reputable sources. A realistic estimate for your journey, on your date, comes with your quotation.',
    },
    {
        q: 'How is the price worked out, and is it fixed?',
        a: 'From the pickup and destination addresses, the date and time, the passengers, the luggage and any stops. There is no price list. Once you accept the quotation it is fixed and all-inclusive under our Terms: tolls, road charges, fuel, parking and waiting within the complimentary period are inside it, and nothing is added at the end without your prior agreement.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
];

const relatedLinks = [
    { href: '/city/amalfi', label: 'Amalfi', note: 'The town itself' },
    { href: '/city/positano', label: 'Positano', note: 'The western end' },
    { href: '/city/ravello', label: 'Ravello', note: 'Above the coast' },
    { href: '/city/sorrento', label: 'Sorrento', note: 'Across the peninsula' },
    { href: '/airport/naples', label: 'Naples Airport', note: 'The main gateway' },
    { href: '/city/naples', label: 'Naples transfers', note: 'The city' },
    { href: '/route/naples-to-amalfi-coast-taxi', label: 'Naples to the coast', note: 'From the city' },
    { href: '/route/naples-airport-to-capri-taxi', label: 'Naples Airport to Capri', note: 'Road leg to the ferry' },
    { href: '/attraction-transfer/pompeii-taxi-transfer', label: 'Pompeii transfers', note: 'A common stop en route' },
    { href: '/route/rome-to-positano-taxi', label: 'Rome to Positano', note: 'The long way down' },
    { href: '/route/rome-to-amalfi-taxi', label: 'Rome to Amalfi', note: 'From the capital' },
    { href: '/blog/best-airport-for-amalfi-coast', label: 'Which airport for the coast?', note: 'Naples or Rome' },
    { href: '/blog/best-way-naples-to-amalfi-coast-2026', label: 'Getting from Naples to the coast', note: 'All the options' },
    { href: '/blog/amalfi-coast-with-family-private-driver', label: 'The coast with children', note: 'Practical notes' },
    { href: '/blog/amalfi-coast-travel-guide', label: 'Amalfi Coast travel guide', note: 'Background reading' },
];

export default function AmalfiCoastPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Amalfi Coast Private Transfers and Taxi Service"
                description="Private road transfer service across the Amalfi Coast (Costiera Amalfitana) in the Province of Salerno, Campania. Covers arrivals from Naples International Airport, Naples cruise port, Salerno and Napoli Centrale, journeys between Positano, Praiano, Amalfi, Ravello and the coastal towns, hotel and villa transfers, and multi-stop private journeys. All drivers hold NCC licences. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
                url={CANONICAL}
                image={HERO_IMAGE}
            />

            {/* ── A. Hero ──────────────────────────────────────────────────── */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <Image src={HERO_IMAGE} alt={HERO_ALT} fill priority fetchPriority="high" className="object-cover object-center" sizes="100vw" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E] via-[#0F1C2E]/90 to-[#0F1C2E]/40" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-20 md:pt-36 md:pb-28">
                    <Breadcrumb
                        items={[
                            { name: 'Home', item: '/' },
                            { name: 'Cities', item: '/city' },
                            { name: 'Amalfi Coast', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Costiera Amalfitana · Campania
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.2rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers Across the Amalfi Coast
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Road transfers from Naples Airport, the cruise ports and Salerno to
                            Positano, Praiano, Amalfi, Ravello and the towns along the coast — and
                            between them once you are here.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            This coast rewards knowing a few things before you book: which towns
                            are actually on it, where a car can stop, and why nobody honest will
                            promise you a journey time in August.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#amalfi-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Ask About an Address
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. SIGNATURE: the coast as a line ───────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">The geography</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            One road, ten towns, west to east
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            The Amalfi Coast is a single strip of cliff on the southern side of
                            the Sorrentine Peninsula, in the Province of Salerno. UNESCO inscribed
                            it as the <em>Costiera Amalfitana</em> in 1997. Almost everything on
                            it is strung along one coastal road in roughly this order.
                        </p>
                    </div>

                    {/* The line */}
                    <div className="relative mb-4 overflow-x-auto pb-4">
                        <div className="min-w-[760px]">
                            <div className="flex items-start justify-between relative">
                                <div className="absolute left-0 right-0 top-[0.4rem] h-0.5 bg-gradient-to-r from-gold/20 via-gold to-gold/20" aria-hidden="true" />
                                {coastLine.map((t) => (
                                    <div key={t.name} className="relative flex-1 min-w-0 px-1">
                                        <span className="block w-3.5 h-3.5 rounded-full bg-gold border-2 border-white shadow mx-auto mb-4" aria-hidden="true" />
                                        <div className="text-center">
                                            {t.href ? (
                                                <Link href={t.href} className="text-navy font-bold text-[0.8rem] hover:text-gold transition block leading-tight">
                                                    {t.name}
                                                </Link>
                                            ) : (
                                                <span className="text-gray-500 font-semibold text-[0.8rem] block leading-tight">{t.name}</span>
                                            )}
                                            {t.note && <span className="text-gray-400 text-[0.65rem] block mt-1 leading-snug">{t.note}</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between mt-5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gray-400">
                                <span>← towards Sorrento &amp; Naples</span>
                                <span>towards Salerno →</span>
                            </div>
                        </div>
                    </div>

                    <p className="text-gray-400 text-xs leading-relaxed mb-14 max-w-3xl">
                        Shown in the order they sit along the coast. The thirteen-comune
                        composition of the Costiera is as commonly defined — UNESCO&apos;s own
                        property page could not be read when this was written, so no official list
                        is reproduced. Towns without a link do not yet have a page here; they can
                        still be requested.
                    </p>

                    {/* Off the line */}
                    <div className="grid md:grid-cols-3 gap-6">
                        {offTheLine.map((o) => (
                            <div key={o.name} className="border border-dashed border-gray-300 rounded-2xl p-7 bg-[#F8F9FB]">
                                <h3 className="text-navy font-bold text-lg mb-1">{o.name}</h3>
                                <p className="text-gold text-[0.68rem] font-bold uppercase tracking-[0.18em] mb-4">{o.where}</p>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4">{o.body}</p>
                                {o.href ? (
                                    <Link href={o.href} className="text-navy text-sm font-semibold hover:text-gold transition inline-flex items-center gap-1">
                                        {o.name} transfers
                                        <ChevronRight className="w-4 h-4" />
                                    </Link>
                                ) : (
                                    <span className="text-gray-400 text-xs">No dedicated page — requestable</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── C. Arrival points ───────────────────────────────────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Getting here</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four ways people arrive, and what each one needs from you
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            They are not interchangeable. A flight, a ship and a train each put you
                            in a different place with a different deadline.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {arrivals.map((a) => (
                            <div key={a.name} className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 md:p-8 flex flex-col">
                                <div className="flex items-start gap-4 mb-4">
                                    <span className="shrink-0 w-11 h-11 rounded-lg bg-gold grid place-items-center">
                                        <a.icon className="w-5 h-5 text-navy" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <h3 className="text-white font-bold text-lg leading-tight">{a.name}</h3>
                                        <p className="text-gold/70 text-[0.68rem] font-bold uppercase tracking-[0.18em] mt-1">{a.code}</p>
                                    </div>
                                </div>
                                <p className="text-white/60 text-sm leading-relaxed mb-5">{a.body}</p>
                                <div className="mt-auto flex flex-wrap gap-2">
                                    {a.links.map((l) => (
                                        <Link
                                            key={l.href}
                                            href={l.href}
                                            className="inline-flex items-center gap-1 text-white/85 text-[0.8rem] bg-white/[0.06] border border-white/10 rounded-full px-3.5 py-1.5 hover:bg-gold hover:text-navy hover:border-gold transition"
                                        >
                                            {l.label}
                                            <ChevronRight className="w-3 h-3" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── D. Access: the official Amalfi rules ────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[1fr_0.85fr] gap-12 items-center">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Where a car can stop</p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                The address matters more here than anywhere
                            </h2>
                            <div className="space-y-5 text-gray-600 leading-relaxed">
                                <p>
                                    Amalfi Coast accommodation is famous for its views, which is
                                    another way of saying it is built on a cliff. A great deal of
                                    it is reached by stepped lanes, private paths or streets closed
                                    to traffic, and some hotels sit several flights above or below
                                    the road with no vehicle access at all.
                                </p>
                                <p>
                                    Amalfi town itself adds formal rules on top. The Comune
                                    operates the historic centre as a limited traffic zone with a
                                    pedestrian area inside it, and its published rules allow access
                                    for taxis and NCC hire vehicles <strong className="text-navy">when
                                    the pedestrian area is the start or the end of the
                                    journey</strong>. Those rules carry seasonal time restrictions
                                    which the comune sets each year, so we check the current
                                    position rather than quoting last season&apos;s.
                                </p>
                                <p>
                                    Larger vehicles have a further step: coach parking and
                                    passenger loading in Amalfi run through the comune&apos;s own
                                    booking service, which requires booking and payment in advance.
                                    If your group needs a bigger vehicle, that is worth raising
                                    when you ask rather than on the day.
                                </p>
                                <p className="text-gray-500 text-sm">
                                    None of which is a reason to worry — it is a reason to send the
                                    full address. We will tell you the closest point a vehicle can
                                    reach before you book.
                                </p>
                            </div>
                        </div>

                        <div>
                            <div className="relative aspect-[3/2] rounded-2xl overflow-hidden">
                                <Image
                                    src={TOWN_IMAGE}
                                    alt={TOWN_ALT}
                                    fill
                                    loading="lazy"
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 42vw"
                                />
                            </div>
                            <p className="text-gray-400 text-xs leading-relaxed mt-4">
                                Amalfi, packed into its valley. The town is small, the streets
                                behind the waterfront are narrow, and the comune manages both
                                deliberately.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── E. Between the towns + multi-stop ───────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-2 gap-10">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <RouteIcon className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold">Travelling between the towns</h2>
                            </div>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Once you are on the coast, moving along it is its own decision —
                                the road is slow and the ferries only run in season. These journeys
                                have their own pages; anything else along the coast can be
                                requested.
                            </p>
                            <ul className="space-y-3">
                                {betweenTowns.map((b) => (
                                    <li key={b.href}>
                                        <Link href={b.href} className="flex items-center justify-between gap-3 bg-white rounded-xl px-5 py-4 border border-gray-100 hover:border-gold/50 transition group">
                                            <span className="text-navy font-semibold text-[0.95rem]">
                                                {b.from} <span className="text-gray-300 mx-1">→</span> {b.to}
                                            </span>
                                            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gold transition" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <Mountain className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold">Journeys with stops</h2>
                            </div>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                A transfer can call at more than one place. Naples to Pompeii and
                                on to Positano is the classic; Amalfi up to Ravello and across to
                                Positano is another. List the stops when you ask and the whole day
                                is quoted as one journey.
                            </p>
                            <div className="bg-navy rounded-2xl p-7 text-white">
                                <div className="flex items-center gap-3 mb-3">
                                    <AlertTriangle className="w-5 h-5 text-gold" aria-hidden="true" />
                                    <h3 className="font-bold">This is transport, not a tour</h3>
                                </div>
                                <p className="text-white/70 text-sm leading-relaxed mb-3">
                                    A private transfer with stops is a car and a driver taking you
                                    where you asked. There is no guide, no commentary and no
                                    tickets arranged — we do not sell guided excursions, and we
                                    would rather say so than let you find out at Pompeii.
                                </p>
                                <Link href="/attraction-transfer/pompeii-taxi-transfer" className="text-gold text-sm font-semibold hover:underline inline-flex items-center gap-1">
                                    Pompeii transfers
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── F. The road itself ──────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-5xl mx-auto px-5">
                    <div className="border border-gray-200 rounded-2xl p-8 md:p-10">
                        <div className="flex items-center gap-3 mb-5">
                            <Footprints className="w-6 h-6 text-gold" aria-hidden="true" />
                            <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold">
                                Why we will not tell you how long it takes
                            </h2>
                        </div>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                The coast road is cut into the cliff face. It is narrow, it bends
                                constantly, and in places two vehicles pass with care. A distance
                                that looks trivial on a map is not a trivial drive, and in July and
                                August it can take considerably longer than the same stretch in
                                November.
                            </p>
                            <p>
                                We looked for an authoritative figure for the road and could not
                                get one: the national road authority&apos;s site refused the
                                connection, and the secondary sources we could read disagree with
                                each other by a factor of two on its length alone. So this page
                                publishes no distances and no journey times, for any pair of towns.
                            </p>
                            <p className="text-gray-500 text-sm">
                                What you get instead is an estimate for your journey, on your date,
                                with your quotation — and a recommendation to leave a real margin
                                on any return leg that has a flight or a ship at the end of it.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── G. Quotation and Terms ──────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Your quotation</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no price list. Each journey is quoted on its own details — and
                            once you accept it, it is fixed. Vehicles are matched to the booking
                            from what is available; we publish no capacities or vehicle makes.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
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

                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
                        <div className="bg-navy rounded-2xl p-7 md:p-8 text-white">
                            <div className="flex items-center gap-3 mb-2">
                                <Clock className="w-6 h-6 text-gold" aria-hidden="true" />
                                <h3 className="font-bold text-xl">Complimentary waiting time</h3>
                            </div>
                            <p className="text-white/50 text-sm mb-6">
                                From our published Terms. Four allowances, not one.
                            </p>
                            <dl className="space-y-3 mb-6">
                                {waitingPolicy.map((w) => (
                                    <div
                                        key={w.k}
                                        className={`flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b ${w.emphasis ? 'border-gold/40' : 'border-white/10'}`}
                                    >
                                        <dt className={`text-sm font-semibold ${w.emphasis ? 'text-gold' : 'text-white/80'}`}>{w.k}</dt>
                                        <dd className={`text-sm ${w.emphasis ? 'text-gold' : 'text-white/60'}`}>{w.v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="text-white/50 text-xs leading-relaxed">
                                If you have not appeared or made contact within that period, the
                                driver may leave and the booking is treated as a no-show. Extra
                                waiting you ask for is set out in your quotation and agreed in
                                advance — never charged without your agreement.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-white rounded-xl p-7 border border-gray-100">
                                <div className="flex items-center gap-3 mb-4">
                                    <Wallet className="w-5 h-5 text-gold" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-sm">What an accepted quote includes</h3>
                                </div>
                                <ul className="space-y-2.5">
                                    {quoteIncludes.map((q) => (
                                        <li key={q} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                                            <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2" aria-hidden="true" />
                                            {q}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-white rounded-xl p-7 border border-gray-100">
                                <div className="flex items-center gap-3 mb-4">
                                    <CreditCard className="w-5 h-5 text-gold" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-sm">Paying and cancelling</h3>
                                </div>
                                <ul className="space-y-2.5 mb-4">
                                    {[
                                        'Cash to the driver on the day — the standard default',
                                        'Card by secure online payment link',
                                        'Bank transfer for pre-approved advance bookings',
                                        'Free cancellation more than 24 hours before pickup',
                                    ].map((p) => (
                                        <li key={p} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                                            <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2" aria-hidden="true" />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-gray-400 text-xs leading-relaxed">
                                    Inside 24 hours the schedule in our{' '}
                                    <Link href="/terms-and-conditions" className="text-gray-500 underline hover:text-gold">Terms</Link>{' '}
                                    applies. All drivers hold NCC licences.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── H. Booking ──────────────────────────────────────────────── */}
            <section id="amalfi-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Amalfi Coast Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing.
                        </p>

                        <div className="bg-gold/10 border border-gold/30 rounded-xl p-5 mb-9">
                            <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">
                                Send the property name and full address
                            </p>
                            <p className="text-white/80 text-sm leading-relaxed">
                                Not just the town. On this coast it is what decides where the
                                vehicle can actually stop, and whether the last part of your
                                arrival involves steps.
                            </p>
                        </div>

                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup — airport, port, station or an address.',
                                'Enter the destination, with the property name and full address.',
                                'Add the date and time.',
                                'Tell us how many passengers and how many cases.',
                                'List any stops you want on the way.',
                                'Add a flight number, or a ship’s all-aboard time.',
                                'Send the request and review the quotation before confirming.',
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
                        <BookingForm sourceName="Amalfi Coast Destination Page" />
                    </div>
                </div>
            </section>

            {/* ── I. FAQs ─────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Amalfi Coast Transfers — Frequently Asked Questions"
                badge="Amalfi Coast questions"
            />

            {/* ── Related ─────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The towns, the gateways, the individual journeys and the guides that cover
                        the coast in more depth than a transfer page should.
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
