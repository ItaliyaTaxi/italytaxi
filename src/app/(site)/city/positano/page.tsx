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
    Plane, Ship, Waves, Footprints, Ruler, Ticket, Clock, Users, Luggage,
    MapPin, CalendarClock, Car, Wallet, CreditCard, ChevronRight,
    MessageCircle, AlertTriangle, Landmark,
} from 'lucide-react';

/**
 * /city/positano — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared city/[slug] template reading
 * cityData.positano. A static segment takes the URL over without adding one,
 * as /city/rome, /city/ravello, /city/amalfi, /city/amalfi-coast,
 * /city/siena and /city/taormina already do. Slug, canonical and robots are
 * unchanged, and neither the template nor cityData.ts is edited — once this
 * override owns the URL, the cityData.positano entry stops rendering.
 *
 * ## What the old page published, and why it had to go
 *
 * From the shared template: the hardcoded "99% Customer Satisfaction in
 * {city}" badge at city/[slug]/page.tsx line 149, testimonials, Mercedes,
 * English-speaking drivers, 24/7 and fixed pricing.
 *
 * From cityData.positano, a dense set of invented specifics:
 *   "from Naples, the transfer takes 90 minutes; from Salerno 60 minutes"
 *   "allow 2 hours total journey time"
 *   "18km eastward — 30–45 min on the SS163"
 *   "Praiano — 10-minute coastal drive"
 *   "Our drivers know every property by name"   unverifiable, and the kind
 *                                               of claim that sets an
 *                                               expectation nobody can meet
 *   "vehicle drop at the upper road", "drop at the top of Via Pasitea",
 *   "drop at Bomerano village"                  invented drop points
 *
 * None of it is republished. The 99% badge remains in the SHARED template
 * and still renders on the other thirteen template-driven city pages; that
 * is a separate change needing approval.
 *
 * ## Research — Comune di Positano, checked 2026-12-01
 *
 * Provenance matters here. comune.positano.sa.it returns HTTP 400 on the www
 * host but works without www. The widely cited aziendaturismopositano.it is
 * NOT an official body — it carries booking.com and GetYourGuide affiliate
 * links — so nothing is taken from it, including its one-way directions,
 * fine amounts and its claim about taxi/NCC payment from 2024.
 *
 * OFFICIAL — ztlpositano.it, which its own privacy notice states is owned by
 * and operated for "il Comune di Positano", header "Comune di Positano -
 * Servizio ZTL", footer "Polizia Municipale Positano":
 *
 *   - Zone, from a notice dated 01-04-2019 citing "D.G.M. n. 40 del
 *     07/03/2018 e s.m.i.": the ZTL covers "l'asse viario Viale Pasitea -
 *     Piazza dei Mulini - Via C. Colombo".
 *   - Vehicle width, same notice: "gli autobus superiori a mt. 2,200 di
 *     larghezza, non potranno più accedere nella ZTL di Positano" — buses
 *     over 2.20 m wide may not enter that axis.
 *   - Paid access, notice dated 03-06-2021: "dal 01/06/2021, per accedere in
 *     Z.T.L., è necessario corrispondere le tariffe previste".
 *   - CURRENT, notice dated 30-11-2026: "SOSPENSIONE DEL PAGAMENTO PER
 *     L'ACCESSO ALLA ZTL DAL 01.12.2026 AL 28.02.2027 PER LA CATEGORIA
 *     AUTOVETTURE SUPERIORI A 5 POSTI", and "RESTA INVARIATO IL PAGAMENTO
 *     PER LA CATEGORIA AUTOBUS". That suspension begins the day this page
 *     was written, and it covers exactly the vehicle a family transfer uses.
 *   - Comune address: Via G. Marconi n. 111 - 84017 Positano (SA).
 *
 * NOT STATED BY ANY OFFICIAL SOURCE READ, therefore published as gaps:
 *   - The ZTL's boundary beyond that named axis.
 *   - Its operating hours, days or seasons.
 *   - The full list of payment categories beyond cars over five seats and
 *     buses.
 *   - ANY treatment of taxis or NCC vehicles. Neither word appears on the
 *     Comune's ZTL pages. So this page does NOT claim an NCC exemption, does
 *     not claim NCC vehicles pay, and does not repeat the tourism site's
 *     assertion either way.
 *   - Passenger drop-off or loading arrangements.
 *   - The direction of the one-way system. The Comune names the axis but
 *     never states a direction, so none is published.
 *   - Any road journey time or distance, to or from anywhere.
 *
 * Two Comune resolutions that probably hold the detail — D.G.C. n. 37 of
 * 21.03.2024 and the 2018 bus delibera — are published as PDFs and were not
 * read. Nothing is attributed to them beyond the reference numbers quoted in
 * the notices above.
 *
 * ## Claims not made
 *
 * No 99% satisfaction, testimonials, ratings, vehicle brands, capacities,
 * English-speaking drivers, 24/7, luggage assistance, fixed prices, fares,
 * guided tours, guaranteed journey times or guaranteed door access. NCC
 * licensing is stated because the owner has confirmed it, and immediately
 * qualified, because Positano's own rules say nothing about NCC at all.
 */

