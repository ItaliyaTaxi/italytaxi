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
    Landmark, Church, Building2, Trees, Plane, Ship, Mountain, Car,
    TrainFront, Clock, Wallet, CreditCard, MapPin, Users, Luggage,
    CalendarClock, ChevronRight, MessageCircle, AlertTriangle, Hourglass,
} from 'lucide-react';

/**
 * /city/rome — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared city/[slug] template reading cityData.rome.
 * A static segment takes the URL over without adding one, exactly as
 * /city/taormina, /city/amalfi and /city/siena already do. Confirmed after
 * build via the prerender manifest's srcRoute.
 *
 * IMPORTANT: cityData.ts is NOT modified. The brief forbids it without
 * separate approval, and it is not necessary — once this override owns the
 * URL, the cityData.rome entry stops rendering anywhere. Its inaccurate
 * claims are therefore neutralised without touching shared data that other
 * city pages still read. The stale entry is left in place deliberately; if it
 * is ever cleaned up, that is a separate, approved change.
 *
 * ## GSC evidence (docs/, web search, last 3 months to 2026-11-01)
 *
 *   /city/rome        9 clicks   1,597 impressions   0.56% CTR   pos 20.57
 *
 * That matches the figure in the brief exactly; it was verified against the
 * export rather than taken on trust.
 *
 * Commercial Rome queries are weak and sit deep:
 *   "private taxi rome"     23 impressions   pos 25.96   1 click
 *   "taxi service roma"      1 impression    pos  3      1 click
 *   "corporate driver milan rome"  99 impr   pos 27.42   0 clicks
 *
 * Chauffeur and car-service demand in this export is overwhelmingly MILAN,
 * not Rome — "car service in milan italy" 295 impressions, "milan chauffeur
 * service" 255, "private chauffeur milan" 207, and so on. There is no Rome
 * equivalent in the data. So "Rome chauffeur service" is NOT treated as a
 * primary target here: the evidence does not support it, and inventing a
 * keyword strategy around it would be guesswork.
 *
 * Two real opportunities DO show up:
 *
 * 1. ZTL. This site already ranks for it:
 *      "rome restricted traffic zone"   4 impr   pos  5.50
 *      "ztl rome 2026"                  1 impr   pos  3
 *      "ztl rome"                      22 impr   pos 14.36
 *      "ztl italy"                    102 impr   pos 11.57
 *      "ztl zones italy"               58 impr   pos 10.55
 *    That is the strongest signal attached to Rome city intent, and the
 *    brief asks for ZTL accuracy anyway. It is therefore the page's
 *    signature section, built entirely from Roma Mobilità's own wording.
 *
 * 2. Rome taxi payment anxiety. Thirty-five query rows about whether Rome
 *    taxis take cards, totalling 4,259 impressions at positions 6-8 for 17
 *    clicks. That is informational blog intent, not this page's job, and it
 *    is NOT targeted here — but it justifies stating plainly how payment
 *    works for our own transfers, which the page does.
 *
 * The export caps at 1,000 rows, so absence never proves zero. Nothing above
 * was estimated.
 *
 * ## Claims dropped from cityData.rome
 *
 *   "Drop-off at Via Sacra — 2-min walk
 *     to main entrance"                 invented drop point and walk time
 *   "Nearest drop point at Via della
 *     Stamperia — 60 seconds on foot"   same
 *   "Drop-off at Piazza della Rotonda"  the Pantheon's piazza is pedestrian;
 *                                       this one is not merely unverified,
 *                                       it is wrong
 *   "Entrance on Viale dell'Uccelliera
 *     — direct drop, no parking stress" invented
 *   "Direct drop to Viale Vaticano
 *     entrance, with NCC licence for
 *     ZTL access"                       conflates a ZTL exemption with the
 *                                       right to stop at a given address
 *   "ZTL zones are active 6:30-23:00
 *     daily"                            WRONG — see the sources below
 *   "Allow 60 minutes of free waiting
 *     time after your flight lands"      the 60-minute allowance is an
 *                                       AIRPORT rule; this page is about
 *                                       hotel and address pickups, which get
 *                                       15 minutes under the same Terms
 *   "All Rome pickups include
 *     complimentary luggage assistance" luggage assistance is NOT provided
 *   "avoiding tourist bus congestion"   unsupported traffic claim
 *
 * Owner-confirmed and therefore stated: NCC licensing, individual quotes,
 * accepted quotes fixed under the Terms, availability subject to
 * availability. NOT claimed anywhere: 24/7, English-speaking drivers, a
 * Mercedes or any fleet composition, wifi or air conditioning, guaranteed
 * punctuality, guaranteed traffic avoidance, satisfaction percentages,
 * testimonials or ratings.
 *
 * ## ZTL — sources, and a correction worth recording
 *
 * OFFICIAL — Roma Mobilità, https://romamobilita.it/muoversi-a-roma/
 * ztl-in-centro/ ("Pubblicato il: 10/10/2023 - Aggiornato il: 28/07/2026"):
 *
 *   - "L'accesso alle 5 Zone a Traffico Limitato di Roma è riservato ai soli
 *     veicoli autorizzati" — access to Rome's five ZTLs is reserved to
 *     authorised vehicles.
 *   - ZTL Centro Storico DIURNA: "6.30-18.00" "da lunedì a venerdì (esclusi
 *     i festivi)" and "14.00-18.00" "il sabato (esclusi i festivi)".
 *   - ZTL Centro Storico NOTTURNA: "23.00-3.00" "venerdì e sabato (esclusi i
 *     festivi)", and "nel mese di agosto la ZTL notturna non è attiva".
 *   - ZTL Tridente (A1): "6.30-19.00" Mon-Fri, "10.00-19.00" Saturday.
 *   - ZTL Trastevere: day "dalle 6.30 alle 10.00" Mon-Sat; night "dalle
 *     21.30 alle 3.00" Fri/Sat, and "da maggio a ottobre è attiva anche il
 *     mercoledì e il giovedì".
 *   - ZTL notturna San Lorenzo: "dalle 21.30 alle 3.00" Fri/Sat, also
 *     Wed/Thu May-October.
 *   - ZTL notturna Testaccio: "dalle 23.00 alle 3.00" Fri/Sat; not active in
 *     August.
 *   - EXEMPTIONS, listed under every one of those zones: "le categorie di
 *     legge, i taxi, le auto a noleggio con conducente (NCC);" — legal
 *     categories, taxis and NCC cars.
 *
 * So the old "6:30-23:00 daily" was wrong in both directions: the daytime
 * zone closes at 18:00 on weekdays and does not run all day Saturday, and
 * there is a SEPARATE night zone the old copy did not mention at all.
 *
 * The NCC exemption, by contrast, turns out to be supported — the official
 * page lists NCC among the exempt categories for all five zones, and states
 * no additional per-vehicle permit for them. An earlier pass of this research
 * concluded the opposite from a different Roma Mobilità page; that conclusion
 * was wrong and is recorded here so it is not "corrected" back.
 *
 * WHAT THE EXEMPTION DOES NOT COVER — this distinction is the whole point of
 * the access section. Pedestrianised streets are governed separately, by
 * https://romamobilita.it/muoversi-a-roma/pedonalizzazioni/ ("Aggiornato il:
 * 09/10/2024", so possibly dated):
 *   - Via dei Fori Imperiali, largo Corrado Ricci to piazza Venezia:
 *     "divieto di transito eccetto Trasporto Pubblico di Linea (mezzi Atac),
 *     taxi, NCC, autovetture con permesso invalidi" — NCC permitted.
 *   - The same street, "intero tratto PEDONALIZZATO nelle domeniche e nei
 *     giorni festivi e l'ultimo sabato di ogni mese" — closed to all.
 *   - Via del Corso (largo Goldoni to via delle Convertite): "è stato
 *     interamente pedonalizzato" — fully pedestrianised.
 *   - Via Appia Antica, Sundays and holidays: "dalle 9 alle 18 è vietata la
 *     circolazione dei veicoli a motore", and the exceptions list taxis but
 *     NOT NCC.
 *
 * That last one matters: there is at least one documented case where taxis
 * may pass and NCC cars may not. So a ZTL exemption is emphatically not a
 * universal pass, and the page must not imply it is.
 *
 * DELIBERATELY NOT PUBLISHED: any fare, ours or anyone else's; any journey
 * time; any specific drop-off point for any landmark; and a Roma Mobilità
 * night-ZTL notice valid only 10-11 October 2026, which has expired.
 */

