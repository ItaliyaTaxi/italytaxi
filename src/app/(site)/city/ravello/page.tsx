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
    Plane, Ship, Landmark, Footprints, FileCheck, Clock, Users,
    Luggage, MapPin, CalendarClock, Car, Wallet, CreditCard, ChevronRight,
    MessageCircle, AlertTriangle, Waves,
} from 'lucide-react';

/**
 * /city/ravello — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared city/[slug] template. A static segment
 * takes the URL over without adding one, as /city/rome, /city/amalfi,
 * /city/amalfi-coast, /city/siena and /city/taormina already do. The slug,
 * canonical and robots policy are unchanged, and neither the template nor
 * cityData.ts is touched. Note there is no cityData.ravello entry at all, so
 * the template was rendering Ravello with none of its destination-specific
 * sections filled in.
 *
 * ## What the old page published
 *
 * Rendered through the shared template, it carried "99%" twice — the
 * template hardcodes a "99% Customer Satisfaction in {city}" badge at
 * city/[slug]/page.tsx line 149 — plus testimonials, "Mercedes" five times,
 * "English-speaking" four times, 24/7 twice and fixed pricing twice. None of
 * that is supportable and none of it survives here.
 *
 * IMPORTANT: that 99% badge is in the SHARED template, so it still renders
 * on the other fourteen template-driven city pages. Removing it there is a
 * shared-component change and needs separate approval.
 *
 * ## Research — Comune di Ravello, checked 2026-12-01
 *
 * OFFICIAL — comune.ravello.sa.it:
 *
 *   ZetaPass (/it/servizi/page/ravello-zetapass). This is the important one.
 *   It is an online authorisation covering "Bus turistici e NCC che debbono
 *   effettuare operazioni di carico e scarico di passeggeri nel territorio
 *   del Comune di Ravello" — tourist coaches and NCC vehicles that need to
 *   carry out passenger loading and unloading operations in the comune of
 *   Ravello. What it grants is "L'accesso per il carico/scarico passeggeri
 *   per Bus turistici e NCC nel territorio del Comune di Ravello."
 *
 *   So in Ravello an NCC vehicle does not simply turn up: the comune
 *   operates an authorisation system for exactly the thing a transfer does,
 *   which is set a passenger down and pick one up. The page notes some
 *   authorisations carry a fee. This page therefore does NOT claim automatic
 *   access; it explains that the arrangement is checked and confirmed for the
 *   specific address before the booking stands.
 *
 *   ZTL (/it/servizi/page/circolazione-stradale-dei-veicoli-a-trazione-
 *   elettrica-...-ztl). Two zones are named, and both involve Piazza Duomo:
 *   "ZTL Via Giovanni Boccaccio (con inizio dal tratto sottostante il tunnel
 *   che conduce a Piazza Duomo) Piazza Duomo" and "ZTL Via della Marra (da
 *   Piazza Duomo fino all'incrocio con la rampa Bonaventura Gambardella)".
 *
 *   CAREFUL: the scope of that page is "la circolazione dei veicoli a
 *   trazione elettrica e/o a spinta" and "Veicoli elettrici (diversi dagli
 *   autoveicoli) per il trasporto di persone" — electric and pushed vehicles,
 *   and electric vehicles other than cars. It governs the little electric
 *   carts that move goods and luggage around the centre, NOT ordinary cars,
 *   taxis or NCC. This page says the zones exist and names them; it does NOT
 *   present them as a car ZTL, and it does NOT state hours, because the page
 *   gives none. Two linked PDFs (Ordinanza N. 7 of 14/03/2025 and the
 *   electric-vehicle regolamento) were not read and nothing is attributed to
 *   them.
 *
 *   Comune address: "Via San Giovanni del Toro, 1 - 84010 Ravello (SA)",
 *   which places it in the province of Salerno, Campania.
 *
 *   A 2023 comune news item set a taxi tariff of 55 euro for Ravello to
 *   Amalfi for one to four people. It is a third-party municipal tariff, it
 *   is three years old, and it is not ours — so it is NOT published.
 *
 * SECONDARY, ATTRIBUTED — Fondazione Ravello (fondazioneravello.com), which
 * runs the festival at Villa Rufolo, /la-fondazione/come-arrivare-a-ravello/:
 *   - the climb from Amalfi is given as "7 km"
 *   - "Parcheggio consigliato Piazza Duomo (lato ovest)"
 *   - for longer stays and hotel guests, "Si consiglia il parcheggio
 *     dell'Auditorium Oscar Niemeyer"
 *   - Villa Rufolo's address is given as "Villa Rufolo Piazza Duomo - 84010
 *     Ravello (SA)"
 *   This is a cultural foundation's visitor advice, not a road authority, and
 *   the page labels it as such.
 *
 * Villa Cimbrone, from the hotel's own site: "Via S. Chiara, 26 - 84010
 * Ravello (Sa) Italy". Nothing about vehicle access is stated there.
 *
 * NOT VERIFIED, THEREFORE NOT PUBLISHED:
 *   - Ravello's altitude. No source read states one.
 *   - Any road journey time, from anywhere.
 *   - Any pedestrian-area designation. The comune pages read do not mention
 *     one, so none is claimed.
 *   - Any claim that taxis or NCC are exempt from, or admitted to, the named
 *     ZTL zones. The ZTL page does not address them.
 *   - Villa Rufolo's own website is a hosting placeholder ("Web Server's
 *     Default Page"), so nothing is attributed to it.
 *   - Walking distances between Piazza Duomo and either villa.
 *
 * ## Claims not made anywhere on this page
 *
 * No 99% satisfaction, no testimonials, no ratings, no Mercedes or any
 * vehicle brand, no vehicle capacities, no English-speaking drivers, no
 * 24/7, no free waiting beyond what the Terms state, no luggage assistance,
 * no fixed prices, no fares of any kind, no guided tours, no guaranteed
 * journey times and no guaranteed hotel-door access. NCC licensing is stated
 * because the owner has confirmed it — and immediately qualified, because in
 * Ravello it demonstrably does not mean automatic access.
 */

