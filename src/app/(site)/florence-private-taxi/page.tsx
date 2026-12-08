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
    ShieldAlert, Plane, Hotel, Hourglass, Grape, Clock, Users, Luggage,
    MapPin, CalendarClock, Car, Wallet, CreditCard, ChevronRight,
    MessageCircle, Footprints, Leaf,
} from 'lucide-react';

/**
 * /florence-private-taxi — rebuilt as a bespoke page.
 *
 * ## Why this page and not /city/florence
 *
 * GSC (docs/, web search, 3 months to ~2026-11-30):
 *
 *   /florence-private-taxi   15 clicks   528 impr   2.84% CTR   pos 14.07
 *   /airport/florence         5          198        2.53%       pos 25.89
 *   /city/florence            3          922        0.33%       pos 28.88
 *
 * The same inversion seen in Rome: the city page collects nearly twice the
 * impressions and converts at a ninth of the rate, fifteen positions lower.
 * This page is the strongest Florence commercial asset, so it is the one
 * rebuilt first. /city/florence and /airport/florence are NOT touched.
 *
 * Commercial Florence terms are all stranded: "florence transfers" 80 impr at
 * position 63.89, "transfer firenze" 69 at 57.87, "florence airport taxi" 53
 * at 47.96, "taxi florence" 49 at 45.90 — every one with zero clicks. What
 * ranks instead is informational: "do taxis in florence take credit cards"
 * 171 impr at 7.58, the florence-airport-luggage-storage family around 300
 * impr at 8-11, "bologna vs florence" 201 at 8.07. One conversational
 * outlier, "my staff in florence?" at position 2.94 on 150 impressions,
 * matches the corporate shape found in Milan.
 *
 * This page is also IN the crawled-not-indexed report while earning 528
 * impressions at position 14 — performing despite unstable indexing.
 *
 * The export caps at 1,000 rows, so absence never proves zero. Nothing was
 * estimated.
 *
 * ## Shared component dropped
 *
 * The old page rendered through ServicePageContent, whose trust-badge row
 * used to emit "24/7 Availability" and "Fixed Pricing" across all 21 pages
 * using it. Building this one bespoke removed those claims here first.
 * UPDATE 2026-12-07: the component itself was corrected sitewide with the
 * owner's approval, so the pages still using it no longer carry them either.
 *
 * ## Claims dropped
 *
 *   price tiers and "Fixed prices"   there is no price list
 *   "24/7"                           NOT confirmed by the owner
 *   "English-speaking"               was unconfirmed when this page was
 *                                    written; the owner has since confirmed
 *                                    it TRUE, so it may be used again
 *   "ZTL access" as a flat feature   see below — this was the big one
 *
 * ## THE ZTL CORRECTION — the most important fix on this page
 *
 * The old copy, and cityData.florence, claimed: "The ZTL operates 7:30-20:00
 * Monday to Saturday and 7:30-16:00 on Sundays" and "Our NCC-licensed fleet
 * has pre-registered access, meaning we can collect you from your hotel door
 * regardless of its ZTL location".
 *
 * Both are wrong, and the second is commercially dangerous.
 *
 * OFFICIAL — Servizi alla Strada (SAS), which administers Florence ZTL
 * permits for the Comune di Firenze, https://www.serviziallastrada.it/ztl
 * ("Ultimo aggiornamento: Lun, 30/10/2023"):
 *
 *   - "Dal lunedì al venerdì dalle ore 07:30 alle ore 20:00. Il sabato dalle
 *     ore 07:30 alle ore 16:00;"
 *     So SATURDAY closes at 16:00, not 20:00. And the page states no Sunday
 *     hours at all, so the old "7:30-16:00 on Sundays" has no basis. The old
 *     copy had the two days transposed.
 *   - "Dal primo giovedì di aprile alla prima domenica di ottobre (ZTL
 *     NOTTURNA ESTIVA - i cui dettagli vengono definiti annualmente con
 *     apposita ordinanza...)" — a summer night ZTL exists from the first
 *     Thursday of April to the first Sunday of October, with hours set each
 *     year by ordinance. No hours are published here because none could be
 *     verified.
 *   - "Il contrassegno non consente l'accesso alle aree pedonali ed il
 *     transito sulle corsie preferenziali." — the permit does NOT grant
 *     access to pedestrian areas or bus lanes.
 *   - Sectors A, B and O (Oltrarno) are named via the street lists. No
 *     sector F was found, and no per-sector hours are published by SAS.
 *   - Governed by "disciplinare n. 2011/M/04192 e s.m.i."
 *
 * OFFICIAL — SAS contrassegni page ("Ultimo aggiornamento: Lun, 31/03/2025"):
 *   - TAXI/NCC is a permit category that is APPLIED FOR, not an automatic
 *     exemption. Required: "Libretto del veicolo", ID, self-certification
 *     Modulo 6.5, "Copia della licenza Taxi/NCC", and any rental/lease
 *     document.
 *   - For a licence issued outside Tuscany: a prepaid wallet is debited
 *     "1,00 euro" per entry and "Prima dell'ingresso in ZTL è necessario
 *     inviare un sms al numero 339 9903172" in the format
 *     "#targa#indirizzo#numero civico#motivazione dell'accesso", with the
 *     entry lasting at most "180 minuti".
 *
 * So an NCC licence by itself does NOT open the Florence ZTL. The city
 * issues a per-vehicle permit, and the permit still does not reach pedestrian
 * streets. This page says exactly that, and does NOT claim that our vehicles
 * hold Florence ZTL permits — the owner has confirmed NCC licensing, not
 * Florence ZTL registration. What it promises is that access is checked
 * against the address before booking, which is true and within our control.
 *
 * ## SCUDO VERDE — live from today
 *
 * OFFICIAL — SAS, /scudo-verde ("Ultimo aggiornamento: Mer, 25/11/2026"):
 *   - "il sistema di controllo e regolamentazione degli accessi", described
 *     as "una vera e propria cintura ambientale attorno alla città" and
 *     "individuata anche come Zona a Basse Emissioni (o anche Low Emission
 *     Zone - LEZ)".
 *   - Heading: "Veicoli sottoposti a divieto a partire dal 1° dicembre 2026".
 *     That is TODAY as this page is written.
 *   - "La ZSV è in vigore tutti i giorni della settimana (7 giorni su 7), 24
 *     ore su 24."
 *   - Banned cars (M1): petrol Euro 0-1, diesel Euro 0-1-2. Other categories
 *     listed separately.
 *   - "Tutti i veicoli non inclusi tra quelli della tabella, possono
 *     circolare."
 *   - Vehicles already holding a ZTL "Centro Storico" authorisation "NON sono
 *     tenuti a nessun adempimento in quanto la targa del veicolo è già
 *     registrata", and those permits "consentono l'accesso dei veicoli anche
 *     alla ZTL Scudo Verde".
 *   - Taxis and NCC are NOT mentioned anywhere on that page, so this page
 *     makes no claim about them in relation to Scudo Verde.
 *
 * This is unusually current and genuinely useful, which is why it earns a
 * section rather than a footnote.
 *
 * DELIBERATELY NOT PUBLISHED: any fare, ours or anyone else's; any journey
 * time; per-sector ZTL hours; summer night ZTL hours; any claim that our
 * vehicles are ZTL-registered in Florence; any Scudo Verde claim about taxis
 * or NCC. The ZTL disciplinare PDF timed out twice and was never read, so
 * nothing is attributed to it beyond its reference number.
 */

