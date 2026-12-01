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
    Plane, PlaneLanding, Train, Bus, Car, Landmark, Waves, Mountain,
    ChevronRight, MessageCircle, MapPin, CreditCard, Clock, AlertCircle,
    Users, Construction, Banknote, ShieldCheck, Compass,
} from 'lucide-react';

/**
 * /airport/palermo — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared airport/[slug] template, through an
 * `airportRichData['palermo']` block at lines 155–171 of that file. A static
 * segment at this path takes the URL over without creating a new route, as
 * the eight earlier airport rebuilds do; confirmed after build via the
 * prerender manifest's srcRoute and a route count that stays at 1367. The
 * shared template, page-data.ts and cityData.ts are untouched — the stale
 * rich-data block simply stops being rendered for this URL.
 *
 * ## What the GSC exports say, and why the page is shaped this way
 *
 * (docs/, last 3 months to 2026-11-29.)
 *
 *   /airport/palermo                      1 click    522 impr   pos 39.21
 *   /city/palermo                         5 clicks   446 impr   pos 27.45
 *   /it/distance/…palermo-a-cefalu        3 clicks   675 impr   pos  7.72
 *   /distance/palermo-airport-to-cefalu…  0 clicks   254 impr   pos  7.42
 *   /route/cefalu-to-palermo-airport-taxi 0 clicks    39 impr   pos  8.38
 *   /route/palermo-airport-to-cefalu-taxi 0 clicks    24 impr   pos  7.29
 *   /blog/palermo-airport-luggage-wifi    1 click     67 impr   pos  8.28
 *   /blog/driver-pickup-palermo-airport   1 click     54 impr   pos  9.57
 *   /route/palermo-airport-to-agrigento…  0 clicks    19 impr   pos 32.89
 *
 * Queries, same window:
 *
 *   do taxis in palermo take credit cards  4 clicks  17 impr  23.53%  pos 3.41
 *   taxi in palermo italy                  0 clicks 226 impr          pos 39.11
 *   palermo airport taxi transfer          0 clicks 162 impr          pos 53.50
 *   palermo airport taxi                   0 clicks  90 impr          pos 41.00
 *   taxi from palermo airport to taormina  0 clicks  72 impr          pos 43.57
 *   transfer cefalu palermo                0 clicks  47 impr          pos 36.55
 *   palermo cefalù distanza                0 clicks  37 impr          pos 10.51
 *   palermo airport transfer               0 clicks  37 impr          pos 64.35
 *   distanza palermo cefalù in auto        0 clicks  34 impr          pos 10.21
 *   cefalu transfers                       0 clicks  33 impr          pos 28.55
 *   distanza palermo cefalù                0 clicks  30 impr          pos 10.00
 *
 * Two readings drove the rebuild.
 *
 * FIRST: the single converting Palermo query on the entire site is
 * "do taxis in palermo take credit cards" — position 3.41 at 23.53% CTR. It
 * is the only Palermo query with any clicks at all. Every head term
 * ("palermo airport taxi transfer", "palermo airport taxi", "palermo airport
 * transfer") sits between position 41 and 64 and converts nothing across
 * roughly 290 impressions. The payment question is therefore answered
 * properly and prominently, from our own published terms, rather than being
 * left to a throwaway FAQ line.
 *
 * SECOND: the Cefalù cluster already ranks on page one — four URLs between
 * position 7.3 and 10.5 — and earns almost nothing. It does not need another
 * competing page; it needs this one to route to it. Hence the destination
 * work here links out rather than re-describing Cefalù at length.
 *
 * COVERAGE: the 2026-11-30 coverage export lists /airport/palermo/ — with a
 * trailing slash — as "Crawled, currently not indexed", last crawled
 * 2026-09-14. That is the trailing-slash duplicate, not this URL; the
 * canonical /airport/palermo is indexed and earning 522 impressions. Two
 * Italian Palermo routes are in that export genuinely:
 * /it/route/trasferimento-cefalu-aeroporto-palermo (2026-10-01) and
 * /it/route/trasferimento-aeroporto-palermo-agrigento (2026-09-21). Both are
 * outside this brief's scope and neither is touched.
 *
 * The GSC UI export caps at 1,000 rows, so absence from it never proves zero.
 * No figure above was estimated.
 *
 * ## Why the signature section is a network-coverage ledger
 *
 * The airport's own ENAC service charter names, operator by operator, every
 * scheduled coach route out of PMO. Reading that list against our GSC demand
 * produces the one genuinely useful thing this page can say: the destinations
 * people most often search for from Palermo Airport — Cefalù and Monreale —
 * have no direct scheduled airport service listed at all, while places almost
 * nobody searches for (Partanna, Campobello di Mazara, Gibellina) do. That
 * contrast is the page's spine. It is built from an official document, it is
 * checkable, and it is not reproduced anywhere else on this site.
 *
 * ## Claims dropped from the previous page
 *
 * From airportRichData['palermo'] and the page-data entry:
 *
 *   "roughly 35–40 minutes"            unverified. No official source states
 *   "PMO to Palermo city centre          any road journey time for PMO.
 *     in 35 minutes"
 *   "about 35 km"                      not published. The charter gives the
 *                                        airport's address (Cinisi) but no
 *                                        distance; the figure circulating
 *                                        online traces to an encyclopaedia
 *                                        entry, not to the operator.
 *   travelTimes: Monreale ~40 min,     all four unverified; removed entirely
 *     Cefalù ~1 hour, Agrigento          rather than republished.
 *     ~1 h 50 min
 *   "the Trinacria Express"            the airport's own 2026 charter does
 *                                        not use this name for the train. See
 *                                        the correction rendered on the page.
 *   "Fixed all-inclusive pricing —     contradicts the quotation model. The
 *     no hidden extras"                  fare is fixed once a quote is
 *                                        accepted, which is what is said.
 *   "24/7 availability for all         NOT confirmed by the owner. Must not
 *     Palermo departures"                appear.
 *   "professional English-speaking     NOT confirmed. Removed.
 *     driver"
 *   "most passengers reach the         invented operational statistic.
 *     arrivals hall within about
 *     30 minutes of landing"
 *   "The first 60 minutes of waiting"  retained — this one IS documented, in
 *                                        our own Terms §3/§5.
 *   luggage assistance                 NOT provided. Absent from this page.
 *
 * Owner-confirmed and therefore stated: NCC licensing, meet and greet, flight
 * tracking. Not stated anywhere: 24/7, luggage assistance, English-speaking
 * drivers, vehicle brands, capacities, fares.
 *
 * ## Sources
 *
 * OFFICIAL — "Carta dei Servizi 2026", GESAP S.p.A., published by ENAC at
 * enac.gov.it (CDS-2026-PALERMO.pdf, 34pp, retrieved 2026-12-01). Quoted and
 * translated below; the Italian is the authority.
 *
 *   TRAIN — "L'Aeroporto è servito da apposita linea metropolitana, che da
 *     Palermo all'aeroporto e viceversa, giunge alla stazione raggiungibile
 *     al piano -1 del Terminal." (Served by a dedicated metropolitan line;
 *     the station is reached at terminal level -1.) Note: no brand name, and
 *     no journey time, is given.
 *
 *   TAXI — "Il servizio taxi da/per l'aeroporto è attivo dalle 06.00 alle ore
 *     24.00. I taxi si trovano all'uscita dell'area arrivi del Terminal."
 *     (06:00 to 24:00; the rank is at the exit of the arrivals area.)
 *
 *   TAXI SHARING — "Presso la zona Arrivi sono ubicati 2 stalli… La tariffa
 *     fissa a passeggero è applicabile solo al raggiungimento di un minimo di
 *     4 utenti." (Two bays; the fixed per-passenger fare applies only once a
 *     minimum of four users is reached.) Operated by Cooperativa Radio Taxi
 *     Trinacria and Cooperativa Autoradio.
 *
 *   BUS — "Tutti gli autobus partono dalla area di sosta dedicata ai 'Servizi
 *     bus di linea', raggiungibile a piedi percorrendo l'area pedonale a
 *     destra uscendo dall'Area Arrivi del Terminal." Followed by the
 *     destination-by-destination operator list reproduced in `network` below.
 *
 *   WORKS — "un processo di riqualificazione e ampliamento delle infrastrutture
 *     aeroportuali che proseguirà per tutto il 2026… la presenza dei cantieri
 *     di lavoro per la riqualificazione e ampliamento del Terminal potrebbe
 *     comportare temporanei disagi per l'utenza." (Refurbishment and expansion
 *     continuing throughout 2026; worksites may cause temporary disruption.)
 *
 *   FORECOURT — the reserved parking in front of Terminal arrivals is
 *     "accessibile dalla ZTC (zona a traffico controllato)", and the forecourt
 *     is policed by the "Polizia Municipale di Cinisi".
 *
 *   ADDRESS — "Aerostazione 'Falcone Borsellino' - 90045 Cinisi (Palermo)".
 *
 * OFFICIAL (OURS) — Terms & Conditions §3, Pricing & Payment, as published at
 * /terms-and-conditions: cash to the driver on the day (the standard default),
 * credit or debit card (Visa, Mastercard) by secure online payment link, and
 * bank transfer for pre-approved advance bookings.
 *
 * SECONDARY — en.wikipedia.org "Palermo Aeroporto railway station" (rev.
 * 1370809160) for the station's current name, formerly Punta Raisi, and for
 * the roughly half-hourly weekday frequency; and "Palermo metropolitan railway
 * service" (rev. 1386360858), which likewise does not use the name Trinacria
 * Express. Telepass's A29 page for the dedicated Falcone-Borsellino airport
 * branch of the motorway. These are flagged as secondary on the page wherever
 * they are relied on.
 *
 * COULD NOT BE READ: gesap.it 301-redirects to aeroportodipalermo.it, which
 * returns HTTP 403 to automated requests on every path tried. Nothing is
 * therefore attributed to the airport's website; everything attributed to the
 * operator comes from its ENAC-published charter instead.
 *
 * DELIBERATELY NOT PUBLISHED: any fare, ours or anyone else's — including the
 * taxi-sharing tariff and the car-park tariff tables printed in the charter;
 * any road journey time; any road distance; train journey times and fares,
 * which the charter does not give and which Trenitalia's regional page
 * returned 404 for; and the charter's dated notices, because a stale notice is
 * worse than none. The 2026 works ARE published because the charter scopes
 * them to a whole calendar year rather than to a date.
 */