const CANONICAL = '/city/ravello';

/**
 * Hero image.
 *
 * No Ravello photograph existed in the project. This one is from Pexels,
 * whose licence states the photos are "free to use", that "Attribution is
 * not required" and that "You can modify". Resized and re-encoded locally to
 * 164 KB at 1600px, because nothing on Cloudflare Workers optimises images
 * at request time.
 *
 * It was chosen over prettier coastal shots for a specific reason: it shows
 * Ravello as a settlement on a steep ridge with wooded valleys dropping away
 * and no sea in the frame. That is the honest picture of the place and the
 * argument of this page — Ravello is above the coast, not on it. Its Pexels
 * alt text names Ravello explicitly, which several better-looking candidates
 * did not; those were rejected because Ravello, Positano and Amalfi are
 * constantly mislabelled in stock libraries.
 */
const HERO_IMAGE = '/images/ravello-hilltop.webp';
const HERO_ALT =
    'Ravello seen across a valley, its pale houses and bell towers standing along a high wooded ridge above the Amalfi Coast, with steep mountainsides falling away on either side';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20transfer%20to%20Ravello.';

export const metadata: Metadata = {
    // 62 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    title: { absolute: 'Ravello Private Transfers & Taxi Service | Italy Taxi Service' },
    description:
        'Private transfers to Ravello from Naples Airport, the cruise ports, Amalfi and Positano — with honest guidance on where a vehicle can actually stop.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Ravello Private Transfers & Taxi Service | Italy Taxi Service',
        description:
            'Private transfers to and from Ravello, the hilltop town above Amalfi — airport, cruise port and coastal journeys, with the town’s access rules explained.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE: the climb, read bottom to top. Ravello's whole character is
      that it is above everything else, and the layout says so. ─────────── */

const climb = [
    {
        level: 'At the top',
        name: 'Ravello',
        body: 'The town itself — Piazza Duomo, the two villas, the hotels along Via San Giovanni del Toro. Everything here is reached on foot once the car has stopped.',
        gold: true,
    },
    {
        level: 'The climb',
        name: 'The road up from the coast',
        body: 'A separate road leaves the coast road and climbs in a series of bends. Fondazione Ravello, which runs the festival at Villa Rufolo, puts the climb from Amalfi at seven kilometres. We publish no time for it — see below.',
    },
    {
        level: 'Coast level',
        name: 'Amalfi and Atrani',
        body: 'Where the coastal road passes. If you are coming along the coast from Positano or Salerno, this is where your journey turns inland and upward.',
    },
    {
        level: 'Sea level',
        name: 'The Tyrrhenian',
        body: 'Ferries and the water. Ravello has no harbour of its own and no sea access — it looks down on all of it from some way up.',
        muted: true,
    },
];

/* ── Arrival points. Links confirmed against the build manifest. ──────── */

const arrivals = [
    {
        icon: Plane,
        name: 'Naples Airport',
        body: 'The usual way in, and a long road journey that finishes with the climb. Send the flight number and the property name with your request.',
        links: [
            { label: 'Naples Airport to Ravello', href: '/route/naples-airport-to-ravello-taxi' },
            { label: 'Naples Airport transfers', href: '/airport/naples' },
        ],
    },
    {
        icon: Ship,
        name: 'Naples cruise port',
        body: 'Ships dock in the city. Send the ship name and the all-aboard time, and the day is planned backwards from the deadline rather than forwards from breakfast.',
        links: [
            { label: 'Cruise port to Amalfi', href: '/route/naples-cruise-port-to-amalfi-taxi' },
            { label: 'Cruise port guide', href: '/blog/naples-cruise-port-to-amalfi-sorrento' },
        ],
    },
    {
        icon: Waves,
        name: 'Along the coast',
        body: 'From Positano, Amalfi, Praiano or Sorrento. These are short distances on a map and slow ones on the road, and they all end with the same climb.',
        links: [
            { label: 'Positano to Ravello', href: '/route/positano-to-ravello-taxi' },
            { label: 'Amalfi', href: '/city/amalfi' },
            { label: 'Positano', href: '/city/positano' },
            { label: 'Sorrento', href: '/city/sorrento' },
        ],
    },
    {
        icon: Landmark,
        name: 'Naples city, Salerno and further',
        body: 'Rail arrivals put you in the middle of a city rather than at an airport, which is a different pickup. Salerno is the closer of the two to Ravello.',
        links: [
            { label: 'Naples transfers', href: '/city/naples' },
            { label: 'Naples to the coast', href: '/route/naples-to-amalfi-coast-taxi' },
        ],
    },
];

/* ── Landmarks, with vehicle access treated honestly. ─────────────────── */

const landmarks = [
    {
        name: 'Piazza Duomo',
        addr: 'The centre of the town',
        body: 'Where the cathedral stands and where most of Ravello converges. The comune names it within two of its limited-traffic zones, and the Fondazione recommends the car park on its western side as the main one for the historic centre.',
    },
    {
        name: 'Villa Rufolo',
        addr: 'Piazza Duomo, 84010 Ravello',
        body: 'Its address is the square itself, so it is reached from the centre on foot. The gardens host the Ravello Festival. Its own website was offline when this page was written, so nothing here is taken from it.',
    },
    {
        name: 'Villa Cimbrone',
        addr: 'Via S. Chiara 26, 84010 Ravello',
        body: 'A different address on the far side of the town from the square, and the walk to it is part of the visit. Neither the villa nor the comune publishes anything about vehicle access to it, so we claim nothing — ask and we will tell you what is possible on the day.',
    },
    {
        name: 'Auditorium Oscar Niemeyer',
        addr: 'Ravello',
        body: 'The modern concert hall. The Fondazione suggests its car park for longer stays and for hotel guests, which makes it a practical reference point when agreeing where a vehicle can wait.',
    },
];

/* ── Terms-backed. ──────────────────────────────────────────────────────── */

const waitingPolicy = [
    { k: 'Hotel or address pickups', v: '15 minutes from the scheduled time', emphasis: true },
    { k: 'International flights', v: '60 minutes from actual landing time' },
    { k: 'Domestic flights', v: '30 minutes from actual landing time' },
    { k: 'Train station pickups', v: '60 minutes from your train’s arrival' },
];

const quoteIncludes = [
    'Motorway tolls and road charges',
    'Fuel and parking',
    'Waiting time within the complimentary period',
    'No charge added at the end without prior agreement',
];

const quoteFactors = [
    { icon: MapPin, label: 'The exact address', body: 'Property name, street and number. In Ravello this decides everything about the arrival.' },
    { icon: CalendarClock, label: 'Date and time', body: 'Summer on this coast is a different proposition from winter.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything oversized — it matters where the last stretch is on foot.' },
    { icon: Car, label: 'Stops along the way', body: 'Amalfi, Pompeii or a second town changes the journey.' },
    { icon: Clock, label: 'Any fixed deadline', body: 'A flight or a ship’s all-aboard time, which the plan is built backwards from.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ─────── */

const faqs = [
    {
        q: 'Can a private car reach my hotel or villa in Ravello?',
        a: 'Sometimes to the door, often to a point nearby, and it depends entirely on the address. Ravello is built along a ridge with narrow lanes and stepped paths, and a number of properties are reached on foot from the nearest place a vehicle can stop. Send the property name and full address with your request and we will tell you what is realistic before you book, including how far the walk is if there is one.',
    },
    {
        q: 'Does an NCC licence let the driver go anywhere in Ravello?',
        a: 'No, and it would be misleading to suggest otherwise. All our drivers hold NCC licences — the Italian private-hire category — but Ravello’s comune operates its own authorisation system, ZetaPass, covering tourist coaches and NCC vehicles that need to load or unload passengers within the comune. In other words, the town specifically regulates the thing a transfer does. The arrangement for your address is checked and confirmed as part of the booking rather than assumed.',
    },
    {
        q: 'Are there restricted traffic zones in Ravello?',
        a: 'The comune names limited-traffic zones that take in Piazza Duomo and part of Via della Marra. Read carefully, though, the published rules for those zones govern electric and pushed vehicles — the small carts that move goods and luggage around the centre — rather than ordinary cars. The comune’s page gives no hours for them. We have not reproduced the detailed ordinances here, and would rather check the current position for your address than paraphrase a PDF.',
    },
    {
        q: 'Can I book a transfer from Naples Airport to Ravello?',
        a: 'Yes, it is one of the most common requests for this town. It is a long road journey that finishes with the climb up from the coast, so send the flight number, the arrival date and the full address of where you are staying. There is a dedicated page for the route with more detail.',
        link: { text: 'Naples Airport to Ravello', href: '/route/naples-airport-to-ravello-taxi' },
    },
    {
        q: 'Can I arrange a transfer from Amalfi or Positano to Ravello?',
        a: 'Yes. Ravello sits above Amalfi, reached by a road that leaves the coast and climbs — Fondazione Ravello, which runs the festival at Villa Rufolo, puts that climb at seven kilometres from Amalfi. From Positano you travel along the coast road first and then up. Both are regular journeys and the Positano one has its own page.',
        link: { text: 'Positano to Ravello', href: '/route/positano-to-ravello-taxi' },
    },
    {
        q: 'How do I reach Villa Rufolo and Villa Cimbrone?',
        a: 'Villa Rufolo’s address is Piazza Duomo itself, so it is reached from the centre of town on foot. Villa Cimbrone is at Via S. Chiara, on the other side of Ravello, and the walk there is part of the visit. Neither publishes anything about vehicle access, so we make no promises about driving to either — we take you to the agreed stopping point and the rest is on foot.',
    },
    {
        q: 'Can I book a transfer from a cruise ship to Ravello?',
        a: 'Yes, from Naples and from Salerno. Send the ship name, the docking time and the all-aboard time. One honest caveat: no transfer company can guarantee that a shore excursion returns you to the ship by a particular moment. The coast road does what it does and a cruise line will not hold a sailing. We plan with margin and will tell you if what you are asking for is not realistic.',
    },
    {
        q: 'Can I request a journey with several stops?',
        a: 'Yes. Amalfi on the way up, or Ravello and then on to Positano, are both ordinary requests. List every place you want to call at and roughly how long at each, and the whole thing is quoted as one journey. One thing to be clear about: this is private transport, not a guided tour. There is no guide and no commentary, and we do not arrange tickets.',
    },
    {
        q: 'How long should I allow for a journey to or from Ravello?',
        a: 'More than you think, and no figure appears on this page. The coast road is narrow and winding before you even begin the climb, and in summer the same stretch can take far longer than it does in November. Published estimates for this coast vary widely even between reputable sources. A realistic figure for your journey on your date comes with your quotation — and on any return leg with a flight or a ship at the end, leave a real margin.',
    },
    {
        q: 'What should I send when I ask for a quote?',
        a: 'The pickup location and the Ravello address in full, including the property name; the date and time; how many passengers and how many cases; any stop you want along the way; and a flight number or an all-aboard time if there is a deadline involved. Each journey is quoted on its own details, and once you accept that quotation it is fixed and all-inclusive under our Terms.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
];

const relatedLinks = [
    { href: '/city/amalfi-coast', label: 'Amalfi Coast transfers', note: 'The whole region' },
    { href: '/city/amalfi', label: 'Amalfi', note: 'Directly below Ravello' },
    { href: '/city/positano', label: 'Positano', note: 'West along the coast' },
    { href: '/city/sorrento', label: 'Sorrento', note: 'Across the peninsula' },
    { href: '/route/naples-airport-to-ravello-taxi', label: 'Naples Airport to Ravello', note: 'The main arrival route' },
    { href: '/route/positano-to-ravello-taxi', label: 'Positano to Ravello', note: 'Along the coast, then up' },
    { href: '/route/naples-airport-to-belmond-caruso-ravello-taxi', label: 'Airport to Belmond Caruso', note: 'A Ravello hotel transfer' },
    { href: '/route/naples-airport-to-amalfi-taxi', label: 'Naples Airport to Amalfi', note: 'The town below' },
    { href: '/airport/naples', label: 'Naples Airport', note: 'The main gateway' },
    { href: '/city/naples', label: 'Naples transfers', note: 'The city' },
    { href: '/route/naples-cruise-port-to-amalfi-taxi', label: 'Naples cruise port to Amalfi', note: 'For ship arrivals' },
    { href: '/attraction-transfer/pompeii-taxi-transfer', label: 'Pompeii transfers', note: 'A common stop en route' },
    { href: '/blog/salerno-cruise-port-to-amalfi-coast', label: 'Salerno cruise port guide', note: 'The eastern approach' },
    { href: '/blog/amalfi-coast-travel-guide', label: 'Amalfi Coast travel guide', note: 'Background reading' },
];

export default function RavelloPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Ravello Private Transfers and Taxi Service"
                description="Private transfer and taxi service to and from Ravello, the hilltop town above Amalfi in the Province of Salerno, Campania. Covers arrivals from Naples International Airport, Naples and Salerno cruise ports, and journeys along the Amalfi Coast from Amalfi, Positano, Praiano and Sorrento, together with hotel, villa and event transfers within Ravello. All drivers hold NCC licences; passenger loading and unloading in the comune of Ravello is subject to the municipality's own authorisation arrangements. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
                url={CANONICAL}
                image={HERO_IMAGE}
            />

            {/* ── A. Hero ──────────────────────────────────────────────────── */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <Image src={HERO_IMAGE} alt={HERO_ALT} fill priority fetchPriority="high" className="object-cover object-center" sizes="100vw" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E] via-[#0F1C2E]/92 to-[#0F1C2E]/45" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-20 md:pt-36 md:pb-28">
                    <Breadcrumb
                        items={[
                            { name: 'Home', item: '/' },
                            { name: 'Cities', item: '/city' },
                            { name: 'Ravello', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Ravello · Province of Salerno
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.2rem] font-semibold leading-[1.12] mb-6">
                            Private Taxi and Transfers in Ravello
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Transfers to Ravello from Naples Airport, the cruise ports, Amalfi and
                            along the coast — and the part most pages skip: where a vehicle can
                            actually stop once you get here.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Ravello is not a coastal town. It sits high on a ridge above Amalfi,
                            reached by a road that leaves the coast and climbs, and the arrival is
                            the part worth planning.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#ravello-quote"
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
                                Ask About a Ravello Address
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. The direct answer ─────────────────────────────────────── */}
            <section className="bg-gold/10 border-b border-gold/25 py-10">
                <div className="max-w-4xl mx-auto px-5">
                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-3">
                        The question that decides your arrival
                    </p>
                    <h2 className="text-navy font-montserrat text-xl md:text-2xl font-semibold leading-snug mb-4">
                        Can a car take me to my door in Ravello?
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Sometimes, and it depends on the address rather than on who you book with.
                        Ravello runs along a ridge of narrow lanes and stepped paths, and a number
                        of hotels and villas are reached on foot from the nearest point a vehicle
                        can stop. The town also operates its own authorisation system for coaches
                        and private-hire vehicles loading or unloading passengers. Send the exact
                        address and we will tell you what the arrival actually looks like before
                        you book it.
                    </p>
                </div>
            </section>

            {/* ── C. SIGNATURE: the climb, read top to bottom ──────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">The geography</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Everything about Ravello follows from one fact: it is up
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            The Amalfi Coast is a line of towns along one road at the water. Ravello
                            is not on that line. It stands above it, and every journey here ends
                            with a climb.
                        </p>
                    </div>

                    <div className="relative">
                        {/* vertical rule */}
                        <span className="absolute left-[1.15rem] md:left-1/2 md:-translate-x-1/2 top-3 bottom-3 w-0.5 bg-gradient-to-b from-gold via-gold/50 to-gray-200" aria-hidden="true" />

                        <ol className="space-y-5">
                            {climb.map((c) => (
                                <li key={c.name} className="relative pl-12 md:pl-0">
                                    <span
                                        className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 top-6 w-6 h-6 rounded-full border-4 border-white shadow ${
                                            c.gold ? 'bg-gold' : c.muted ? 'bg-gray-300' : 'bg-navy'
                                        }`}
                                        aria-hidden="true"
                                    />
                                    <div className={`md:w-[46%] ${c.gold || c.muted ? 'md:ml-auto' : ''}`}>
                                        <div
                                            className={`rounded-2xl p-6 md:p-7 border ${
                                                c.gold
                                                    ? 'bg-gold/[0.07] border-gold/35'
                                                    : c.muted
                                                        ? 'bg-[#F8F9FB] border-gray-200'
                                                        : 'bg-white border-gray-200'
                                            }`}
                                        >
                                            <p className={`text-[0.65rem] font-bold uppercase tracking-[0.22em] mb-2 ${c.muted ? 'text-gray-400' : 'text-gold'}`}>
                                                {c.level}
                                            </p>
                                            <h3 className={`font-bold text-lg mb-2 ${c.muted ? 'text-gray-500' : 'text-navy'}`}>{c.name}</h3>
                                            <p className="text-gray-600 text-sm leading-relaxed">{c.body}</p>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <p className="text-gray-400 text-xs leading-relaxed mt-10 max-w-3xl">
                        Ravello is a comune in the Province of Salerno, Campania. No altitude figure
                        appears here because none of the official sources we could read states one,
                        and no journey time appears for any leg of the climb.
                    </p>
                </div>
            </section>

            {/* ── D. Access and ZetaPass — the differentiator ──────────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-12">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Access, accurately</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Ravello regulates exactly the thing a transfer does
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            Most transfer pages tell you an NCC licence opens every door. In this
                            town that is demonstrably not how it works, and the comune publishes
                            the rules itself.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-6 mb-8">
                        <div className="bg-white/[0.05] border border-gold/30 rounded-2xl p-7 md:p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <FileCheck className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-white font-bold">ZetaPass: an authorisation to set you down</h3>
                            </div>
                            <p className="text-white/70 text-sm leading-relaxed mb-4">
                                The Comune di Ravello runs an online system covering tourist coaches
                                and NCC vehicles that need to carry out passenger loading and
                                unloading operations within the comune. What it grants is access
                                for that loading and unloading — the beginning and end of a
                                transfer.
                            </p>
                            <p className="text-white/45 text-xs leading-relaxed">
                                So in Ravello the question is not only whether a road is open, but
                                whether the arrangement at your address is authorised. Some
                                authorisations carry a fee. Source: Comune di Ravello, checked
                                1 December 2026.
                            </p>
                        </div>

                        <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-7 md:p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <AlertTriangle className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-white font-bold">The limited-traffic zones, read properly</h3>
                            </div>
                            <p className="text-white/70 text-sm leading-relaxed mb-4">
                                The comune names limited-traffic zones taking in Piazza Duomo and
                                part of Via della Marra. But the published rules for those zones
                                govern electric and pushed vehicles — the small carts that move
                                goods and luggage around the centre — rather than ordinary cars,
                                and the page states no hours.
                            </p>
                            <p className="text-white/45 text-xs leading-relaxed">
                                We mention them because they exist and because other sites
                                misdescribe them as a car ZTL. The detailed ordinances are
                                published as PDFs we have not reproduced; the position for your
                                address is checked when we quote.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 max-w-3xl">
                        <p className="text-white/60 text-sm leading-relaxed">
                            <strong className="text-white">What this means in practice.</strong>{' '}
                            All our drivers hold NCC licences, which is the Italian private-hire
                            category and a real credential. It is not a universal pass, here or
                            anywhere. We check the arrangement for your specific address and tell
                            you where the vehicle can stop before the booking stands, rather than
                            promising a door we have not seen.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── E. Arrival points ───────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Reaching Ravello</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Four ways people arrive
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {arrivals.map((a) => (
                            <div key={a.name} className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="shrink-0 w-11 h-11 rounded-lg bg-navy grid place-items-center">
                                        <a.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                    </span>
                                    <h3 className="text-navy font-bold text-lg">{a.name}</h3>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed mb-5">{a.body}</p>
                                <div className="mt-auto flex flex-wrap gap-2">
                                    {a.links.map((l) => (
                                        <Link
                                            key={l.href}
                                            href={l.href}
                                            className="inline-flex items-center gap-1 text-navy text-[0.8rem] font-semibold border border-gray-200 rounded-full px-3.5 py-1.5 hover:border-gold hover:text-gold transition"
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

            {/* ── F. Landmarks and the walking ────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Once you are here</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Where the car stops and the walking starts
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Ravello is small and almost entirely walkable, which is the charm and
                            also the practical constraint. These are the places people ask about.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {landmarks.map((l) => (
                            <div key={l.name} className="border-l-2 border-gold pl-6 py-1">
                                <h3 className="text-navy font-bold text-lg mb-1">{l.name}</h3>
                                <p className="text-gray-400 text-xs font-semibold uppercase tracking-[0.15em] mb-3">{l.addr}</p>
                                <p className="text-gray-600 text-sm leading-relaxed">{l.body}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 bg-[#F8F9FB] border border-gray-200 rounded-xl p-6 max-w-3xl">
                        <div className="flex items-center gap-3 mb-2">
                            <Footprints className="w-5 h-5 text-gold" aria-hidden="true" />
                            <h3 className="text-navy font-bold text-sm">No walking distances here either</h3>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            We found no official figure for the walk between Piazza Duomo and
                            either villa, and Villa Rufolo&apos;s own website was offline when this
                            page was written. Rather than estimate, we will tell you what the walk
                            involves for your particular arrival when you ask.
                        </p>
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
            <section id="ravello-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Ravello Transfer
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
                                Not just &ldquo;Ravello&rdquo;. It is what lets us check the access
                                arrangement for your address and tell you where the vehicle can
                                stop — and how far the walk is, if there is one — before you book.
                            </p>
                        </div>

                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup — airport, port, station or an address.',
                                'Enter the Ravello destination, with the property name.',
                                'Add the date and time.',
                                'Tell us how many passengers and how many cases.',
                                'Mention any accessibility requirement or extra stop.',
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
                        <BookingForm sourceName="Ravello City Page" />
                    </div>
                </div>
            </section>

            {/* ── I. FAQs ─────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Ravello Transfers — Frequently Asked Questions"
                badge="Ravello transfer questions"
            />

            {/* ── Related ─────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The coast below, the towns either side, and the journeys most often booked
                        to and from Ravello.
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