const CANONICAL = '/florence-private-taxi';

/**
 * Images.
 *
 * Encoded as WebP and sized to their actual slots, because nothing on
 * Cloudflare Workers optimises images at request time. The hero is the LCP
 * element, so it is held to roughly 200 KB at 1600px — a dark gradient covers
 * its left half, which is where quality loss would otherwise show. The second
 * image is below the fold and lazy-loaded by next/image's default.
 *
 * A third image, the Tuscan cypress road, is REUSED from the Pisa rebuild
 * rather than adding another download: it is already deployed and cached.
 *
 * Both new photographs are from Pexels, whose licence states they are "free
 * to use", that "Attribution is not required" and that "You can modify".
 * Both are verifiably Florence and not another Tuscan city: the first shows
 * Brunelleschi's dome, Giotto's campanile and Santa Croce above the Arno; the
 * second is the Ponte Vecchio with its overhanging shops and the Vasari
 * Corridor windows.
 */
const HERO_IMAGE = '/images/florence-arno-duomo.webp';
const HERO_ALT =
    'Florence seen across the Arno, with the terracotta dome of the cathedral and Giotto’s campanile rising over the rooftops, Santa Croce to the right and cars parked along the Lungarno';

const BRIDGE_IMAGE = '/images/florence-ponte-vecchio.webp';
const BRIDGE_ALT =
    'The Ponte Vecchio in Florence, its shuttered shops overhanging the Arno beneath the windows of the Vasari Corridor';