const CANONICAL = '/airport/palermo';

/**
 * Images.
 *
 * The three destination photographs are from Pexels, whose licence states the
 * photos are "free to use", that "Attribution is not required" and that "You
 * can modify". Each was resized and re-encoded locally with sharp, WebP and
 * MozJPEG compared per image and the smaller kept, because nothing on
 * Cloudflare Workers optimises images at request time:
 *
 *   cefalu-from-la-rocca.jpg    1100×733  163KB  (JPEG beat WebP at 182KB)
 *   monreale-cloister.webp       900×900  132KB  (WebP beat JPEG at 146KB)
 *   agrigento-concordia.webp    1000×667   66KB  (WebP beat JPEG at 80KB)
 *
 * Each was opened and checked to be the subject it is captioned as. The hero
 * keeps the existing /images/palermo-taxi.webp, which is at least
 * topographically correct — Palermo Cathedral is unmistakable in it — and is
 * already referenced by page-data for this slug.
 */
const HERO_IMAGE = '/images/palermo-taxi.webp';
const HERO_ALT =
    'A dark saloon car waiting on a cobbled street in central Palermo, with the Norman towers and arcaded portico of Palermo Cathedral rising beyond the palm trees';

const CEFALU_IMAGE = '/images/cefalu-from-la-rocca.jpg';
const CEFALU_ALT =
    'The terracotta rooftops of Cefalù packed tight against the Tyrrhenian Sea, seen from above with the twin Norman towers of the cathedral on the right';