const CANONICAL = '/city/rome';

/**
 * Hero image.
 *
 * The shared template drew its hero from page-data.ts, which points Rome at a
 * remote images.unsplash.com URL — a third-party hotlink rather than a file
 * this project controls. The brief also flags a sunset-over-hills image
 * beside the booking form as not meaningfully Rome. Neither is used here.
 *
 * The replacement is from Pexels, whose licence states the photos are "free
 * to use", that "Attribution is not required" and that "You can modify".
 * Resized and re-encoded locally, because nothing on Cloudflare Workers
 * optimises images at request time.
 *
 * It is verifiably Rome and nowhere else: the Colosseum at dusk, framed by a
 * stone pine, with the road running past its base. No recognisable faces in
 * the foreground.
 */
const HERO_IMAGE = '/images/rome-colosseum-dusk.jpg';
const HERO_ALT =
    'The Colosseum in Rome at dusk, framed by a stone pine, with the road running past its base and the sun low behind it';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20private%20transfer%20in%20Rome.';

export const metadata: Metadata = {
    // 68 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    // Primary keyword first; the CTA carries both secondary intents ("taxi"
    // and "driver"), which the GSC data shows as separate query shapes. The
    // phrasing is distinct from every airport page's CTA.
    title: { absolute: 'Rome Private Transfers — Book a Taxi or Driver | Italy Taxi Service' },
    description:
        'Private transfers and taxi service across Rome — hotels, landmarks, neighbourhoods and journeys onward across Italy. Every journey is quoted individually.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Rome Private Transfers — Book a Taxi or Driver | Italy Taxi Service',
        description:
            'Private transfers within Rome and from Rome across Italy, with NCC-licensed drivers. Hotel pickups, landmark journeys, multiple stops and onward routes.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE: Rome by district. Every href came from the build manifest
      and was confirmed to resolve. Where a landmark has no dedicated page it
      is named without a link rather than invented into one. ─────────────── */

const districts = [
    {
        key: 'ancient',
        icon: Landmark,
        name: 'Ancient Rome',
        area: 'Colosseo · Fori · Celio · Aventino',
        body:
            'The archaeological core. Much of it sits inside the Centro Storico ZTL, and Via dei Fori Imperiali has its own rules on Sundays and holidays — so the practical question is not whether we can drive here, but exactly where the car can stop on the day you travel.',
        links: [
            { label: 'Colosseum transfers', href: '/attraction-transfer/colosseum-taxi-transfer' },
        ],
        also: 'Roman Forum, Palatine, Circus Maximus, Baths of Caracalla',
    },
    {
        key: 'centro',
        icon: Building2,
        name: 'The historic centre',
        area: 'Trevi · Pantheon · Navona · Tridente',
        body:
            'The densest part of the city and the one with the most restrictions layered on top of each other — a daytime ZTL, a separate Tridente zone with longer hours, a night zone at weekends, and streets that are pedestrian outright. Hotel addresses here need checking individually.',
        links: [
            { label: 'Trevi Fountain transfers', href: '/attraction-transfer/trevi-fountain-taxi-transfer' },
            { label: 'Pantheon transfers', href: '/attraction-transfer/pantheon-taxi-transfer' },
        ],
        also: 'Piazza Navona, Spanish Steps, Campo de’ Fiori, Via del Corso',
    },
    {
        key: 'vatican',
        icon: Church,
        name: 'Vatican and western Rome',
        area: 'Vaticano · Prati · Borgo',
        body:
            'Across the Tiber, and a different city for traffic purposes. The Vatican is a separate state with its own entrances, and the streets around St Peter’s are busy enough that the drop-off point is worth agreeing in advance rather than on arrival.',
        links: [
            { label: 'Vatican Museums transfers', href: '/attraction-transfer/vatican-museums-taxi-transfer' },
            { label: 'Rome to the Vatican', href: '/route/rome-to-vatican-taxi' },
        ],
        also: 'St Peter’s Square, Castel Sant’Angelo, Prati',
    },
    {
        key: 'other',
        icon: Trees,
        name: 'The rest of the city',
        area: 'Trastevere · Termini · EUR · Borghese',
        body:
            'Trastevere has its own ZTL, including a weekend night zone that is extended on some weekdays in summer. Termini, EUR and the districts beyond the walls are ordinary roads by comparison, which is often exactly why people stay there.',
        links: [],
        also: 'Villa Borghese, Monti, Testaccio, San Lorenzo, EUR, Termini',
    },
];

/* ── ZTL, straight from Roma Mobilità. Hours are quoted, not paraphrased. ─ */

const ztlZones = [
    {
        zone: 'Centro Storico',
        day: '06:30–18:00 Mon–Fri · 14:00–18:00 Sat',
        night: '23:00–03:00 Fri & Sat',
        note: 'Public holidays excluded. The night zone is not active in August.',
    },
    {
        zone: 'Tridente (A1)',
        day: '06:30–19:00 Mon–Fri · 10:00–19:00 Sat',
        night: '—',
        note: 'Public holidays excluded. Longer daytime hours than the Centro Storico.',
    },
    {
        zone: 'Trastevere',
        day: '06:30–10:00 Mon–Sat',
        night: '21:30–03:00 Fri & Sat',
        note: 'From May to October the night zone also runs on Wednesdays and Thursdays.',
    },
    {
        zone: 'San Lorenzo',
        day: '—',
        night: '21:30–03:00 Fri & Sat',
        note: 'Night only. Also Wednesdays and Thursdays from May to October.',
    },
    {
        zone: 'Testaccio',
        day: '—',
        night: '23:00–03:00 Fri & Sat',
        note: 'Night only. Public holidays excluded, and not active in August.',
    },
];

/* ── Journeys from Rome, grouped by the kind of trip. ─────────────────── */

const onwardGroups = [
    {
        icon: Mountain,
        heading: 'South, to Campania',
        blurb: 'The long runs down the A1, usually booked as one leg of a longer holiday.',
        items: [
            { name: 'Naples', href: '/route/rome-to-naples-taxi' },
            { name: 'Pompeii', href: '/route/rome-to-pompeii-taxi' },
            { name: 'Sorrento', href: '/route/rome-to-sorrento-taxi' },
            { name: 'Amalfi', href: '/route/rome-to-amalfi-taxi' },
            { name: 'Positano', href: '/route/rome-to-positano-taxi' },
        ],
    },
    {
        icon: Landmark,
        heading: 'North, to Tuscany and Umbria',
        blurb: 'Hill towns and cities that are awkward to reach by train with luggage.',
        items: [
            { name: 'Florence', href: '/route/rome-to-florence-taxi' },
            { name: 'Siena', href: '/route/rome-to-siena-taxi' },
            { name: 'Orvieto', href: '/route/rome-to-orvieto-taxi' },
            { name: 'Assisi', href: '/route/rome-to-assisi-taxi' },
            { name: 'Perugia', href: '/route/rome-to-perugia-taxi' },
        ],
    },
    {
        icon: Ship,
        heading: 'The coast and the day trips',
        blurb: 'Shorter journeys out of the city, including the cruise port.',
        items: [
            { name: 'Civitavecchia cruise port', href: '/route/rome-to-civitavecchia-taxi' },
            { name: 'Tivoli', href: '/route/rome-to-tivoli-taxi' },
            { name: 'Castel Gandolfo', href: '/route/rome-to-castel-gandolfo-taxi' },
            { name: 'Castel Romano outlet', href: '/route/rome-to-castel-romano-outlet-taxi' },
        ],
    },
];

/* ── Transport comparison. No fares, ours or anyone else's. ───────────── */

const transportOptions = [
    {
        icon: TrainFront,
        name: 'Metro, bus and tram',
        detail:
            'Rome’s public network is cheap and reaches most of the city, and for a single traveller moving between well-connected points it is often the sensible answer.',
        warn: 'It runs fixed routes to fixed stops, which is the catch in a city where the address you want is frequently down a lane the network does not serve. Stations are also sparse in parts of the historic centre precisely because of what is underneath it.',
        suits: 'Solo travellers, light luggage, flexible timing, destinations near a station.',
    },
    {
        icon: Car,
        name: 'Official Rome taxi',
        detail:
            'Licensed white taxis work from ranks and by phone, on the municipal tariff. They are exempt from the ZTLs in the same breath as NCC cars in the city’s own rules.',
        warn: 'You take what is at the rank when you get there, the fare runs on the meter unless a fixed tariff applies, and nothing is arranged in advance. We publish no taxi fares here; those are the municipality’s to set.',
        suits: 'Short hops, spontaneous journeys, when a rank is nearby.',
    },
    {
        icon: Plane,
        name: 'Pre-booked private transfer',
        detail:
            'Arranged in advance for a named passenger, with the vehicle matched to your group and luggage, a price agreed before you travel, and the access situation at your address checked as part of the booking rather than discovered at the kerb.',
        warn: 'It is not the cheapest way to cross Rome and we will not pretend it is. It is worth it when the journey has moving parts — several of you, luggage, a restricted address, a fixed appointment, or more than one stop.',
        suits: 'Groups and families, hotel pickups, multi-stop days, business appointments, onward journeys out of Rome.',
    },
];

/* ── Terms-backed. Note the hotel allowance, which is the one that applies
      to most journeys on this page. ───────────────────────────────────── */

const waitingPolicy = [
    { k: 'Hotel or address pickups', v: '15 minutes from the scheduled time', emphasis: true },
    { k: 'Train station pickups', v: '60 minutes from your train’s arrival' },
    { k: 'International flights', v: '60 minutes from actual landing time' },
    { k: 'Domestic flights', v: '30 minutes from actual landing time' },
];

const quoteIncludes = [
    'Motorway tolls and road charges',
    'Fuel and parking',
    'Waiting time within the complimentary period',
    'No charge added at the end without prior agreement',
];

const quoteFactors = [
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses. In Rome this is what decides where a vehicle may legally stop.' },
    { icon: CalendarClock, label: 'Date and time', body: 'Which also determines which restrictions are active that day.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, so it actually fits.' },
    { icon: Car, label: 'Stops along the way', body: 'A second or third address changes the journey and the quote.' },
    { icon: Hourglass, label: 'Time-based arrangements', body: 'A car held for part of a day is quoted differently from a point-to-point run.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ─────── */

const faqs = [
    {
        q: 'Can I book a private transfer anywhere in Rome?',
        a: 'Journeys can be requested to and from any address in Rome, subject to availability. What varies is where the vehicle can physically and legally stop. Much of the centre sits inside a restricted zone and some streets are pedestrian outright, so send the full address and the drop-off point is agreed with you as part of the quotation rather than guessed at on the day.',
    },
    {
        q: 'Can NCC vehicles enter Rome’s ZTL areas?',
        a: 'Yes, for the five ZTLs. Roma Mobilità, the city’s mobility agency, lists the exempt categories for each zone as "le categorie di legge, i taxi, le auto a noleggio con conducente (NCC)" — legal categories, taxis, and noleggio con conducente cars. All our drivers hold NCC licences. But a ZTL exemption is not a universal pass: pedestrianised streets are governed by separate rules, and there is at least one documented case — Via Appia Antica on Sundays and holidays — where taxis are excepted and NCC cars are not. Access depends on the specific street, the day and the hour.',
    },
    {
        q: 'What are Rome’s ZTL hours?',
        a: 'They differ by zone and by day, and there are separate night zones at weekends — so a single figure would be wrong. Roma Mobilità gives the Centro Storico as 06:30 to 18:00 Monday to Friday and 14:00 to 18:00 on Saturday, excluding public holidays, plus a night zone from 23:00 to 03:00 on Friday and Saturday that is not active in August. The Tridente, Trastevere, San Lorenzo and Testaccio zones each have their own hours. The table on this page sets them out, and Roma Mobilità is the authority if they change.',
    },
    {
        q: 'How do I confirm a pickup point in a restricted area?',
        a: 'Send the exact address when you request the quote — the street and number, and the hotel or building name if there is one. Access is checked against that address, the date and the time, and the arrangement is confirmed with you before the day. Where a vehicle genuinely cannot reach the door, you are told the nearest point it can reach before you book, not after.',
    },
    {
        q: 'Can I request a pickup from my hotel in Rome?',
        a: 'Yes, that is the most common booking on this page. Give the hotel name and its full address, and note that the complimentary waiting allowance for a hotel or address pickup is 15 minutes from the agreed time under our Terms — much shorter than the airport allowance, because there is no flight to track. Be downstairs and ready.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
    {
        q: 'Can I arrange a journey with several stops?',
        a: 'Yes. Tell us every address you want to call at and roughly how long you expect to be at each, and the whole thing is quoted as one journey. It is worth doing this at the request stage: adding stops afterwards changes the booking details, which under our Terms can revise the price.',
    },
    {
        q: 'Can I request a private driver by the hour?',
        a: 'Hourly arrangements can be requested — a car held for a block of time rather than a single point-to-point run. There is a separate page for it. We publish no hourly rate, no minimum period and no included distance here, because those are set when the journey is quoted rather than from a list.',
        link: { text: 'hourly private transport', href: '/services/hourly-taxi' },
    },
    {
        q: 'Can I book a transfer from Rome to Florence, Naples or the Amalfi Coast?',
        a: 'Yes, and each of those has its own page with the detail of the journey. They are long road trips rather than city transfers, so ask as far ahead as you can and send the full destination address.',
        link: { text: 'Rome to Florence', href: '/route/rome-to-florence-taxi' },
    },
    {
        q: 'How do I book a transfer from Fiumicino or Ciampino Airport?',
        a: 'Through the pages written for them, which cover the terminals, the meeting arrangements and the waiting allowances that apply to flights. This page is about journeys within Rome and journeys starting in the city; the airports work differently enough to deserve their own.',
        link: { text: 'Fiumicino Airport transfers', href: '/airport/rome-fiumicino' },
    },
    {
        q: 'How is a Rome private transfer quote calculated?',
        a: 'From the pickup and destination addresses, the date and time, the number of passengers, the luggage, any stops and any particular vehicle requirement. There is no price list. Once you accept the quotation it is fixed and all-inclusive under our Terms — covering tolls, road charges, fuel, parking and waiting within the complimentary period, with nothing added at the end without your prior agreement.',
    },
    {
        q: 'How do I pay, and can I cancel?',
        a: 'Cash to the driver on the day is the standard default; card by secure online payment link and bank transfer for pre-approved advance bookings are also accepted. Cancelling more than 24 hours before pickup is free with a full refund; inside that window the schedule in our Terms applies.',
        link: { text: 'cancellation schedule', href: '/terms-and-conditions' },
    },
];

const relatedLinks = [
    { href: '/airport/rome-fiumicino', label: 'Fiumicino Airport transfers', note: 'FCO — terminals and arrivals' },
    { href: '/airport/rome-ciampino', label: 'Ciampino Airport transfers', note: 'CIA — the second airport' },
    { href: '/rome-airport-transfer', label: 'Rome airport transfers', note: 'Comparing the two airports' },
    { href: '/attraction-transfer/colosseum-taxi-transfer', label: 'Colosseum', note: 'Ancient Rome' },
    { href: '/attraction-transfer/vatican-museums-taxi-transfer', label: 'Vatican Museums', note: 'Across the Tiber' },
    { href: '/attraction-transfer/trevi-fountain-taxi-transfer', label: 'Trevi Fountain', note: 'In the historic centre' },
    { href: '/attraction-transfer/pantheon-taxi-transfer', label: 'Pantheon', note: 'A pedestrian piazza' },
    { href: '/route/rome-to-civitavecchia-taxi', label: 'Rome to Civitavecchia', note: 'The cruise port' },
    { href: '/route/rome-to-naples-taxi', label: 'Rome to Naples', note: 'South on the A1' },
    { href: '/route/rome-to-florence-taxi', label: 'Rome to Florence', note: 'North to Tuscany' },
    { href: '/services/hourly-taxi', label: 'Hourly private transport', note: 'A car held by time' },
    { href: '/services/private-tours', label: 'Private tours', note: 'Driver-led days out' },
    { href: '/blog/getting-around-rome-taxi-and-transportation-guide', label: 'Getting around Rome', note: 'Transport explained' },
    { href: '/blog/where-to-stay-in-rome-neighbourhoods', label: 'Where to stay in Rome', note: 'District by district' },
    { href: '/blog/first-time-in-rome-guide', label: 'First time in Rome', note: 'Background reading' },
];

export default function RomeCityPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Rome Private Transfers and Taxi Service"
                description="Private transfer and taxi service within Rome and for journeys starting from Rome, including hotel and address pickups, journeys between districts and landmarks, multi-stop itineraries, hourly arrangements on request, and onward routes to Naples, Florence, Civitavecchia and other Italian destinations. All drivers hold NCC licences. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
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
                            { name: 'Cities', item: '/city' },
                            { name: 'Rome', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Rome · Private transport
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service in Rome
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Journeys between Rome hotels, landmarks and neighbourhoods, days with
                            several stops, and onward trips across Italy — with NCC-licensed
                            drivers and every journey quoted on its own details.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            In Rome the hard part is rarely the distance. It is whether a car can
                            legally stop where you are going, on the day you are going. This page
                            is organised around that.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#rome-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Rome Private Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Ask About an Address in Rome
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. The direct answer ─────────────────────────────────────── */}
            <section className="bg-gold/10 border-b border-gold/25 py-10">
                <div className="max-w-4xl mx-auto px-5">
                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-3">
                        The question that decides everything
                    </p>
                    <h2 className="text-navy font-montserrat text-xl md:text-2xl font-semibold leading-snug mb-4">
                        Can a private car actually reach my address in Rome?
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Usually, and more often than a private car could. Roma Mobilità lists
                        NCC-licensed vehicles among the categories exempt from Rome&apos;s five
                        restricted traffic zones, and all our drivers hold NCC licences. What that
                        exemption does not do is open pedestrian streets, which are closed to
                        traffic under separate rules. So the answer depends on the exact street,
                        the day and the hour — which is why we check it against your address when
                        we quote, rather than promising it in advance.
                    </p>
                </div>
            </section>

            {/* ── C. SIGNATURE: Rome by district ───────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">The city, by district</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four Romes, and they do not behave the same way
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Where you are staying changes the journey more than how far you are
                            going. These are the four parts of the city most of our Rome bookings
                            involve, and what is worth knowing about each before you request a
                            quote.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {districts.map((d) => (
                            <div key={d.key} className="border border-gray-200 rounded-2xl p-7 md:p-8 hover:border-gold/50 transition flex flex-col">
                                <div className="flex items-start gap-4 mb-4">
                                    <span className="shrink-0 w-11 h-11 rounded-lg bg-navy grid place-items-center">
                                        <d.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <h3 className="text-navy font-bold text-xl leading-tight">{d.name}</h3>
                                        <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.18em] mt-1">{d.area}</p>
                                    </div>
                                </div>

                                <p className="text-gray-600 text-sm leading-relaxed mb-5">{d.body}</p>

                                <p className="text-gray-400 text-xs leading-relaxed mb-5">
                                    <span className="font-semibold text-gray-500">Also in this area:</span> {d.also}
                                </p>

                                {d.links.length > 0 && (
                                    <div className="mt-auto flex flex-wrap gap-2 pt-2">
                                        {d.links.map((l) => (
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
                                )}
                            </div>
                        ))}
                    </div>

                    <p className="text-gray-500 text-sm mt-12 leading-relaxed max-w-3xl">
                        No specific drop-off point is named for any landmark on this page. The
                        previous version of it promised things like a two-minute walk from Via
                        Sacra and a drop at Piazza della Rotonda — the latter being a pedestrian
                        square. Where a car can stop depends on the day and the restrictions in
                        force, so it is confirmed with your booking instead.
                    </p>
                </div>
            </section>

            {/* ── D. ZTL — the differentiator, officially sourced ──────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-12">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Restricted access</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Rome&apos;s ZTL, accurately
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            Rome has five restricted traffic zones, each with its own hours, and
                            several of them have a separate night zone at weekends. The figures
                            below are Roma Mobilità&apos;s, from its own ZTL page.
                        </p>
                    </div>

                    <div className="overflow-x-auto mb-8">
                        <table className="w-full min-w-[640px] text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/15">
                                    <th className="py-3 pr-4 text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em]">Zone</th>
                                    <th className="py-3 pr-4 text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em]">Daytime</th>
                                    <th className="py-3 pr-4 text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em]">Night</th>
                                    <th className="py-3 text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em]">Notes</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ztlZones.map((z) => (
                                    <tr key={z.zone} className="border-b border-white/10 align-top">
                                        <td className="py-4 pr-4 text-white font-semibold text-sm whitespace-nowrap">{z.zone}</td>
                                        <td className="py-4 pr-4 text-white/75 text-sm">{z.day}</td>
                                        <td className="py-4 pr-4 text-white/75 text-sm whitespace-nowrap">{z.night}</td>
                                        <td className="py-4 text-white/45 text-xs leading-relaxed">{z.note}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white/[0.05] border border-gold/30 rounded-2xl p-7">
                            <h3 className="text-white font-bold mb-3">What the NCC exemption covers</h3>
                            <p className="text-white/70 text-sm leading-relaxed mb-4">
                                Roma Mobilità lists the exempt categories for each of those five
                                zones as &ldquo;le categorie di legge, i taxi, le auto a noleggio
                                con conducente (NCC)&rdquo; — legal categories, taxis, and
                                noleggio con conducente cars. All our drivers hold NCC licences,
                                so the zones themselves are not the obstacle they are for a hire
                                car.
                            </p>
                            <p className="text-white/45 text-xs leading-relaxed">
                                Source: Roma Mobilità, ZTL in Centro, last updated 28 July 2026.
                            </p>
                        </div>

                        <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-7">
                            <div className="flex items-center gap-3 mb-3">
                                <AlertTriangle className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-white font-bold">What it does not cover</h3>
                            </div>
                            <p className="text-white/70 text-sm leading-relaxed mb-4">
                                Pedestrianised streets are a separate matter with their own rules.
                                Via del Corso is pedestrianised along part of its length. Via dei
                                Fori Imperiali is closed to everything on Sundays, public holidays
                                and the last Saturday of each month. And on Via Appia Antica on
                                Sundays and holidays the exemptions list taxis but not NCC cars.
                            </p>
                            <p className="text-white/45 text-xs leading-relaxed">
                                So an exemption from a zone is not a pass to every street in it.
                                Send the exact address and the day, and the access is checked
                                before you book.
                            </p>
                        </div>
                    </div>

                    <p className="text-white/35 text-xs leading-relaxed mt-8 max-w-3xl">
                        Zones and hours are set by Roma Capitale and do change — the pedestrian
                        street rules above were last revised in October 2024. Treat this as a guide
                        and Roma Mobilità as the authority. We check the position for your journey
                        at the time you book it.
                    </p>
                </div>
            </section>

            {/* ── E. What it is useful for ─────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">When it is worth it</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Three ways across Rome, honestly compared
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            A private transfer is not the cheapest way to move around Rome and it
                            is not always the fastest — in the centre at the wrong hour, very
                            little is fast. It earns its place when the journey has moving parts.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {transportOptions.map((o) => (
                            <div key={o.name} className="grid md:grid-cols-[auto_1fr_1fr] gap-5 md:gap-8 items-start bg-white rounded-xl p-6 md:p-7 border border-gray-100">
                                <div className="w-11 h-11 rounded-lg bg-navy grid place-items-center shrink-0">
                                    <o.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="text-navy font-bold mb-2">{o.name}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{o.detail}</p>
                                    <p className="mt-3 flex gap-2 text-[0.8rem] leading-relaxed text-navy bg-gold/15 border border-gold/30 rounded-lg p-3">
                                        <AlertTriangle className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>{o.warn}</span>
                                    </p>
                                </div>
                                <div className="md:border-l md:border-gray-200 md:pl-8">
                                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">Best when</p>
                                    <p className="text-gray-600 text-sm leading-relaxed">{o.suits}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mt-10">
                        <div className="bg-white rounded-xl p-7 border border-gray-100">
                            <div className="flex items-center gap-3 mb-3">
                                <Hourglass className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-navy font-bold">A car held by the hour</h3>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                If your day is several places rather than one, a car held for a
                                block of time can be requested instead of a point-to-point
                                transfer. No hourly rate, minimum period or included distance is
                                published here — those are settled when the journey is quoted.
                            </p>
                            <Link href="/services/hourly-taxi" className="text-navy text-sm font-semibold hover:text-gold transition inline-flex items-center gap-1">
                                Hourly private transport
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="bg-white rounded-xl p-7 border border-gray-100">
                            <div className="flex items-center gap-3 mb-3">
                                <Plane className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-navy font-bold">Arriving by air?</h3>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                Airport journeys work differently enough — terminals, flight
                                tracking, longer waiting allowances — that they have their own
                                pages rather than a paragraph on this one.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { l: 'Fiumicino (FCO)', h: '/airport/rome-fiumicino' },
                                    { l: 'Ciampino (CIA)', h: '/airport/rome-ciampino' },
                                    { l: 'Comparing the two', h: '/rome-airport-transfer' },
                                ].map((x) => (
                                    <Link key={x.h} href={x.h} className="inline-flex items-center gap-1.5 text-navy text-sm font-semibold border border-gray-200 rounded-full px-4 py-2 hover:border-gold hover:text-gold transition">
                                        {x.l}
                                        <ChevronRight className="w-3.5 h-3.5" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── F. Journeys from Rome ────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Leaving the city</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Journeys that start in Rome
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {onwardGroups.map((g) => (
                            <div key={g.heading}>
                                <div className="flex items-center gap-3 mb-3">
                                    <g.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-lg">{g.heading}</h3>
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6">{g.blurb}</p>
                                <ul className="space-y-3">
                                    {g.items.map((it) => (
                                        <li key={it.href} className="border-l-2 border-gray-200 pl-4">
                                            <Link href={it.href} className="text-navy font-semibold text-[0.95rem] hover:text-gold transition inline-flex items-center gap-1">
                                                {it.name}
                                                <ChevronRight className="w-3.5 h-3.5" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <p className="text-gray-500 text-sm mt-12 leading-relaxed max-w-3xl">
                        Each of those has its own page covering the journey properly. No journey
                        times are given here, and none is guaranteed to be available — like every
                        booking, an onward journey is subject to availability and confirmed when
                        it is quoted.
                    </p>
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
                            details — and once you accept the quotation, it is fixed.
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
                                From our published Terms. The allowance depends on the kind of
                                pickup — and for most journeys on this page it is the first row.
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
                                    <h3 className="text-navy font-bold text-sm">Paying, and changing your mind</h3>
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

            {/* ── H. Booking ───────────────────────────────────────────────── */}
            <section id="rome-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Rome Private Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing.
                        </p>

                        <div className="bg-gold/10 border border-gold/30 rounded-xl p-5 mb-9">
                            <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">
                                The detail that matters most in Rome
                            </p>
                            <p className="text-white/80 text-sm leading-relaxed">
                                Give the street and number, not just the district or the landmark.
                                It is what lets us check the access restrictions for your address
                                on your date, and tell you where the car can stop before you book
                                rather than after.
                            </p>
                        </div>

                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location, with the full address.',
                                'Enter the destination, with the full address.',
                                'Add the travel date and time.',
                                'Tell us how many passengers and how much luggage.',
                                'List any extra stops you want along the way.',
                                'Say if you would rather hold the car for a block of time.',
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
                        <BookingForm sourceName="Rome City Page" />
                    </div>
                </div>
            </section>

            {/* ── I. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Rome Private Transfers — Frequently Asked Questions"
                badge="Rome transfer questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The airports, the individual landmarks and journeys, and the guides that
                        cover Rome in more depth than a transfer page should.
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