const TUSCANY_IMAGE = '/images/tuscany-cypress-road.jpg';
const TUSCANY_ALT =
    'Rolling Tuscan farmland with a pale road curving between lines of cypress trees towards a hilltop farmhouse';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20private%20taxi%20in%20Florence.';

export const metadata: Metadata = {
    // 67 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template. Primary keyword first; the CTA
    // carries "private driver", and "Book a Driver in Florence" is distinct
    // from every other page's CTA on this site.
    title: { absolute: 'Florence Private Taxi — Book a Driver | Italy Taxi Service' },
    description:
        'Private taxi and driver in Florence with English-speaking NCC drivers: airport transfers, ZTL hotel pickups, hourly hire, Tuscany day trips. Quoted per journey.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Florence Private Taxi — Book a Driver | Italy Taxi Service',
        description:
            'Private taxi and driver in Florence with English-speaking, NCC-licensed drivers: Florence and Pisa airport transfers, ZTL hotel access, hourly hire, Tuscany day trips.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── The five Florence restriction facts, each quoted from Servizi alla
      Strada. This table is the page's differentiator. ──────────────────── */

const ztlFacts = [
    {
        k: 'Monday to Friday',
        v: '07:30 – 20:00',
        n: 'The ZTL is closed to unauthorised vehicles across the historic centre.',
    },
    {
        k: 'Saturday',
        v: '07:30 – 16:00',
        n: 'Four hours shorter than weekdays. Widely reported wrongly as 20:00.',
    },
    {
        k: 'Sunday',
        v: 'Not stated',
        n: 'Servizi alla Strada lists active gates for Monday to Saturday only and gives no Sunday hours.',
    },
    {
        k: 'Summer nights',
        v: 'April – October',
        n: 'A separate night ZTL runs from the first Thursday of April to the first Sunday of October. Its hours are set each year by ordinance, so none is published here.',
    },
    {
        k: 'Pedestrian streets',
        v: 'No permit works',
        n: 'A ZTL permit "does not allow access to pedestrian areas or transit on bus lanes" — no vehicle, however licensed, may enter.',
    },
];

/* ── What Florence transfers are actually booked for. Every href came from
      the build manifest and was confirmed to resolve. ──────────────────── */

const services = [
    {
        key: 'airport',
        icon: Plane,
        title: 'Airport transfers',
        body: 'Florence Peretola (FLR) is small and close to the city; many visitors land at Pisa (PSA) instead and travel across. Both are regular journeys, and each airport has its own page with the arrivals detail.',
        links: [
            { label: 'Florence Airport transfers', href: '/airport/florence' },
            { label: 'Pisa Airport to Florence', href: '/route/pisa-airport-to-florence-taxi' },
            { label: 'Airport to the city centre', href: '/florence-transfer/florence-airport-to-florence-city-centre' },
        ],
    },
    {
        key: 'hotel',
        icon: Hotel,
        title: 'Hotel and address pickups',
        body: 'The part of a Florence booking that needs the most care, because a great many hotels sit inside the ZTL and some sit on streets no vehicle may enter at all. Send the street and number and the arrangement is confirmed before the day.',
        links: [
            { label: 'Airport to Hotel Bernini Palace', href: '/florence-transfer/florence-airport-to-hotel-bernini-palace' },
            { label: 'Airport to Santa Maria Novella', href: '/florence-transfer/florence-airport-to-santa-maria-novella-station' },
        ],
    },
    {
        key: 'hourly',
        icon: Hourglass,
        title: 'A car held by the hour',
        body: 'For a day with several stops rather than one destination. No hourly rate, minimum period or included distance is published, because those are settled when the journey is quoted.',
        links: [{ label: 'Hourly private transport', href: '/services/hourly-taxi' }],
    },
    {
        key: 'tuscany',
        icon: Grape,
        title: 'Tuscany beyond the city',
        body: 'Where a car stops being a convenience and becomes the only practical option. Chianti estates, hill towns and the Val d’Orcia have no useful public transport, and many addresses are at the end of an unmade road.',
        links: [
            { label: 'Chianti wine region', href: '/route/florence-to-chianti-wine-region-taxi' },
            { label: 'Antinori Chianti Classico', href: '/route/florence-to-antinori-chianti-classico-taxi' },
            { label: 'Val d’Orcia', href: '/route/florence-to-val-d-orcia-taxi' },
            { label: 'Siena', href: '/route/florence-to-siena-taxi' },
        ],
    },
];

const onward = [
    { name: 'Siena', href: '/route/florence-to-siena-taxi' },
    { name: 'Pisa', href: '/route/florence-to-pisa-taxi' },
    { name: 'Lucca', href: '/route/florence-to-lucca-taxi' },
    { name: 'San Gimignano', href: '/city/san-gimignano' },
    { name: 'The Mall outlet', href: '/route/florence-to-the-mall-outlet-taxi' },
    { name: 'Livorno', href: '/route/florence-to-livorno-taxi' },
    { name: 'Bologna', href: '/route/florence-to-bologna-taxi' },
    { name: 'Rome', href: '/route/florence-to-rome-taxi' },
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
    { icon: MapPin, label: 'Pickup and destination', body: 'The street and number. In Florence this decides whether a vehicle may legally reach the door.' },
    { icon: CalendarClock, label: 'Date and time', body: 'Which also determines whether the ZTL is active when you travel.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, so it actually fits.' },
    { icon: Car, label: 'Stops along the way', body: 'A winery or a hill town en route changes the journey and the quote.' },
    { icon: Hourglass, label: 'Time held', body: 'A car kept for part of the day is quoted differently from a single run.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ─────── */

const faqs = [
    {
        q: 'Can a private taxi drive into Florence’s ZTL?',
        a: 'Only with the right authorisation, and never into a pedestrian street. Florence’s restricted zone is enforced by camera and administered by Servizi alla Strada, which issues a Taxi/NCC permit that is applied for per vehicle — it is not something an NCC licence grants by itself. And the permit, in the city’s own words, "does not allow access to pedestrian areas or transit on bus lanes". So the real question is never whether a car can enter the zone; it is whether it can legally stop at your particular address, which is what we check when you send it.',
    },
    {
        q: 'What are Florence’s ZTL hours?',
        a: 'Servizi alla Strada gives the central zone as 07:30 to 20:00 Monday to Friday and 07:30 to 16:00 on Saturday. It lists active gates for Monday to Saturday only and states no Sunday hours. There is also a separate summer night ZTL running from the first Thursday of April to the first Sunday of October, whose hours are set each year by ordinance — so no night figure is published here. Note that Saturday is four hours shorter than a weekday, which is the detail most often reported wrongly.',
    },
    {
        q: 'What is the Scudo Verde, and does it affect my transfer?',
        a: 'It is a newer, larger scheme — the city calls it an access control system and an environmental belt around Florence, also designated a Low Emission Zone. New access and transit bans took effect on 1 December 2026, and unlike the ZTL it operates 24 hours a day, every day of the year. It bans older vehicles by emission class rather than restricting everyone: the city states that all vehicles not on its banned list may circulate. It does not mention taxis or NCC vehicles at all, so we make no claim about them in relation to it.',
    },
    {
        q: 'Can you collect me from my hotel inside the historic centre?',
        a: 'Send the hotel name with its street and number and we will tell you what is possible for that exact address before you book — including, where it applies, that the nearest legal stopping point is a short walk away. What we will not do is promise door access in advance for a city where some streets are closed to every vehicle regardless of permit.',
    },
    {
        q: 'How do I get from Florence Airport to the city?',
        a: 'Florence Peretola (FLR) is close to the city, and a private transfer takes you to the address rather than to a stop. Many visitors to Florence actually land at Pisa (PSA) instead, which is a longer road journey across Tuscany. Both can be requested — tell us the airport code on your ticket, the flight number and the date.',
        link: { text: 'Florence Airport transfers', href: '/airport/florence' },
    },
    {
        q: 'Can I hire a private driver in Florence by the hour?',
        a: 'Yes, hourly arrangements can be requested — a car and driver held for a block of time rather than a single run. It suits a day of several appointments, or a Tuscan itinerary with stops. We publish no hourly rate, minimum period or included distance, because those are settled when the journey is quoted.',
        link: { text: 'hourly private transport', href: '/services/hourly-taxi' },
    },
    {
        q: 'Can you take me to Chianti, Siena or the Val d’Orcia?',
        a: 'Yes, and this is where a car earns its cost rather than merely saving effort. Wine estates and countryside properties frequently have no public transport at all and sit at the end of unmade roads. Send the estate or property name with its full address, not just the nearest town.',
        link: { text: 'Chianti wine region transfers', href: '/route/florence-to-chianti-wine-region-taxi' },
    },
    {
        q: 'Can I arrange a journey with several stops?',
        a: 'Yes. Tell us every address you want to call at and roughly how long you expect to be at each, and the whole day is quoted as one journey. Adding stops later changes the booking details, which under our Terms can revise the price — so it is worth listing them at the request stage.',
    },
    {
        q: 'What waiting time is included if you collect me from a Florence hotel?',
        a: 'Fifteen minutes from the scheduled pickup time under our Terms — much shorter than the airport allowance, because there is no flight to track. Airport arrivals get 60 minutes from actual landing on international flights and 30 on domestic ones. If you have not appeared or made contact within the allowance, the driver may leave and the booking is treated as a no-show.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
    {
        q: 'How is the price calculated?',
        a: 'There is no price list — a short run from the airport and a day across the Chianti hills are not the same job. Each journey is quoted from its own details. Once you accept the quotation it is binding and all-inclusive under our Terms: tolls, road charges, fuel, parking and waiting within the complimentary period are inside it, and nothing is added at the end without your prior agreement.',
    },
    {
        q: 'How do I pay, and can I cancel?',
        a: 'Cash to the driver on the day is the standard default; card by secure online payment link and bank transfer for pre-approved advance bookings are also accepted. Each journey is quoted and invoiced on its own. Cancelling more than 24 hours before pickup is free with a full refund; inside that window the schedule in our Terms applies.',
    },
];

const relatedLinks = [
    { href: '/city/florence', label: 'Florence transfers', note: 'The city destination page' },
    { href: '/airport/florence', label: 'Florence Airport (FLR)', note: 'Peretola arrivals' },
    { href: '/route/pisa-airport-to-florence-taxi', label: 'Pisa Airport to Florence', note: 'The other way in' },
    { href: '/florence-transfer/florence-airport-to-uffizi-gallery', label: 'Airport to the Uffizi', note: 'Inside the ZTL' },
    { href: '/florence-transfer/florence-airport-to-ponte-vecchio', label: 'Airport to Ponte Vecchio', note: 'The riverfront' },
    { href: '/florence-transfer/florence-airport-to-castelfalfi', label: 'Airport to Castelfalfi', note: 'Countryside resort' },
    { href: '/route/florence-to-siena-taxi', label: 'Florence to Siena', note: 'Central Tuscany' },
    { href: '/route/florence-to-chianti-wine-region-taxi', label: 'Florence to Chianti', note: 'The wine country' },
    { href: '/route/florence-to-the-mall-outlet-taxi', label: 'Florence to The Mall', note: 'Designer outlet' },
    { href: '/route/florence-to-rome-taxi', label: 'Florence to Rome', note: 'South on the A1' },
    { href: '/city/siena', label: 'Siena transfers', note: 'The hill city' },
    { href: '/city/lucca', label: 'Lucca transfers', note: 'Inside the walls' },
    { href: '/services/private-tours', label: 'Private tours', note: 'Driver-led days out' },
    { href: '/tour/tuscany-wine-tour', label: 'Tuscany wine tour', note: 'The estates' },
    { href: '/blog/florence-airport-luggage-lounges', label: 'Luggage and lounges at FLR', note: 'Practical airport detail' },
];

export default function FlorencePrivateTaxiPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Florence Private Taxi and Chauffeur Service"
                description="Private taxi and driver service in Florence (Firenze), Tuscany, with NCC-licensed drivers — noleggio con conducente. Covers transfers from Florence Peretola Airport (FLR) and Pisa International Airport (PSA), hotel and address pickups within and around the Florence ZTL restricted traffic zone, hourly hire, and day journeys to Chianti, Siena, San Gimignano, Lucca and the Val d'Orcia. Each journey is quoted individually and the fare is binding and all-inclusive once accepted."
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
                            { name: 'Florence Private Taxi', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Firenze · NCC
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Florence Private Taxi and Driver Service
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Airport transfers, hotel pickups in the historic centre, a car held by
                            the hour, and day journeys out into Chianti and the Tuscan hills — with
                            English-speaking, NCC-licensed drivers and every journey quoted on its own details.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Florence has the strictest traffic restrictions of any Italian city we
                            work in, and most pages about it get the rules wrong. This one starts
                            with what the city actually publishes.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#florence-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Florence Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Ask About a Florence Address
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. The direct answer ─────────────────────────────────────── */}
            <section className="bg-gold/10 border-b border-gold/25 py-10">
                <div className="max-w-4xl mx-auto px-5">
                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-3">
                        The question everything turns on
                    </p>
                    <h2 className="text-navy font-montserrat text-xl md:text-2xl font-semibold leading-snug mb-4">
                        Can a private car reach my hotel inside Florence&apos;s ZTL?
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Sometimes — and it depends on the street, not on the company you book. The
                        city issues a Taxi/NCC permit that is applied for per vehicle; an NCC
                        licence does not grant entry by itself. And no permit of any kind opens a
                        pedestrian street: Servizi alla Strada states plainly that a ZTL permit
                        &ldquo;does not allow access to pedestrian areas&rdquo;. So the useful
                        answer comes from your exact address, which is why we check it before you
                        book rather than promising access in advance.
                    </p>
                </div>
            </section>

            {/* ── C. SIGNATURE: the restriction ledger ─────────────────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-12">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            What the city publishes
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Florence&apos;s restricted zone, as the city states it
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            Five facts from Servizi alla Strada, the body that administers Florence
                            ZTL permits for the Comune di Firenze. We have paraphrased nothing that
                            matters.
                        </p>
                    </div>

                    {/* Ledger: label / value / note, hairline rows */}
                    <div className="border-t border-white/15 mb-10">
                        {ztlFacts.map((f) => (
                            <div
                                key={f.k}
                                className="grid md:grid-cols-[13rem_11rem_1fr] gap-2 md:gap-8 py-6 border-b border-white/10 items-baseline"
                            >
                                <p className="text-white/50 text-[0.7rem] font-bold uppercase tracking-[0.22em]">{f.k}</p>
                                <p className="text-gold font-montserrat text-2xl font-semibold leading-none">{f.v}</p>
                                <p className="text-white/55 text-sm leading-relaxed">{f.n}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white/[0.05] border border-gold/30 rounded-2xl p-7">
                            <div className="flex items-center gap-3 mb-3">
                                <ShieldAlert className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-white font-bold">How an NCC vehicle gets in</h3>
                            </div>
                            <p className="text-white/70 text-sm leading-relaxed mb-4">
                                Not automatically. Servizi alla Strada runs Taxi/NCC as a permit
                                category that is applied for, with the vehicle registration
                                document and a copy of the Taxi/NCC licence among the papers
                                required. Where the licence was issued outside Tuscany, an entry
                                is debited from a prepaid account and an SMS giving the plate,
                                address and reason must be sent before entering, valid for a
                                limited window.
                            </p>
                            <p className="text-white/45 text-xs leading-relaxed">
                                Which is why this page does not sell you &ldquo;ZTL access&rdquo;
                                as a feature. It tells you what applies to your address and what
                                we can arrange for it.
                            </p>
                        </div>

                        <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-7">
                            <div className="flex items-center gap-3 mb-3">
                                <Footprints className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-white font-bold">Where no vehicle may go</h3>
                            </div>
                            <p className="text-white/70 text-sm leading-relaxed mb-4">
                                Pedestrian areas are a separate category from the ZTL, and a ZTL
                                permit does not reach them. If your address is on one, the nearest
                                legal stopping point is a short walk away — for us, for a taxi, and
                                for anyone else.
                            </p>
                            <p className="text-white/45 text-xs leading-relaxed">
                                Hours and zones are set by the Comune and do change; the source
                                page carries a 2023 revision date. Treat this as a guide and
                                Servizi alla Strada as the authority.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── D. Scudo Verde — live from today ─────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[1fr_0.85fr] gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/40 rounded-full px-4 py-1.5 mb-5">
                                <Leaf className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                                <span className="text-navy text-[0.7rem] font-bold uppercase tracking-[0.18em]">
                                    In force from 1 December 2026
                                </span>
                            </div>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Florence has a second scheme now: the Scudo Verde
                            </h2>
                            <div className="space-y-5 text-gray-600 leading-relaxed">
                                <p>
                                    The city describes it as an access control system and
                                    &ldquo;a real environmental belt around the city&rdquo;, also
                                    designated a Low Emission Zone. It is enforced by camera gates
                                    on a perimeter, and it is much larger than the ZTL.
                                </p>
                                <p>
                                    Two things make it different from the ZTL. It runs{' '}
                                    <strong className="text-navy">24 hours a day, every day of
                                    the year</strong> rather than to office hours. And it restricts
                                    by emission class rather than by permit: older petrol and
                                    diesel vehicles are banned outright, while the city states that
                                    all vehicles not on its list may circulate.
                                </p>
                                <p className="text-gray-500 text-sm">
                                    The city&apos;s Scudo Verde page does not mention taxis or NCC
                                    vehicles at all, so we make no claim about how it treats them.
                                    If you are driving yourself in Tuscany, it is worth checking
                                    your hire car&apos;s emission class before you arrive — this is
                                    new as of today.
                                </p>
                            </div>
                        </div>

                        <div>
                            <div className="relative aspect-[3/2] rounded-2xl overflow-hidden">
                                <Image
                                    src={BRIDGE_IMAGE}
                                    alt={BRIDGE_ALT}
                                    fill
                                    loading="lazy"
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 42vw"
                                />
                            </div>
                            <p className="text-gray-400 text-xs leading-relaxed mt-4">
                                The Ponte Vecchio. The streets around it are among those where the
                                question is not which permit you hold but whether any vehicle may
                                pass at all.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── E. What the service covers ───────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">What we are asked for</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Four kinds of Florence booking
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {services.map((s) => (
                            <div key={s.key} className="bg-white border border-gray-200 rounded-2xl p-7 md:p-8 flex flex-col hover:border-gold/50 transition">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="shrink-0 w-11 h-11 rounded-lg bg-navy grid place-items-center">
                                        <s.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                    </span>
                                    <h3 className="text-navy font-bold text-xl leading-tight">{s.title}</h3>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed mb-6">{s.body}</p>
                                <div className="mt-auto flex flex-wrap gap-2">
                                    {s.links.map((l) => (
                                        <Link
                                            key={l.href}
                                            href={l.href}
                                            className="inline-flex items-center gap-1.5 text-navy text-sm font-semibold border border-gray-200 rounded-full px-4 py-2 hover:border-gold hover:text-gold transition"
                                        >
                                            {l.label}
                                            <ChevronRight className="w-3.5 h-3.5" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── F. Out of the city ───────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[0.85fr_1fr] gap-12 items-center">
                        <div className="order-2 lg:order-1">
                            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                                <Image
                                    src={TUSCANY_IMAGE}
                                    alt={TUSCANY_ALT}
                                    fill
                                    loading="lazy"
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 42vw"
                                />
                            </div>
                        </div>

                        <div className="order-1 lg:order-2">
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Beyond Florence</p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Where the restrictions stop mattering
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                Outside the city the problem inverts. There are no gates and no
                                permits — there is simply no public transport worth the name, and
                                plenty of addresses sit at the end of a white road with no number
                                on the gate. Each of these has its own page.
                            </p>
                            <ul className="flex flex-wrap gap-2.5">
                                {onward.map((o) => (
                                    <li key={o.href}>
                                        <Link
                                            href={o.href}
                                            className="inline-flex items-center gap-1.5 text-navy text-sm font-semibold bg-[#F8F9FB] border border-gray-200 rounded-full px-4 py-2 hover:border-gold hover:text-gold transition"
                                        >
                                            {o.name}
                                            <ChevronRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-500 text-sm leading-relaxed mt-8">
                                No journey times appear on this page. Tuscan road times vary too
                                much with the season and the route to be worth publishing, and a
                                realistic one comes with your quotation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── G. Quotation and Terms ───────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Your quotation</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no published price list. Each journey is quoted on its own
                            details — and once you accept the quotation, it is binding.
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
                                From our published Terms. Four allowances, not one — and a hotel
                                pickup is the first row.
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
                                    <h3 className="text-navy font-bold text-sm">Paying, invoicing and cancelling</h3>
                                </div>
                                <ul className="space-y-2.5 mb-4">
                                    {[
                                        'Cash to the driver on the day — the standard default',
                                        'Card by secure online payment link',
                                        'Bank transfer for pre-approved advance bookings',
                                        'Each journey quoted and invoiced on its own',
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

            {/* ── H. Booking ───────────────────────────────────────────────── */}
            <section id="florence-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Florence Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing.
                        </p>

                        <div className="bg-gold/10 border border-gold/30 rounded-xl p-5 mb-9">
                            <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">
                                The detail that matters most in Florence
                            </p>
                            <p className="text-white/80 text-sm leading-relaxed">
                                Give the street and number, not just the hotel name or the
                                district. It is what lets us check the restrictions for your
                                address on your date and tell you where the car can stop before
                                you book rather than after.
                            </p>
                        </div>

                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location, with the full address.',
                                'Enter the destination, with the full address.',
                                'Add the travel date and time.',
                                'Tell us how many passengers and how much luggage.',
                                'Add your flight number if you are arriving by air.',
                                'List any stops, or say you want the car held by time.',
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
                        <BookingForm sourceName="Florence Private Taxi Page" />
                    </div>
                </div>
            </section>

            {/* ── I. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Florence Private Taxi — Frequently Asked Questions"
                badge="Florence transfer questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The airports, the individual journeys in and out of the city, and the
                        Tuscan destinations most often paired with a Florence stay.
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