const CANONICAL = '/city/positano';

/**
 * Hero image.
 *
 * No Positano photograph existed in the project under that name — though
 * /images/almafi.webp, used in forty-odd places to illustrate Amalfi,
 * actually shows Positano. Rather than entrench a misleadingly named file,
 * this page gets its own correctly named asset.
 *
 * From Pexels, whose licence states the photos are "free to use", that
 * "Attribution is not required" and that "You can modify". Re-encoded
 * locally to 182 KB at 1600px as the LCP element. Its alt text names
 * Positano explicitly, which matters because Positano, Amalfi and Ravello
 * are constantly mislabelled in stock libraries.
 */
const HERO_IMAGE = '/images/positano-cliffside.webp';
const HERO_ALT =
    'Positano seen from above the town, its pastel houses stacked in tiers down a steep cliff to the sea, with the headland rising behind';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20transfer%20to%20Positano.';

export const metadata: Metadata = {
    // 64 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    title: { absolute: 'Positano Private Transfers & Taxi Service | Italy Taxi Service' },
    description:
        'Private transfers to Positano from Naples Airport, the cruise ports and along the Amalfi Coast, with the town’s own access rules set out honestly.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Positano Private Transfers & Taxi Service | Italy Taxi Service',
        description:
            'Private transfers to and from Positano on the Amalfi Coast — airport, cruise port and coastal journeys, with the Comune’s limited traffic zone explained.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE: the one road through town, named as the Comune names it.
      Three segments, in the order the official notice lists them. ──────── */

const axis = [
    { name: 'Viale Pasitea', note: 'The upper road, winding down through the town' },
    { name: 'Piazza dei Mulini', note: 'Where the road meets the centre' },
    { name: 'Via C. Colombo', note: 'Continuing on towards the coast road' },
];

const ztlFacts = [
    {
        icon: Ruler,
        k: 'A width limit, not just a permit',
        v: '2.20 m',
        body: 'The Comune’s notice states that buses wider than 2.20 metres may not enter that axis. It is one of the few hard numbers published about access here, and it matters if your group is large.',
    },
    {
        icon: Ticket,
        k: 'Access is paid',
        v: 'Since 2021',
        body: 'The Comune ended the earlier exemption, and from 1 June 2021 entering the ZTL requires paying the tariffs it sets. It runs its own portal for this through the Polizia Municipale.',
    },
    {
        icon: CalendarClock,
        k: 'Currently suspended, for one category',
        v: '1 Dec – 28 Feb',
        body: 'A notice dated 30 November 2026 suspends the ZTL access payment from 1 December 2026 to 28 February 2027 for cars with more than five seats. Payment for the bus category is unchanged.',
        live: true,
    },
];

const gaps = [
    'The ZTL’s boundary beyond that named axis',
    'Its operating hours, days or seasons',
    'The full list of payment categories',
    'Any treatment of taxis or NCC vehicles — neither word appears',
    'Passenger drop-off or loading arrangements',
    'The direction of the one-way system',
];

/* ── Arrival points. Every href confirmed against the build manifest. ─── */

const arrivals = [
    {
        icon: Plane,
        name: 'Naples Airport',
        body: 'The usual way in, and a long road journey that finishes on the coast road above the town. Send the flight number and the property name.',
        links: [
            { label: 'Naples Airport to Positano', href: '/route/naples-airport-to-positano-taxi' },
            { label: 'Naples Airport transfers', href: '/airport/naples' },
        ],
    },
    {
        icon: Ship,
        name: 'Cruise ports and Naples city',
        body: 'Ships dock in Naples itself; rail arrivals land you at Napoli Centrale. Both are different pickups from the airport, with different deadlines.',
        links: [
            { label: 'Naples to Positano', href: '/route/naples-to-positano-taxi' },
            { label: 'Napoli Centrale to Positano', href: '/route/napoli-centrale-to-positano-taxi' },
        ],
    },
    {
        icon: Waves,
        name: 'Along the coast',
        body: 'From Sorrento over the peninsula, or east from Amalfi and Ravello. Short on a map, slow on the road, and busy in summer.',
        links: [
            { label: 'Sorrento to Positano', href: '/route/sorrento-to-positano-taxi' },
            { label: 'Positano to Ravello', href: '/route/positano-to-ravello-taxi' },
            { label: 'Praiano', href: '/route/naples-airport-to-praiano-taxi' },
        ],
    },
    {
        icon: Landmark,
        name: 'From Rome',
        body: 'A long day on the motorway and then the coast road. Requested often enough to have its own pages, from the city and from Ciampino.',
        links: [
            { label: 'Rome to Positano', href: '/route/rome-to-positano-taxi' },
            { label: 'Ciampino to Positano', href: '/route/ciampino-to-positano-taxi' },
        ],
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
    { icon: MapPin, label: 'The exact address', body: 'Property name, street and number. In Positano this decides where the car stops and how far you walk.' },
    { icon: CalendarClock, label: 'Date and time', body: 'High summer here is a different proposition from February.' },
    { icon: Users, label: 'Passengers', body: 'How many of you — which also decides the vehicle, and the vehicle decides what the town allows.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything oversized. It matters a great deal where steps are involved.' },
    { icon: Car, label: 'Stops along the way', body: 'Amalfi, Pompeii or a second town changes the journey.' },
    { icon: Clock, label: 'Any fixed deadline', body: 'A flight or a ship’s all-aboard time, which the plan is built backwards from.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ─────── */

const faqs = [
    {
        q: 'Can a car reach my hotel in Positano?',
        a: 'Sometimes to the door, often to a point above or below it, and it depends entirely on the address. Positano is built in tiers down a cliff and a great deal of it is reached by steps rather than road. Send the property name and full address with your request and we will tell you where the vehicle can stop — and roughly what the walk involves — before you book rather than after.',
    },
    {
        q: 'Is there a limited traffic zone in Positano?',
        a: 'Yes. The Comune di Positano runs a ZTL through the town and operates its own service for it through the Polizia Municipale. Its published notices describe the zone as the road axis Viale Pasitea – Piazza dei Mulini – Via C. Colombo, and since June 2021 entering it requires paying the tariffs the Comune sets. The Comune does not publish hours for it on the pages we could read, so we do not quote any.',
    },
    {
        q: 'Does an NCC licence let the driver go anywhere in Positano?',
        a: 'We will not claim that, because Positano’s own ZTL pages do not mention taxis or NCC vehicles at all — not to exempt them, and not to include them. All our drivers hold NCC licences, which is the Italian private-hire category, but a licence is not a municipal permit and we would rather say so than imply access we cannot evidence. The arrangement for your address is checked as part of the booking.',
    },
    {
        q: 'Is there a vehicle size limit?',
        a: 'For buses, yes, and it is unusually specific. The Comune’s notice states that buses wider than 2.20 metres may not enter the ZTL axis. If you are a large group, that is worth raising when you ask rather than on the day, because it affects which vehicle can be sent and how close it can get.',
    },
    {
        q: 'Has anything changed recently?',
        a: 'Yes, as of 1 December 2026. The Comune has suspended the ZTL access payment from that date until 28 February 2027 for the category of cars with more than five seats — which is exactly the sort of vehicle a family or small group transfer uses. Payment for the bus category is unchanged. Arrangements like this are set by the Comune and do change, so we check the current position when quoting rather than relying on a page.',
    },
    {
        q: 'Can I book a transfer from Naples Airport to Positano?',
        a: 'Yes, it is the most common request for this town. It is a long road journey that ends on the coast road above Positano. Send the flight number, the arrival date and the full address of where you are staying — there is a dedicated page for the route with more detail.',
        link: { text: 'Naples Airport to Positano', href: '/route/naples-airport-to-positano-taxi' },
    },
    {
        q: 'Can I travel between Positano and Amalfi, Ravello or Sorrento?',
        a: 'Yes, all are regular journeys and several have their own pages. They are short distances on a map and slow ones on the coast road, particularly in summer. Tell us which direction and the full address at each end.',
        link: { text: 'Positano to Ravello', href: '/route/positano-to-ravello-taxi' },
    },
    {
        q: 'How long does the journey take?',
        a: 'No times appear on this page. The coast road is narrow and winding, summer traffic changes everything, and the figures the previous version of this page carried had no source behind them. A realistic estimate for your journey on your date comes with your quotation — and on any return leg with a flight or a ship at the end, leave a real margin.',
    },
    {
        q: 'Can I request a journey with several stops?',
        a: 'Yes. Pompeii on the way down, or Amalfi and Ravello on a day out, are ordinary requests. List every place you want to call at and roughly how long at each, and the whole thing is quoted as one journey. To be clear though: this is private transport, not a guided tour — there is no guide, no commentary and no tickets arranged.',
    },
    {
        q: 'What should I send when I ask for a quote?',
        a: 'The pickup location and the Positano address in full, including the property name; the date and time; how many passengers and how many cases; any stop along the way; and a flight number or an all-aboard time if a deadline is involved. Each journey is quoted on its own details, and once you accept that quotation it is fixed and all-inclusive under our Terms.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
];

const relatedLinks = [
    { href: '/city/amalfi-coast', label: 'Amalfi Coast transfers', note: 'The whole region' },
    { href: '/city/amalfi', label: 'Amalfi', note: 'East along the coast' },
    { href: '/city/ravello', label: 'Ravello', note: 'Above Amalfi' },
    { href: '/city/sorrento', label: 'Sorrento', note: 'Over the peninsula' },
    { href: '/route/naples-airport-to-positano-taxi', label: 'Naples Airport to Positano', note: 'The main arrival route' },
    { href: '/route/naples-airport-to-le-sirenuse-positano-taxi', label: 'Airport to Le Sirenuse', note: 'A Positano hotel transfer' },
    { href: '/route/naples-airport-to-il-san-pietro-positano-taxi', label: 'Airport to Il San Pietro', note: 'Above the town' },
    { href: '/route/sorrento-to-positano-taxi', label: 'Sorrento to Positano', note: 'Across the peninsula' },
    { href: '/route/rome-to-positano-taxi', label: 'Rome to Positano', note: 'The long way down' },
    { href: '/beach-transfer/positano-beach-taxi', label: 'Positano beach transfers', note: 'Down to the water' },
    { href: '/airport/naples', label: 'Naples Airport', note: 'The main gateway' },
    { href: '/city/naples', label: 'Naples transfers', note: 'The city' },
    { href: '/distance/naples-airport-to-positano-distance', label: 'Airport to Positano route', note: 'The road itself' },
    { href: '/blog/amalfi-coast-travel-guide', label: 'Amalfi Coast travel guide', note: 'Background reading' },
];

export default function PositanoPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Positano Private Transfers and Taxi Service"
                description="Private transfer and taxi service to and from Positano on the Amalfi Coast, in the Province of Salerno, Campania. Covers arrivals from Naples International Airport, Naples city and cruise port, Napoli Centrale and Rome, and coastal journeys from Sorrento, Praiano, Amalfi and Ravello, together with hotel and villa transfers within the town. Positano's centre is covered by a Comune-operated limited traffic zone on the Viale Pasitea, Piazza dei Mulini and Via C. Colombo axis. All drivers hold NCC licences. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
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
                            { name: 'Positano', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Positano · Province of Salerno
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.2rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service in Positano
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Transfers to Positano from Naples Airport, the cruise ports, Rome and
                            along the coast — and the part that actually decides your arrival:
                            where a vehicle is allowed to stop.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            One road runs through this town. The Comune regulates it, there is a
                            width limit on it, and almost everything else in Positano is steps.
                            That is worth knowing before you book.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#positano-quote"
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
                                Ask About a Positano Address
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
                        Can a car take me to my hotel door in Positano?
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Sometimes — and where it cannot, that is the town rather than the company
                        you booked. Positano is built in tiers down a cliff, with one road
                        threading through it and steps doing most of the rest. The Comune runs a
                        limited traffic zone on that road and charges for access to it. Send the
                        exact address and we will tell you where the vehicle can stop, and what
                        the walk looks like, before you book.
                    </p>
                </div>
            </section>

            {/* ── C. SIGNATURE: the one road, and what the Comune says ─────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">The road through town</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Positano has one road, and the Comune names it
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            The town&apos;s limited traffic zone is defined by a single road axis.
                            These are the Comune&apos;s own words for it, in its own order.
                        </p>
                    </div>

                    {/* The axis */}
                    <div className="grid md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden mb-12">
                        {axis.map((a, i) => (
                            <div key={a.name} className="bg-navy p-7 relative">
                                <span className="text-gold/30 font-montserrat text-4xl font-bold leading-none block mb-3">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <h3 className="text-white font-bold text-lg mb-2">{a.name}</h3>
                                <p className="text-white/50 text-sm leading-relaxed">{a.note}</p>
                                {i < axis.length - 1 && (
                                    <ChevronRight className="hidden md:block w-5 h-5 text-gold absolute right-[-0.65rem] top-1/2 -translate-y-1/2 z-10" aria-hidden="true" />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* The three facts */}
                    <div className="grid md:grid-cols-3 gap-6 mb-10">
                        {ztlFacts.map((f) => (
                            <div
                                key={f.k}
                                className={`rounded-2xl p-7 border ${f.live ? 'bg-gold/[0.08] border-gold/40' : 'bg-white/[0.04] border-white/10'}`}
                            >
                                <f.icon className="w-5 h-5 text-gold mb-4" aria-hidden="true" />
                                <p className="text-gold font-montserrat text-2xl font-semibold leading-none mb-3">{f.v}</p>
                                <h3 className="text-white font-bold text-sm mb-2">{f.k}</h3>
                                <p className="text-white/55 text-sm leading-relaxed">{f.body}</p>
                                {f.live && (
                                    <p className="mt-4 inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-navy bg-gold rounded-full px-3 py-1">
                                        In force now
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* The gaps */}
                    <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-7 md:p-8">
                        <div className="flex items-center gap-3 mb-4">
                            <AlertTriangle className="w-5 h-5 text-gold" aria-hidden="true" />
                            <h3 className="text-white font-bold">And here is what the Comune does not publish</h3>
                        </div>
                        <p className="text-white/60 text-sm leading-relaxed mb-5">
                            Plenty of sites will tell you the one-way direction, the fines and how
                            taxis are treated. We could not source any of it from the Comune, so
                            none of it appears here:
                        </p>
                        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 mb-5">
                            {gaps.map((g) => (
                                <li key={g} className="flex gap-3 text-white/55 text-sm leading-relaxed">
                                    <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-white/25 mt-2" aria-hidden="true" />
                                    {g}
                                </li>
                            ))}
                        </ul>
                        <p className="text-white/40 text-xs leading-relaxed">
                            All our drivers hold NCC licences — the Italian private-hire category.
                            Positano&apos;s ZTL pages do not mention NCC or taxis in any respect,
                            so we claim no exemption from them. Sources: Comune di Positano,
                            checked 1 December 2026.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── D. The steps ────────────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-5xl mx-auto px-5">
                    <div className="border border-gray-200 rounded-2xl p-8 md:p-10">
                        <div className="flex items-center gap-3 mb-5">
                            <Footprints className="w-6 h-6 text-gold" aria-hidden="true" />
                            <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold">
                                Everything that is not that road is steps
                            </h2>
                        </div>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                Positano is stacked in tiers, and the connections between them are
                                stairways and narrow lanes rather than streets. A hotel can be a
                                hundred metres from the road and still be several flights above or
                                below it. The church, the beach and much of the centre are reached
                                on foot whatever you arrive in.
                            </p>
                            <p>
                                This is not a problem to solve so much as a fact to plan around.
                                What it means practically is that the useful question at booking
                                is not &ldquo;can you take me to Positano&rdquo; — of course — but
                                &ldquo;where exactly can the car stop for this address, and how
                                many steps are left after that&rdquo;.
                            </p>
                            <p className="text-gray-500 text-sm">
                                Which is why we ask for the property name and full address rather
                                than the town, and why luggage is a real question here rather than
                                a formality. Tell us how many cases you have and we will be
                                straight with you about the last stretch.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── E. Arrival points ───────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Reaching Positano</p>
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

                    <p className="text-gray-500 text-sm mt-10 leading-relaxed max-w-3xl">
                        No journey times or distances appear here. The figures the previous version
                        of this page carried — ninety minutes from Naples, an hour from Salerno,
                        two hours in total from the airport — had no source behind them, and the
                        coast road makes a mockery of averages in August.
                    </p>
                </div>
            </section>

            {/* ── F. Quotation and Terms ──────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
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
                            <div key={f.label} className="flex gap-4 bg-[#F8F9FB] rounded-xl p-6 border border-gray-100">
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
                            <div className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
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

                            <div className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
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

            {/* ── G. Booking ──────────────────────────────────────────────── */}
            <section id="positano-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Positano Transfer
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
                                Not just &ldquo;Positano&rdquo;. It is what lets us work out where
                                the car can stop for your address and how many steps are left
                                after that — before you book, not on the kerb with your cases.
                            </p>
                        </div>

                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup — airport, port, station or an address.',
                                'Enter the Positano destination, with the property name.',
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
                        <BookingForm sourceName="Positano City Page" />
                    </div>
                </div>
            </section>

            {/* ── H. FAQs ─────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Positano Transfers — Frequently Asked Questions"
                badge="Positano transfer questions"
            />

            {/* ── Related ─────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The coast around it, the towns either side, and the journeys most often
                        booked to and from Positano.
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