const MONREALE_IMAGE = '/images/monreale-cloister.webp';
const MONREALE_ALT =
    'The Norman bell tower of Monreale Cathedral above the arcaded cloister, its paired columns running along a lawn in low winter sun';

const AGRIGENTO_IMAGE = '/images/agrigento-concordia.webp';
const AGRIGENTO_ALT =
    'The Doric columns of the Temple of Concordia standing complete on dry ground in the Valley of the Temples at Agrigento, with visitors small beneath it';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Palermo%20airport%20transfer.';

export const metadata: Metadata = {
    // 62 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    // "Palermo Airport Taxi Transfers" carries the two head terms that between
    // them hold roughly 250 impressions ("palermo airport taxi transfer",
    // "palermo airport taxi"). "Pre-Book" is the CTA verb, chosen to be
    // distinct from "Book Your Taxi" (/airport/pisa), "Book a Taxi"
    // (/airport/naples, /airport/rome-ciampino), "Book Your Driver"
    // (/airport/venice), "Book a Driver" (/airport/rome-fiumicino) and
    // "Book a Private Driver" (/airport/bologna-marconi) — and because
    // pre-booking is literally this page's argument, given the airport rank
    // stops at midnight.
    title: { absolute: 'Palermo Airport Taxi Transfers — Pre-Book | Italy Taxi Service' },
    description:
        'Private transfers from Palermo Airport (PMO) to Palermo, Cefalù, Monreale and Agrigento. NCC-licensed drivers, meet and greet, journeys quoted individually.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Palermo Airport Taxi Transfers — Pre-Book | Italy Taxi Service',
        description:
            'Private transfers to and from Palermo Falcone Borsellino Airport (PMO) — Palermo, Cefalù, Monreale, Agrigento, San Vito Lo Capo and across western Sicily.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE DATA ─────────────────────────────────────────────────────────
   Sicily as Palermo Airport's own service charter describes it. Every coach
   operator and every destination in the `coach` rows is reproduced from the
   GESAP Carta dei Servizi 2026 list, in the charter's own groupings. The
   `none` rows are destinations the charter does NOT list a direct airport
   service for — which is the whole point of the section.

   Every href below was checked against the build manifest and resolves.
   Destinations without a page are named without one being invented, and
   /city/agrigento is deliberately absent because it is a 301 to
   /route/catania-airport-to-agrigento-taxi. ─────────────────────────────── */

type Mode = 'coach' | 'rail' | 'none';

const network: {
    key: string;
    place: string;
    mode: Mode;
    detail: string;
    href?: string;
    linkLabel?: string;
}[] = [
        {
            key: 'palermo',
            place: 'Palermo city',
            mode: 'coach',
            detail:
                'Autolinee Prestia e Comandè run the city coach. The train also reaches Palermo Centrale from terminal level −1.',
            href: '/route/palermo-airport-to-palermo-city-taxi',
            linkLabel: 'PMO to Palermo city centre',
        },
        {
            key: 'centrale',
            place: 'Palermo Centrale station',
            mode: 'rail',
            detail:
                'The only destination the airport railway serves. Anywhere else in the city means changing on arrival.',
            href: '/city/palermo',
            linkLabel: 'Palermo city transfers',
        },
        {
            key: 'cefalu',
            place: 'Cefalù',
            mode: 'none',
            detail:
                'No direct airport coach is listed in the charter. The usual route is the airport train to Palermo Centrale, then a separate train east along the coast.',
            href: '/route/palermo-airport-to-cefalu-taxi',
            linkLabel: 'PMO to Cefalù transfers',
        },
        {
            key: 'monreale',
            place: 'Monreale',
            mode: 'none',
            detail:
                'Not listed, despite sitting on the hillside directly above Palermo. Reaching it without a car means getting into the city first and changing to a local bus.',
            href: '/route/palermo-airport-to-monreale-taxi',
            linkLabel: 'PMO to Monreale transfers',
        },
        {
            key: 'agrigento',
            place: 'Agrigento and Porto Empedocle',
            mode: 'coach',
            detail:
                'Autolinee SAL. A genuine direct service, and one of the longer ones leaving the terminal.',
            href: '/route/palermo-airport-to-agrigento-taxi',
            linkLabel: 'PMO to Agrigento transfers',
        },
        {
            key: 'sanvito',
            place: 'San Vito Lo Capo and Castellammare',
            mode: 'coach',
            detail:
                'Autoservizi Russo. Seasonal demand is heavy here, and the coach is a real option in summer.',
            href: '/beach-transfer/san-vito-lo-capo-taxi',
            linkLabel: 'San Vito Lo Capo transfers',
        },
        {
            key: 'trapani',
            place: 'Trapani, Erice and the west',
            mode: 'coach',
            detail:
                'Segesta Autolinee to Trapani; Autoservizi Salemi also covers Trapani Airport, Marsala, Mazara del Vallo, Salemi, Gibellina, Campobello di Mazara, Castelvetrano and Partanna.',
        },
        {
            key: 'sciacca',
            place: 'Sciacca, Menfi and Ribera',
            mode: 'coach',
            detail: 'Autolinee Gallo, along the southern coast.',
        },
        {
            key: 'east',
            place: 'Catania, Messina and Enna',
            mode: 'coach',
            detail:
                'Autolinee SAIS run right across the island. Note that this is the long way round to the east coast — Catania has its own airport.',
            href: '/airport/catania-fontanarossa',
            linkLabel: 'Catania Airport transfers',
        },
        {
            key: 'taormina',
            place: 'Taormina',
            mode: 'none',
            detail:
                'No direct airport service of any kind. People do search for it from Palermo, but Catania is the far closer gateway and the honest answer is usually to fly into the other airport.',
            href: '/city/taormina',
            linkLabel: 'Taormina transfers',
        },
    ];

const MODE_META: Record<Mode, { label: string; chip: string; icon: typeof Bus }> = {
    coach: {
        label: 'Direct coach listed',
        chip: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
        icon: Bus,
    },
    rail: {
        label: 'Rail only',
        chip: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
        icon: Train,
    },
    none: {
        label: 'Nothing direct listed',
        chip: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
        icon: AlertCircle,
    },
};

/* ── Arrivals facts, every one of them from the 2026 charter ─────────────── */

const arrivals = [
    {
        icon: Train,
        title: 'The railway is inside the building, at level −1',
        body:
            'The charter puts it plainly: the airport is served by a dedicated metropolitan line, and the station is reached at terminal level −1. It runs to Palermo Centrale and nowhere else. Trenitalia is the operator and publishes the timetable; the charter gives neither a journey time nor a fare, so neither is quoted here.',
    },
    {
        icon: Bus,
        title: 'Coaches leave from the pedestrian area to the right',
        body:
            'All scheduled buses depart from the dedicated "Servizi bus di linea" parking area, reached on foot through the pedestrian area to the right as you come out of the Arrivals Area. Every operator is named in the charter, and they are listed above by where they actually go.',
    },
    {
        icon: Clock,
        title: 'The taxi rank closes at midnight',
        body:
            'This is the single most useful line in the whole document: the airport taxi service runs from 06:00 to 24:00. The rank itself is at the exit of the terminal arrivals area. If your flight lands at 01:20, the rank is not an option — and that is a decision to make before you fly, not in the arrivals hall.',
    },
    {
        icon: Users,
        title: 'Taxi sharing needs four people before the fare applies',
        body:
            'Two marked bays in the Arrivals zone serve shared taxis, run by Cooperativa Radio Taxi Trinacria and Cooperativa Autoradio. The charter is specific that the fixed per-passenger tariff applies only once a minimum of four users is reached — so a shared car can mean waiting for strangers.',
    },
    {
        icon: Construction,
        title: 'The terminal is a building site through 2026',
        body:
            'GESAP states that its refurbishment and expansion of the airport infrastructure continues throughout 2026, and that despite mitigation the worksites may cause temporary inconvenience. Signage and walking routes inside the terminal can change at short notice, which is a reason to agree a meeting arrangement in advance rather than assume last year\'s one still holds.',
    },
    {
        icon: MapPin,
        title: 'The forecourt is a controlled-traffic zone',
        body:
            'The reserved area in front of Terminal arrivals is accessible from the ZTC — zona a traffico controllato — and is policed by the Cinisi municipal police. The airport sits in the comune of Cinisi, not in Palermo, which is also why the address on your booking reads Cinisi.',
    },
];

/* ── Destination cards ──────────────────────────────────────────────────── */

const destinations = [
    {
        key: 'cefalu',
        name: 'Cefalù',
        image: CEFALU_IMAGE,
        alt: CEFALU_ALT,
        icon: Waves,
        lede:
            'A Norman cathedral, a wedge of old town and a beach, all pressed between the Rocca and the sea.',
        body:
            'This is the most searched journey out of Palermo Airport that the airport itself has no direct answer for. Without a car it is two separate rail legs with a change at Palermo Centrale in between.',
        links: [
            { href: '/route/palermo-airport-to-cefalu-taxi', label: 'Airport to Cefalù' },
            { href: '/route/cefalu-to-palermo-airport-taxi', label: 'Cefalù back to the airport' },
            { href: '/distance/palermo-airport-to-cefalu-distance', label: 'How far it actually is' },
        ],
    },
    {
        key: 'monreale',
        name: 'Monreale',
        image: MONREALE_IMAGE,
        alt: MONREALE_ALT,
        icon: Landmark,
        lede:
            'The Norman cathedral and its cloister, on the hillside looking down over the Conca d\'Oro.',
        body:
            'Close enough to Palermo to feel trivial and awkward enough to reach that it rarely is. The airport charter lists no service to it, so the public route runs through the city centre and a change of bus.',
        links: [
            { href: '/route/palermo-airport-to-monreale-taxi', label: 'Airport to Monreale' },
            { href: '/city/palermo', label: 'Palermo city transfers' },
        ],
    },
    {
        key: 'agrigento',
        name: 'Agrigento',
        image: AGRIGENTO_IMAGE,
        alt: AGRIGENTO_ALT,
        icon: Mountain,
        lede:
            'The Valley of the Temples, across the island\'s interior on the southern coast.',
        body:
            'One of the few long journeys the airport does serve directly, by Autolinee SAL coach. A car still earns its place when you are carrying bags to a hotel that is not beside the bus stop.',
        links: [
            { href: '/route/palermo-airport-to-agrigento-taxi', label: 'Airport to Agrigento' },
            { href: '/attraction-transfer/valley-of-the-temples-taxi-transfer', label: 'Valley of the Temples' },
        ],
    },
];

/* ── Payment — answering the one query that converts ────────────────────── */

const payment = [
    {
        icon: Banknote,
        title: 'Cash to the driver',
        body:
            'The standard default under our published terms. Paid on the day of service, directly to the driver.',
    },
    {
        icon: CreditCard,
        title: 'Visa or Mastercard',
        body:
            'Credit or debit card, taken through a secure online payment link rather than a card machine in the car. That distinction matters: it means the card payment happens before the journey, not at the kerb.',
    },
    {
        icon: ShieldCheck,
        title: 'Bank transfer',
        body:
            'Available for advance bookings that have been pre-approved. Usually the right answer for companies and for longer multi-day arrangements.',
    },
];

/* ── FAQs. FAQSection builds the FAQPage schema from this same array, so the
      visible text and the structured data cannot drift apart. ──────────── */

const faqs = [
    {
        q: 'Do taxis at Palermo Airport take credit cards?',
        a: 'For a transfer booked with us, yes — credit and debit cards (Visa and Mastercard) are accepted through a secure online payment link, which is paid before the journey rather than in the vehicle. Cash to the driver on the day is the standard default, and bank transfer is available for pre-approved advance bookings. All three are set out in our published terms and conditions. We cannot speak for the metered taxis on the airport rank, which are run by separate cooperatives and set their own payment rules.',
        link: { text: 'terms and conditions', href: '/terms-and-conditions' },
    },
    {
        q: 'What time does the taxi rank at Palermo Airport close?',
        a: 'The airport operator\'s 2026 service charter states that the taxi service to and from the airport is active from 06:00 to 24:00, with the rank at the exit of the terminal arrivals area. If your flight is scheduled to land late in the evening or overnight, tell us the flight number and landing time when you ask for a quote so we can confirm in writing whether we can cover it before you commit.',
    },
    {
        q: 'Is there a train from Palermo Airport into the city?',
        a: 'Yes. The charter describes a dedicated metropolitan line whose station is reached at level −1 of the terminal, running between the airport and Palermo. It serves Palermo Centrale, so anywhere else in the city means changing when you arrive. Trenitalia operates it and publishes the current times; the airport does not publish a journey time or a fare, so we do not quote either.',
    },
    {
        q: 'Is the airport train still called the Trinacria Express?',
        a: 'Not in anything official we could find. The airport\'s own 2026 service charter calls it simply a dedicated metropolitan line and gives it no brand name, and the current railway references describe an ordinary Trenitalia service on the Palermo Centrale to Punta Raisi line. The Trinacria name does still appear in the charter — but attached to Cooperativa Trinacria Taxi and Cooperativa Radio Taxi Trinacria, which are taxi cooperatives, not the railway. Older pages across the web, including an earlier version of this one, still use the old name.',
    },
    {
        q: 'Is there a direct bus from Palermo Airport to Cefalù?',
        a: 'None is listed in the airport\'s charter. The scheduled coach operators named there run to Palermo, Trapani, Marsala, Agrigento, Sciacca, Catania, Messina, San Vito Lo Capo and a number of inland towns — but not to Cefalù. The usual public route is the airport train to Palermo Centrale and then a separate train east along the coast, which is why a direct car is the common choice for this journey.',
        link: { text: 'a direct car', href: '/route/palermo-airport-to-cefalu-taxi' },
    },
    {
        q: 'Can you take me from Palermo Airport to Taormina?',
        a: 'It is a long cross-island journey and we would rather say so. Taormina sits on the east coast, closest to Catania Fontanarossa, and no direct service of any kind runs there from Palermo Airport. If you are already landing at Palermo we can quote it; if you are still choosing flights, Catania is almost always the better arrival airport for Taormina.',
        link: { text: 'Catania Fontanarossa', href: '/airport/catania-fontanarossa' },
    },
    {
        q: 'Where will the driver meet me at Palermo Airport?',
        a: 'With a meet and greet inside the terminal, at a point confirmed to you in writing before you travel. We confirm it per booking rather than publishing a fixed spot here, because GESAP states that its refurbishment and expansion of the terminal continues throughout 2026 and that the worksites may cause temporary disruption — which means internal routes and signage can change during the year.',
        link: { text: 'meet and greet', href: '/blog/driver-pickup-palermo-airport' },
    },
    {
        q: 'What happens if my flight into Palermo is delayed?',
        a: 'Your flight is tracked, and the pickup is re-timed against the actual landing rather than the scheduled one. Sixty minutes of waiting from landing is included for an international arrival under our terms, and any waiting beyond that is agreed with you rather than added to a bill afterwards. A delay does not cancel the booking.',
        link: { text: 'our terms', href: '/terms-and-conditions' },
    },
    {
        q: 'How much does a transfer from Palermo Airport cost?',
        a: 'Each journey is quoted individually, because the fare depends on the route, the number of passengers and the time of day. Once you accept a quote the price is fixed and all-inclusive for that journey. We do not publish a price list on this page, and we do not reproduce other operators\' fares either.',
    },
    {
        q: 'Is taxi sharing at Palermo Airport worth it?',
        a: 'It depends entirely on who else is waiting. The charter describes two marked bays in the Arrivals zone for shared taxis, run by Cooperativa Radio Taxi Trinacria and Cooperativa Autoradio, and is explicit that the fixed per-passenger tariff only applies once a minimum of four users is reached. With a late flight or a quiet hour, that minimum is the catch.',
    },
];

const relatedLinks = [
    { href: '/city/palermo', label: 'Palermo city transfers', note: 'Moving around the city itself rather than to and from the airport.' },
    { href: '/route/palermo-airport-to-palermo-city-taxi', label: 'PMO to Palermo city centre', note: 'The single most common journey out of the terminal.' },
    { href: '/route/palermo-airport-to-cefalu-taxi', label: 'PMO to Cefalù', note: 'The coastal journey the airport network does not cover.' },
    { href: '/route/cefalu-to-palermo-airport-taxi', label: 'Cefalù to PMO', note: 'The return leg, for departure mornings.' },
    { href: '/route/palermo-airport-to-monreale-taxi', label: 'PMO to Monreale', note: 'The cathedral and cloister on the hill above Palermo.' },
    { href: '/route/palermo-airport-to-agrigento-taxi', label: 'PMO to Agrigento', note: 'Across the interior to the Valley of the Temples.' },
    { href: '/beach-transfer/san-vito-lo-capo-taxi', label: 'San Vito Lo Capo', note: 'The north-west cape, heavily seasonal.' },
    { href: '/attraction-transfer/valley-of-the-temples-taxi-transfer', label: 'Valley of the Temples', note: 'The Greek temples at Agrigento as a destination in their own right.' },
    { href: '/blog/driver-pickup-palermo-airport', label: 'Meeting your driver at PMO', note: 'How the arrivals meet and greet works in practice.' },
    { href: '/blog/palermo-airport-luggage-wifi', label: 'Luggage storage and wi-fi at PMO', note: 'What the terminal itself offers while you wait.' },
    { href: '/airport/catania-fontanarossa', label: 'Catania Airport', note: 'The other Sicilian gateway — closer for Taormina, Etna and the south-east.' },
    { href: '/city/taormina', label: 'Taormina', note: 'Reachable from Palermo, but a long way round.' },
];

export default function PalermoAirportPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Palermo Airport Transfers and Taxi Service"
                description="Private transfer and taxi service to and from Palermo Falcone Borsellino Airport (PMO) at Punta Raisi, for journeys to Palermo, Cefalù, Monreale, Agrigento, San Vito Lo Capo and destinations across western Sicily. Drivers are NCC-licensed, arrivals are met inside the terminal and flights are tracked. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
                url={CANONICAL}
                image={HERO_IMAGE}
            />

            {/* ── A. Hero ──────────────────────────────────────────────────── */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <Image src={HERO_IMAGE} alt={HERO_ALT} fill priority className="object-cover object-center" sizes="100vw" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E] via-[#0F1C2E]/92 to-[#0F1C2E]/45" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-20 md:pt-36 md:pb-28">
                    <Breadcrumb
                        items={[
                            { name: 'Home', item: '/' },
                            { name: 'Airports', item: '/airport' },
                            { name: 'Palermo', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Falcone Borsellino · Punta Raisi · PMO
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Palermo Airport Transfers and Private Taxi Service
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            A pre-booked car from PMO to Palermo, Cefalù, Monreale, Agrigento or
                            the western capes — met inside the terminal, with your flight tracked
                            and the fare agreed before you travel.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            The airport publishes exactly where its own buses, trains and taxis go,
                            and exactly when they stop. This page starts from that document, because
                            the gaps in it are the only honest reason to book a car.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#palermo-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Palermo Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Ask About a Late Arrival
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. SIGNATURE: the airport's own coverage, read as a ledger ── */}
            <section className="bg-navy">
                <div className="max-w-7xl mx-auto px-5 pt-20 md:pt-28 pb-20 md:pb-28">
                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-end mb-14">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                Read from the airport&rsquo;s own charter
                            </p>
                            <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                                Where Palermo Airport can actually take you &mdash; and where it stops
                            </h2>
                            <p className="text-white/60 leading-relaxed">
                                GESAP, the airport operator, names every scheduled coach route out of
                                the terminal in its 2026 service charter. Set that list against the
                                journeys people genuinely ask us for and something awkward shows up:
                                the two most-requested destinations in western Sicily are the two the
                                network does not serve.
                            </p>
                        </div>
                        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                            <div className="flex items-start gap-3 mb-3">
                                <Compass className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                <p className="text-white font-semibold">How to read the table</p>
                            </div>
                            <ul className="space-y-2.5 text-white/60 text-[0.93rem] leading-relaxed">
                                <li><span className="text-emerald-300 font-semibold">Direct coach listed</span> &mdash; a named operator runs there from the terminal.</li>
                                <li><span className="text-sky-300 font-semibold">Rail only</span> &mdash; reachable by the airport railway, which goes to one station.</li>
                                <li><span className="text-amber-300 font-semibold">Nothing direct listed</span> &mdash; no airport service of any kind appears in the charter.</li>
                            </ul>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 overflow-hidden">
                        {network.map((row, i) => {
                            const meta = MODE_META[row.mode];
                            const Icon = meta.icon;
                            return (
                                <div
                                    key={row.key}
                                    className={`grid md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,14rem)] gap-x-6 gap-y-3 px-6 py-6 ${i % 2 === 0 ? 'bg-white/[0.03]' : 'bg-white/[0.015]'
                                        } ${i > 0 ? 'border-t border-white/[0.07]' : ''}`}
                                >
                                    <div>
                                        <p className="text-white font-semibold text-[1.02rem] mb-2">{row.place}</p>
                                        <span className={`inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${meta.chip}`}>
                                            <Icon className="w-3 h-3" />
                                            {meta.label}
                                        </span>
                                    </div>
                                    <p className="text-white/55 text-[0.93rem] leading-relaxed self-center">{row.detail}</p>
                                    <div className="self-center">
                                        {row.href ? (
                                            <Link
                                                href={row.href}
                                                className="inline-flex items-center gap-1.5 text-gold text-sm font-semibold hover:underline"
                                            >
                                                {row.linkLabel}
                                                <ChevronRight className="w-3.5 h-3.5" />
                                            </Link>
                                        ) : (
                                            <span className="text-white/25 text-sm">No page of ours for this one yet</span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <p className="text-white/35 text-sm mt-6 max-w-3xl leading-relaxed">
                        Operators and destinations reproduced from the GESAP &ldquo;Carta dei Servizi
                        2026&rdquo;, published by ENAC. Timetables and fares belong to the operators
                        themselves and are not reproduced here.
                    </p>
                </div>
            </section>

            {/* ── C. Arrivals, from the charter ───────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-3xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Landing at PMO
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Six things the terminal document tells you that the booking sites do not
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Palermo is a single terminal building on several levels, at Punta Raisi in
                            the comune of Cinisi, reached from the A29&rsquo;s dedicated airport
                            branch. Everything below is taken from the operator&rsquo;s own 2026
                            service charter rather than from a travel guide.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {arrivals.map((a) => {
                            const Icon = a.icon;
                            return (
                                <div key={a.title} className="bg-white rounded-xl p-7 border border-gray-100">
                                    <div className="w-11 h-11 rounded-lg bg-navy/5 flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5 text-navy" />
                                    </div>
                                    <h3 className="text-navy font-bold text-[1.05rem] leading-snug mb-3">{a.title}</h3>
                                    <p className="text-gray-600 text-[0.93rem] leading-relaxed">{a.body}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── D. Destinations ─────────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-3xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Where people actually go
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Three journeys worth planning before you land
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Each of these has its own page with the detail that belongs there. This is
                            the short version of why the journey is worth thinking about in advance.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {destinations.map((d) => {
                            const Icon = d.icon;
                            return (
                                <article key={d.key} className="rounded-2xl overflow-hidden border border-gray-100 bg-white flex flex-col">
                                    <div className="relative aspect-[4/3]">
                                        <Image
                                            src={d.image}
                                            alt={d.alt}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    </div>
                                    <div className="p-7 flex flex-col flex-1">
                                        <div className="flex items-center gap-2.5 mb-3">
                                            <Icon className="w-4 h-4 text-gold" />
                                            <h3 className="text-navy font-montserrat text-xl font-semibold">{d.name}</h3>
                                        </div>
                                        <p className="text-navy/80 text-[0.95rem] leading-relaxed mb-3 font-medium">{d.lede}</p>
                                        <p className="text-gray-600 text-[0.92rem] leading-relaxed mb-6">{d.body}</p>
                                        <div className="mt-auto space-y-2">
                                            {d.links.map((l) => (
                                                <Link
                                                    key={l.href}
                                                    href={l.href}
                                                    className="flex items-center gap-1.5 text-navy text-sm font-semibold hover:text-gold transition"
                                                >
                                                    <ChevronRight className="w-3.5 h-3.5 text-gold shrink-0" />
                                                    {l.label}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── E. Payment — the one query that converts ─────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-14 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                Paying for it
                            </p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                                Yes, you can pay by card &mdash; but not in the car
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                It is the question people ask about Palermo more than any other, and it
                                deserves a straight answer rather than a reassuring one. Card payment
                                for a transfer booked with us happens through a secure online payment
                                link, before the journey &mdash; not on a terminal handed to you at the
                                kerb.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                The metered taxis on the airport rank are a different matter entirely.
                                They are run by independent cooperatives, they set their own rules, and
                                nothing on this page should be read as a promise about them.
                            </p>
                            <Link
                                href="/terms-and-conditions"
                                className="inline-flex items-center gap-2 text-navy font-bold hover:text-gold transition"
                            >
                                Read the pricing and payment terms in full
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="space-y-4">
                            {payment.map((p) => {
                                const Icon = p.icon;
                                return (
                                    <div key={p.title} className="bg-white rounded-xl p-6 border border-gray-100 flex gap-5">
                                        <div className="w-11 h-11 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                                            <Icon className="w-5 h-5 text-gold" />
                                        </div>
                                        <div>
                                            <h3 className="text-navy font-bold text-[1.02rem] mb-2">{p.title}</h3>
                                            <p className="text-gray-600 text-[0.93rem] leading-relaxed">{p.body}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── F. What is included, kept to what is actually confirmed ──── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-3xl mb-12">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            What a booking covers
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Four things we will state in writing
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {[
                            {
                                icon: ShieldCheck,
                                title: 'NCC-licensed drivers',
                                body: 'Noleggio con conducente — the Italian licence class for pre-booked private hire, which is what a transfer arranged in advance legally is.',
                            },
                            {
                                icon: PlaneLanding,
                                title: 'Flight tracking',
                                body: 'The pickup is timed against your actual landing, not the schedule on the ticket. A delay re-times the booking rather than voiding it.',
                            },
                            {
                                icon: Plane,
                                title: 'Met inside the terminal',
                                body: 'A meet and greet at a point confirmed to you before you travel, which matters more than usual while the terminal works continue.',
                            },
                            {
                                icon: Car,
                                title: 'A fare fixed on acceptance',
                                body: 'Quoted per journey, then fixed and all-inclusive for that journey once you accept it. Nothing is published as a price list here.',
                            },
                        ].map((f) => {
                            const Icon = f.icon;
                            return (
                                <div key={f.title} className="bg-white/[0.04] border border-white/10 rounded-xl p-6">
                                    <Icon className="w-5 h-5 text-gold mb-4" />
                                    <h3 className="text-white font-bold text-[1rem] mb-2.5">{f.title}</h3>
                                    <p className="text-white/55 text-[0.9rem] leading-relaxed">{f.body}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── G. Quote ─────────────────────────────────────────────────── */}
            <section id="palermo-quote" className="bg-[#F8F9FB] py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                Request a quote
                            </p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                                Tell us the flight, and where you are going afterwards
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                The flight number lets us track the arrival. The destination decides
                                the quote. If you are landing late in the evening, say so plainly
                                &mdash; the airport rank stops at midnight, and we would rather confirm
                                in advance whether we can cover your landing time than leave you to
                                find out in the arrivals hall.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                You get a written quote back. Nothing is charged, and nothing is fixed,
                                until you accept it.
                            </p>
                        </div>
                        <BookingForm sourceName="Palermo Airport Page" />
                    </div>
                </div>
            </section>

            {/* ── H. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Palermo Airport Transfers — Frequently Asked Questions"
                badge="Palermo Airport questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The individual journeys, the city itself, and the guides that answer the
                        questions an airport page should not try to settle on its own.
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
