import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import ServiceSchema from '@/components/ServiceSchema';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import { itHreflangFor } from '@/lib/i18n/page-registry';
import {
    Plane, PlaneLanding, Train, Bus, Car, ChevronRight, MessageCircle, MapPin,
    Clock, AlertCircle, Users, Baby, Dog, Receipt, ShieldCheck, Luggage,
    Briefcase, Compass, ThumbsDown, ThumbsUp,
} from 'lucide-react';

/**
 * /services/airport-transfers — national airport-transfer hub, rebuilt.
 *
 * ## What this page is for, and what it must not become
 *
 * It is the national gateway: help a traveller understand, compare, choose and
 * request a private airport transfer anywhere in Italy. It is NOT an airport
 * page, a route page, a city page or a travel guide, and it deliberately does
 * not reproduce their content:
 *
 *   /airport/<slug>      own airport-specific intent (19 of them exist)
 *   /route/<a>-to-<b>    own individual journey intent
 *   /city/<slug>         own destination and local-taxi intent
 *   /rome-airport-transfer  owns Rome airport intent AND carries the only
 *                           owner-authorised published rates
 *   /blog/*              own detailed comparison and planning intent
 *
 * This page links to them rather than repeating them.
 *
 * ## Research used
 *
 * docs/airport_page_research.md (62KB, 2,355 lines, supplied 2026-12-02).
 * It captures nine Google SERPs with AI Overviews, local packs, organic
 * results and related searches:
 *
 *   1. private airport transfers in Italy
 *   2. airport transfers Italy
 *   3. Italy airport transfer service
 *   4. Italy airport taxi
 *   5. how much does an airport transfer cost in Italy
 *   6. private airport transfer Italy to hotel
 *   7. airport transfer Italy for families
 *   8. best way to get from Italian airports to city centres
 *   9. are private airport transfers in Italy worth it
 *
 * THE FINDING THAT SHAPED THE PAGE: italytaxiservice.com is already cited in
 * THREE of those nine AI Overviews — for "families", for "best way to get
 * from Italian airports to city centres" (under Milan Malpensa), and for "are
 * private airport transfers worth it". Every one of those citations points at
 * a BLOG post, never at a commercial page. Google already treats this site as
 * a credible source on exactly the comparison questions a transfer buyer
 * asks; it just has no commercial page worth citing.
 *
 * So this page is built to be that page. Its spine is the honest
 * when-it-is-and-is-not-worth-it framework, because that is the question the
 * AI Overviews are actually answering and the one our own blog is already
 * cited for.
 *
 * People Also Ask, captured for query 2 and answered in the FAQs:
 *   - How can I book a private transfer in Italy?
 *   - Does Italy use Uber or taxi?
 *   - What is the best way of transportation in Italy?
 *   - How much is a taxi from airport to Rome?
 *
 * Related searches, used for entity and phrasing coverage, not stuffed:
 *   Transfer service Italy · Best transfer company in italy · Best private
 *   transfer service in italy · Private transfers in Italy · Italy Limousine ·
 *   Book taxi Italy · Taxi Italy price · Italy Uber · Best taxi app in Italy
 *
 * WHAT THE RESEARCH DOES NOT ESTABLISH, and is therefore not claimed: search
 * volume, keyword difficulty, our own rankings, competitor traffic, and
 * whether any named competitor "ranks top 10" beyond the ordered organic list
 * the capture shows. Semrush rank/traffic columns appear in the capture but
 * are third-party estimates for the competitor domains, not evidence about us.
 *
 * ## What the old page was publishing
 *
 * This is the worst accuracy state of any page examined in this programme.
 * Live before this rebuild:
 *
 *   THREE FABRICATED TESTIMONIALS with invented names, flags, 5-star ratings
 *   and dates — "Michael B. United States", "Sophie T. United Kingdom",
 *   "Jean-Pierre D. France". Invented reviews are never acceptable, and real
 *   reviews live on Trustpilot.
 *
 *   NINE UNAUTHORISED PRICES: pricing tiers From €45 / €75 / €99 and route
 *   rows From €45 / €35 / €75 / €55 / €35 / €40. The owner has authorised
 *   published rates for Rome airport journeys (from €85) and Civitavecchia
 *   (from €190) ONLY. The page's "Rome Fiumicino → Rome City Centre, From
 *   €45" was therefore not merely unauthorised but roughly HALF the owner's
 *   actual rate, live on the site. All of them are removed; none is replaced
 *   with a national figure, because no national figure is authorised. The
 *   page explains the quotation instead and links to the Rome page where the
 *   authorised rates are published.
 *
 *   "24/7 service" in the meta description — the owner has confirmed this is
 *   false; availability depends on availability.
 *
 *   "Prices are 100% fixed from the moment of booking", "There is absolutely
 *   no penalty for flight delays", "Your driver will be there whenever your
 *   aircraft lands", "guaranteed availability", "we almost certainly cover
 *   it", "complimentary Wi-Fi on request" — unsupported, and the delay ones
 *   contradict the no-show rule in our own Terms §5.
 *
 *   A named-sign driver "positioned at the designated meeting points in the
 *   international arrivals terminal" of named airports — an operational
 *   claim about specific terminals that nothing supports.
 *
 * ## Claims that ARE supported, and why
 *
 * Owner-confirmed 2026-11-30 and 2026-12-01: NCC licensing, meet and greet,
 * flight tracking, child seats, pets, invoices and receipts, the driver's
 * number supplied the day before, and — newly confirmed 2026-12-01 —
 * Mercedes vehicles (E-Class, V-Class, Sprinter) with BMW in some areas, and
 * English-speaking drivers. Those last two had been stripped from earlier
 * rebuilds as unverified; they are legitimate and are used here.
 *
 * Terms & Conditions, checked directly at /terms-and-conditions on
 * 2026-12-02 rather than taken from the brief:
 *   §3  accepted quotes are fixed and all-inclusive, covering tolls, road
 *       charges, fuel, parking and waiting within the grace period; no
 *       additional charge without prior agreement; cash, Visa/Mastercard by
 *       secure link, or bank transfer for pre-approved advance bookings; a
 *       disclosed surcharge may apply on Italian public holidays, for
 *       journeys commencing 22:00–06:00, and on 24–26 Dec, 31 Dec and 1 Jan.
 *   §4  cancellation schedule; under 6 hours or no-show is 100% of the fare.
 *   §5  60 minutes complimentary waiting from actual landing on international
 *       arrivals, 30 on domestic, 60 at train stations, 15 at hotel/address
 *       pickups; if the passenger has not appeared or made contact within the
 *       applicable period the driver may leave and it is treated as a no-show.
 *   §6  "Child seats are available free of charge on request" — verbatim, so
 *       the free child-seat claim IS supported and is kept.
 *
 * NOT found anywhere in the Terms and therefore NOT claimed: Wi-Fi,
 * refreshments, luggage assistance, airport parking permits, universal ZTL
 * permits, guaranteed response times, instant confirmation.
 *
 * ## Deliberately absent
 *
 * Any price. Any journey time or distance for a specific airport — those
 * belong on the airport and route pages, which publish what they can support.
 * Any competitor fare from the research capture. Any review, rating or
 * testimonial.
 */

const CANONICAL = '/services/airport-transfers';

/**
 * Images. Both from Pexels, whose licence states the photos are "free to
 * use", that "Attribution is not required" and that "You can modify". Both
 * were opened and checked before use, resized and re-encoded locally with
 * sharp (WebP and MozJPEG compared, smaller kept) because nothing on
 * Cloudflare Workers optimises images at request time.
 *
 *   italy-motorway-roma-ancona.webp  1600×900  30KB  (hero / LCP)
 *   milan-malpensa-apron.webp        1000×667  50KB
 *
 * The hero replaces /images/hero.png, which was 564KB — a 534KB reduction on
 * the LCP element alone. It is an Italian motorway gantry reading E45 ROMA /
 * A14 ANCONA, which is unmistakably Italy, is on-concept for a national road
 * network, and carries no risk of being read as a particular airport.
 *
 * The second image genuinely is Milan Malpensa — the airstairs in it are
 * lettered "Milano Malpensa" — so it is captioned as Malpensa and nothing
 * else. Neither image is presented as our vehicle, driver or premises.
 */
const HERO_IMAGE = '/images/italy-motorway-roma-ancona.webp';
const HERO_ALT =
    'An Italian motorway gantry sign against a clear sky reading E45 Roma, A14 Ancona and Mirabilandia, with a slip-road arrow';

const APRON_IMAGE = '/images/milan-malpensa-apron.webp';
const APRON_ALT =
    'Aircraft and ground equipment on a wet apron at Milan Malpensa on a grey morning, with a set of airstairs lettered Milano Malpensa';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20an%20airport%20transfer%20in%20Italy.';

export const metadata: Metadata = {
    // 64 characters. The old description led with "fixed-price", "English-
    // speaking" and "24/7 service"; 24/7 is false and is gone. Primary
    // keyword first, then the scale fact that actually differentiates a
    // national hub, then the brand.
    title: 'Airport Transfers in Italy | Private Taxi Service',
    description:
        'Private airport transfers across Italy — 19 airports from Malpensa to Catania, NCC-licensed drivers, meet and greet, flight tracking. Each journey quoted individually.',
    alternates: {
        canonical: CANONICAL,
        languages: itHreflangFor(CANONICAL),
    },
    openGraph: {
        title: 'Airport Transfers in Italy | Private Taxi Service',
        description:
            'Private transfers to and from 19 Italian airports — Rome, Milan, Venice, Florence, Naples, Pisa, Bologna, Sicily and Sardinia. Quoted per journey.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE: the Italy airport network, north to south ───────────────────
   Every airport below has a page on this site, and every slug was checked
   against the build manifest. IATA codes and official names come from
   page-data.ts, which is the same source the airport pages themselves use,
   so the two cannot drift.

   Ordered geographically rather than by size, because the question a
   traveller is actually asking is "which airport am I landing at, and where
   does it sit". No journey times or distances appear here — those belong to
   the individual airport pages, which publish only what they can support. */

const network: { region: string; blurb: string; airports: { code: string; name: string; city: string; href: string }[] }[] = [
    {
        region: 'The north',
        blurb: 'Lombardy, Piedmont, Liguria and the Veneto — the lakes, the Alps and the Dolomites behind them.',
        airports: [
            { code: 'MXP', name: 'Milan Malpensa', city: 'Milan', href: '/airport/milan-malpensa' },
            { code: 'LIN', name: 'Milan Linate', city: 'Milan', href: '/airport/milan-linate' },
            { code: 'BGY', name: 'Milan Bergamo (Orio al Serio)', city: 'Milan / Bergamo', href: '/airport/bergamo' },
            { code: 'TRN', name: 'Turin Caselle', city: 'Turin', href: '/airport/turin' },
            { code: 'GOA', name: 'Genoa Cristoforo Colombo', city: 'Genoa', href: '/airport/genoa' },
            { code: 'VCE', name: 'Venice Marco Polo', city: 'Venice', href: '/airport/venice' },
            { code: 'TSF', name: 'Treviso Antonio Canova', city: 'Treviso / Venice', href: '/airport/treviso' },
            { code: 'VRN', name: 'Verona Villafranca', city: 'Verona', href: '/airport/verona' },
        ],
    },
    {
        region: 'The centre',
        blurb: 'Emilia-Romagna, Tuscany and Lazio — Bologna, the Tuscan hill towns, Florence and Rome.',
        airports: [
            { code: 'BLQ', name: 'Bologna Guglielmo Marconi', city: 'Bologna', href: '/airport/bologna-marconi' },
            { code: 'FLR', name: 'Florence Peretola', city: 'Florence', href: '/airport/florence' },
            { code: 'PSA', name: 'Pisa International', city: 'Pisa', href: '/airport/pisa' },
            { code: 'FCO', name: 'Rome Fiumicino', city: 'Rome', href: '/airport/rome-fiumicino' },
            { code: 'CIA', name: 'Rome Ciampino', city: 'Rome', href: '/airport/rome-ciampino' },
        ],
    },
    {
        region: 'The south',
        blurb: 'Campania and Puglia — Naples, the Amalfi Coast, Sorrento and the heel of the country.',
        airports: [
            { code: 'NAP', name: 'Naples Capodichino', city: 'Naples', href: '/airport/naples' },
            { code: 'BRI', name: 'Bari Karol Wojtyła', city: 'Bari', href: '/airport/bari' },
        ],
    },
    {
        region: 'The islands',
        blurb: 'Sicily and Sardinia, where the distances are longest and the public network thins out fastest.',
        airports: [
            { code: 'PMO', name: 'Palermo Falcone Borsellino', city: 'Palermo', href: '/airport/palermo' },
            { code: 'CTA', name: 'Catania Fontanarossa', city: 'Catania', href: '/airport/catania-fontanarossa' },
            { code: 'OLB', name: 'Olbia Costa Smeralda', city: 'Olbia', href: '/airport/olbia' },
            { code: 'CAG', name: 'Cagliari Elmas', city: 'Cagliari', href: '/airport/cagliari' },
        ],
    },
];

/* ── The decision framework. This is the page's spine, and it is deliberately
      two-sided: the research shows Google's AI Overview for "are private
      airport transfers in Italy worth it" answering the question honestly in
      both directions, and our own blog is already cited in it. A commercial
      page that only argues one side cannot be the better answer. ───────── */

const worthIt = [
    { t: 'You are landing late at night or very early', b: 'Airport rail links and coaches stop. Rank taxis can thin out. A confirmed car for a 01:00 landing removes a real problem rather than an imagined one.' },
    { t: 'There are four or more of you', b: 'One vehicle quoted as a whole is usually the point at which the comparison stops being close, because public transport is priced per person and a van is not.' },
    { t: 'You have serious luggage', b: 'Cases, a pushchair, ski bags, golf clubs, a cello. Changing trains with them is the part people underestimate.' },
    { t: 'Your destination is genuinely awkward', b: 'The Amalfi Coast, a hill town, a cruise port, a villa down an unmade road, or a hotel inside a ZTL. These are the journeys with no clean public answer.' },
];

const notWorthIt = [
    { t: 'You are one or two people going into a major city', b: 'A direct airport train is usually faster and much cheaper. Rome\'s Leonardo Express, the Malpensa Express and Milan\'s M4 metro from Linate all do the job well.' },
    { t: 'The official taxi has a fixed city fare', b: 'Rome Fiumicino and Ciampino both have municipal fixed fares into central Rome. For a short hop with light bags, joining the rank is simpler and you do not need to book.' },
    { t: 'You want maximum flexibility on the day', b: 'If you have not decided when you are leaving or where you are going, a metered taxi or a train ticket bought on the spot suits you better than a pre-booked car.' },
    { t: 'Your plans are likely to change', b: 'A booking has a cancellation schedule. If the trip is still fluid, wait until it is not.' },
];

const comparison = [
    { icon: Train, mode: 'Airport train', good: 'Usually the fastest and cheapest way into a major city centre where a direct link exists.', limit: 'Takes you to one station, not your address, and stops running at night. Luggage and changes are on you.' },
    { icon: Bus, mode: 'Shuttle bus or coach', good: 'The cheapest option on most routes, and it reaches some places the train does not.', limit: 'Slowest, traffic-dependent, fixed stops, and limited hold space when a flight lands full.' },
    { icon: Car, mode: 'Official taxi', good: 'No booking needed, available at the rank, and some airports have a published fixed fare into the centre.', limit: 'Fixed fares usually cover a defined central zone only — outside it the meter runs. Queues build when several flights land together.' },
    { icon: ShieldCheck, mode: 'Private transfer', good: 'Door to door, one vehicle for the party, the figure agreed before you travel, and the driver already tracking your flight.', limit: 'Has to be arranged in advance, and for one person travelling light into a well-connected city it is rarely the cheapest.' },
];

const travellers = [
    { icon: Baby, t: 'Families', b: 'Child seats are provided free of charge on request, as our Terms set out — tell us each child\'s age so the right seat is fitted before the car leaves. Italian law requires an appropriate restraint. Pushchairs and a van rather than a car are usually the real decision.' },
    { icon: Users, t: 'Groups', b: 'Up to eight passengers travel in one vehicle. Beyond that we arrange additional vehicles and quote the party together rather than splitting it across bookings.' },
    { icon: Briefcase, t: 'Business travellers', b: 'Invoices and receipts are provided on request and issued per transfer, which is normally what expense systems need. Say if the invoice must be made out to a company.' },
    { icon: Dog, t: 'Travelling with a pet', b: 'Pets are allowed. Tell us what is travelling and whether it will be in a carrier, so the right vehicle is assigned.' },
    { icon: Luggage, t: 'Heavy or unusual luggage', b: 'Give the case count, not just the passenger count, and flag anything oversized. That is what decides car versus van more often than the number of people does.' },
    { icon: MapPin, t: 'Hotels inside a ZTL', b: 'Most Italian historic centres are limited-traffic zones and the rules differ by comune. We check access for your exact address when the booking is confirmed; where a vehicle cannot legally enter, the drop-off is the nearest permitted point.' },
];

const faqs = [
    {
        q: 'How can I book a private transfer in Italy?',
        a: 'Send us the airport, the full destination address, your travel date and time, your flight number, how many passengers and how much luggage, plus anything else that matters — a child seat, a pet, extra stops. We reply with a quote for that specific journey. Nothing is booked until you accept it, and you then receive a written confirmation with the meeting arrangement. An enquiry is not yet a booking.',
    },
    {
        q: 'How much does an airport transfer cost in Italy?',
        a: 'It depends on the airport, the destination, the size of the vehicle and the time of day, so we quote each journey on its own details rather than publishing a national price list. What we can tell you is what the figure includes: once you accept a quote it is fixed and all-inclusive, covering motorway tolls, road charges, fuel, parking and the complimentary waiting period, with nothing added afterwards without your agreement. Published starting rates do exist for Rome airport journeys.',
        link: { text: 'Published starting rates do exist for Rome airport journeys', href: '/rome-airport-transfer' },
    },
    {
        q: 'Which Italian airports do you cover?',
        a: 'Nineteen have their own page on this site: Milan Malpensa (MXP), Milan Linate (LIN), Milan Bergamo (BGY), Turin (TRN), Genoa (GOA), Venice Marco Polo (VCE), Treviso (TSF), Verona (VRN), Bologna (BLQ), Florence (FLR), Pisa (PSA), Rome Fiumicino (FCO), Rome Ciampino (CIA), Naples (NAP), Bari (BRI), Palermo (PMO), Catania (CTA), Olbia (OLB) and Cagliari (CAG). If you are flying into a smaller regional airport, ask — but we would rather confirm it for your date than promise it in general.',
    },
    {
        q: 'Are private airport transfers in Italy worth it?',
        a: 'Honestly, not always. They earn their place when you are landing late at night, travelling as a group of four or more, carrying serious luggage, or heading somewhere awkward like the Amalfi Coast, a hill town, a cruise port or a hotel inside a limited-traffic zone. For one or two people with light bags arriving in daylight in a well-connected city, a direct airport train or an official taxi is usually faster, cheaper or both. We would rather you booked the right thing than the expensive thing.',
    },
    {
        q: 'Does Italy use Uber, or taxis?',
        a: 'Both exist but they are not the same as in many other countries. Uber in Italy operates mainly as Uber Black, a licensed NCC service rather than the ride-share model familiar elsewhere, and it is available in a limited number of cities. Official taxis are the white metered cars at ranks, licensed by each comune. A pre-booked private transfer is a third category — NCC, noleggio con conducente — which is the licence class our drivers hold and the one that covers a journey arranged in advance.',
    },
    {
        q: 'Where will I meet my driver?',
        a: 'With a meet and greet at arrivals, at a point confirmed to you in writing before you travel. We confirm it per booking rather than publishing one spot for every airport, because terminals differ and some are being rebuilt — Catania and Palermo both have works running through 2026. You are also given the driver\'s own number the day before you travel, so if you cannot see him you can contact him directly rather than waiting and hoping.',
    },
    {
        q: 'What happens if my flight is delayed?',
        a: 'Flights are tracked and the pickup is re-timed against the actual landing rather than the schedule, at no extra charge. Our Terms include 60 minutes of complimentary waiting from landing on international arrivals and 30 minutes on domestic ones. The other half of that rule matters too: if you have not appeared or made contact within the applicable period, the driver may leave and the booking is treated as a no-show with the full fare charged. Save the driver\'s number and message us if you are held up.',
        link: { text: 'Our Terms', href: '/terms-and-conditions' },
    },
    {
        q: 'What vehicles do you use, and will my luggage fit?',
        a: 'Mercedes vehicles — E-Class saloons, V-Class vans and Sprinters — with BMW in some areas. A car suits up to three passengers with three bags; a van takes up to seven passengers with up to ten bags, or eight passengers with up to ten bags. Beyond eight we arrange additional vehicles. Tell us the suitcase count as well as the passenger count when you ask, because that is usually what decides it.',
    },
    {
        q: 'Do your drivers speak English?',
        a: 'Yes, English-speaking drivers are available. All drivers hold NCC licences — noleggio con conducente, the Italian category for pre-booked private hire, which is the correct licence for a journey arranged in advance rather than hailed at a rank.',
    },
    {
        q: 'Can I book a return transfer at the same time?',
        a: 'Yes, and it is usually worth doing. Send both legs in the same enquiry with the departure date, time and flight number for the return, and both are quoted together. Each journey is still quoted and invoiced on its own.',
    },
    {
        q: 'How do I pay, and can I cancel?',
        a: 'Cash to the driver on the day is the standard default. Credit and debit cards (Visa and Mastercard) are taken through a secure online payment link, and bank transfer is available for pre-approved advance bookings. Cancelling more than 24 hours before pickup is free with a full refund; inside six hours, or a no-show, is charged in full. The full schedule is in our terms and conditions.',
        link: { text: 'terms and conditions', href: '/terms-and-conditions' },
    },
];

const relatedLinks = [
    { href: '/rome-airport-transfer', label: 'Rome airport transfers', note: 'Fiumicino and Ciampino, with published starting rates.' },
    { href: '/airport', label: 'All airport pages', note: 'The full index of airports we cover.' },
    { href: '/services/cruise-port-transfers', label: 'Cruise port transfers', note: 'Civitavecchia, Naples, Venice and the other ports.' },
    { href: '/services/city-to-city', label: 'City-to-city transfers', note: 'Rome to Florence, Milan to Lake Como and similar journeys.' },
    { href: '/services/hotel-transfers', label: 'Hotel transfers', note: 'Door-to-door journeys to and from your accommodation.' },
    { href: '/services/business-taxi', label: 'Business and executive travel', note: 'Corporate journeys, with invoices issued per transfer.' },
    { href: '/blog/fiumicino-or-ciampino-which-airport', label: 'Fiumicino or Ciampino?', note: 'Which Rome airport actually suits your trip.' },
    { href: '/blog/pisa-vs-florence-airport', label: 'Pisa or Florence airport?', note: 'The same question for Tuscany.' },
    { href: '/blog/getting-around-rome-taxi-and-transportation-guide', label: 'Getting around Rome', note: 'How the city\'s transport actually fits together.' },
];

export default function AirportTransfersPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Private Airport Transfers in Italy"
                description="Pre-booked private airport transfer and chauffeur service across Italy, covering nineteen airports including Rome Fiumicino (FCO), Rome Ciampino (CIA), Milan Malpensa (MXP), Milan Linate (LIN), Milan Bergamo (BGY), Venice Marco Polo (VCE), Treviso (TSF), Verona (VRN), Turin (TRN), Genoa (GOA), Bologna (BLQ), Florence (FLR), Pisa (PSA), Naples (NAP), Bari (BRI), Palermo (PMO), Catania (CTA), Olbia (OLB) and Cagliari (CAG). Drivers are NCC-licensed and English-speaking, arrivals are met at the terminal and flights are tracked. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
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
                            { name: 'Services', item: '/services' },
                            { name: 'Airport Transfers', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            19 Italian airports · one arrangement
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Private Airport Transfers Across Italy
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            A pre-booked car or van from any major Italian airport to your address
                            &mdash; met at arrivals, flight tracked, and the fare agreed in writing
                            before you travel.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            This page will also tell you when a transfer is the wrong choice. For one
                            person with a cabin bag landing at Fiumicino in daylight, the train is
                            usually better &mdash; and we would rather say so.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#transfer-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="#airport-network"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <Compass className="w-4 h-4" />
                                Find Your Airport
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. Answer-first intro ───────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-4xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                        What a private airport transfer in Italy actually is
                    </h2>
                    <p className="text-gray-700 text-lg leading-relaxed mb-5">
                        A journey arranged before you fly, between an Italian airport and a specific
                        address, in a vehicle reserved for your party alone. It is not a taxi you
                        hail and not a shared shuttle. In Italy it is a regulated category of its
                        own &mdash; <strong className="text-navy">NCC</strong>, noleggio con
                        conducente, the licence class for pre-booked private hire, which is what
                        our drivers hold.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-5">
                        The practical difference from a rank taxi is that everything is settled
                        beforehand: the vehicle size for your passengers and luggage, the figure
                        you will pay, the destination address, and a driver who already has your
                        flight number and is tracking it. The practical difference from a train or
                        coach is that it goes to your door rather than to a station.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        Whether that is worth paying for depends entirely on your trip, which is
                        the next section.
                    </p>
                </div>
            </section>

            {/* ── C. SIGNATURE: the honest decision ────────────────────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-3xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Before you book anything
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            When a private transfer is worth it &mdash; and when it is not
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            We sell one of the options on this page. That is not a reason to pretend
                            it suits every trip, and the honest answer is that often it does not.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-6">
                        <div className="bg-emerald-500/[0.07] border border-emerald-400/25 rounded-2xl p-8">
                            <div className="flex items-center gap-2.5 mb-6">
                                <ThumbsUp className="w-5 h-5 text-emerald-300" />
                                <h3 className="text-white font-bold text-lg">Book one when&hellip;</h3>
                            </div>
                            <ul className="space-y-5">
                                {worthIt.map((x) => (
                                    <li key={x.t}>
                                        <p className="text-white font-semibold mb-1.5">{x.t}</p>
                                        <p className="text-white/55 text-[0.93rem] leading-relaxed">{x.b}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8">
                            <div className="flex items-center gap-2.5 mb-6">
                                <ThumbsDown className="w-5 h-5 text-amber-300" />
                                <h3 className="text-white font-bold text-lg">Take the train or a taxi when&hellip;</h3>
                            </div>
                            <ul className="space-y-5">
                                {notWorthIt.map((x) => (
                                    <li key={x.t}>
                                        <p className="text-white font-semibold mb-1.5">{x.t}</p>
                                        <p className="text-white/55 text-[0.93rem] leading-relaxed">{x.b}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── D. The airport network ──────────────────────────────────── */}
            <section id="airport-network" className="bg-[#F8F9FB] py-20 md:py-28 scroll-mt-20">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-end mb-14">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                The network
                            </p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                                Nineteen airports, north to south
                            </h2>
                            <p className="text-gray-600 leading-relaxed">
                                Each has its own page with what actually matters there &mdash; the
                                terminal arrangement, how the public network performs, and where the
                                journeys go. Distances and journey times live on those pages, because
                                they differ too much to generalise here.
                            </p>
                        </div>
                        <div className="relative aspect-[3/2] rounded-2xl overflow-hidden">
                            <Image src={APRON_IMAGE} alt={APRON_ALT} fill loading="lazy" className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
                        </div>
                    </div>

                    <div className="space-y-5">
                        {network.map((r) => (
                            <div key={r.region} className="bg-white rounded-2xl border border-gray-100 p-7">
                                <div className="grid lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] gap-6">
                                    <div>
                                        <h3 className="text-navy font-montserrat text-xl font-semibold mb-2">{r.region}</h3>
                                        <p className="text-gray-500 text-[0.9rem] leading-relaxed">{r.blurb}</p>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-2.5">
                                        {r.airports.map((a) => (
                                            <Link
                                                key={a.code}
                                                href={a.href}
                                                className="group flex items-center gap-3 rounded-xl border border-gray-100 px-4 py-3 hover:border-gold/60 hover:bg-gold/[0.04] transition"
                                            >
                                                <span className="font-mono text-[0.72rem] font-bold tracking-wider text-navy bg-gold/15 rounded px-2 py-1 shrink-0">
                                                    {a.code}
                                                </span>
                                                <span className="min-w-0">
                                                    <span className="block text-navy font-semibold text-[0.9rem] leading-tight truncate group-hover:text-gold transition">{a.name}</span>
                                                    <span className="block text-gray-400 text-xs">{a.city}</span>
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── E. Transport comparison ─────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-3xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Four ways out of an Italian airport
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What each one is genuinely good at
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            No fares here. Public transport fares belong to their operators and change;
                            ours are quoted per journey. What does not change is what each option is
                            structurally good and bad at.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                        {comparison.map((c) => {
                            const Icon = c.icon;
                            return (
                                <div key={c.mode} className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                                            <Icon className="w-5 h-5 text-gold" />
                                        </div>
                                        <h3 className="text-navy font-bold text-lg">{c.mode}</h3>
                                    </div>
                                    <p className="text-gray-600 text-[0.93rem] leading-relaxed mb-4">{c.good}</p>
                                    <div className="flex gap-2.5 pt-4 border-t border-gray-200/70">
                                        <AlertCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                                        <p className="text-gray-500 text-[0.88rem] leading-relaxed">{c.limit}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── F. Who it suits ─────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-3xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Tell us who is travelling
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            The details that change the answer
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {travellers.map((x) => {
                            const Icon = x.icon;
                            return (
                                <div key={x.t} className="bg-white rounded-xl p-7 border border-gray-100">
                                    <div className="w-11 h-11 rounded-lg bg-navy/5 flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5 text-navy" />
                                    </div>
                                    <h3 className="text-navy font-bold text-[1.05rem] mb-3">{x.t}</h3>
                                    <p className="text-gray-600 text-[0.93rem] leading-relaxed">{x.b}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── G. Booking, quoting, waiting ────────────────────────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid lg:grid-cols-2 gap-14">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                How a quote works
                            </p>
                            <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Quoted per journey, fixed once you accept
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-8">
                                There is no national price list on this page, because an airport run
                                into a city and a cross-country drive to a villa are not the same job.
                                What our Terms do commit to is what the figure contains.
                            </p>
                            <div className="space-y-4">
                                {[
                                    { icon: Plane, t: 'You send the details', b: 'Airport, destination address, date and time, flight number, passengers, luggage, and anything else that matters. An enquiry is not a booking.' },
                                    { icon: Receipt, t: 'We quote that journey', b: 'In writing. Accepting it fixes the figure — motorway tolls, road charges, fuel, parking and the complimentary waiting are all inside it.' },
                                    { icon: ShieldCheck, t: 'Nothing appears later', b: 'No additional charge without your prior agreement. Holiday and 22:00–06:00 surcharges, where they apply, are disclosed when you are quoted.' },
                                ].map((x) => {
                                    const Icon = x.icon;
                                    return (
                                        <div key={x.t} className="bg-white/[0.04] border border-white/10 rounded-xl p-5 flex gap-4">
                                            <Icon className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                            <div>
                                                <h3 className="text-white font-bold text-[0.98rem] mb-1.5">{x.t}</h3>
                                                <p className="text-white/55 text-[0.9rem] leading-relaxed">{x.b}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                Delays and waiting
                            </p>
                            <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                What happens when the flight is late
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-6">
                                Your flight is tracked and the pickup is re-timed to the actual
                                landing at no charge. The complimentary waiting in our Terms is not
                                one number &mdash; it depends what you are arriving on.
                            </p>
                            <div className="rounded-xl border border-white/10 overflow-hidden mb-6">
                                {[
                                    ['International flight arrivals', '60 min from actual landing'],
                                    ['Domestic flight arrivals', '30 min from actual landing'],
                                    ['Train station pickups', '60 min from train arrival'],
                                    ['Hotel or address pickups', '15 min from scheduled time'],
                                ].map(([k, v], i) => (
                                    <div key={k} className={`flex flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-4 ${i % 2 === 0 ? 'bg-white/[0.04]' : ''} ${i > 0 ? 'border-t border-white/[0.07]' : ''}`}>
                                        <span className="text-white/70 text-[0.93rem]">{k}</span>
                                        <span className="text-white font-semibold text-[0.93rem]">{v}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="bg-amber-500/10 border border-amber-400/25 rounded-xl p-5 flex gap-3">
                                <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                                <p className="text-white/70 text-[0.92rem] leading-relaxed">
                                    <strong className="text-amber-200">The other half of the rule.</strong>{' '}
                                    If you have not appeared or made contact within the applicable
                                    period, the driver may leave and the booking is treated as a
                                    no-show with the full fare charged. You get the driver&rsquo;s
                                    number the day before precisely so that never needs to happen.
                                </p>
                            </div>
                            <div className="mt-6 flex flex-wrap gap-4">
                                <Link href="/terms-and-conditions" className="inline-flex items-center gap-2 text-gold font-semibold hover:underline">
                                    Read the full terms
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/70 font-semibold hover:text-white transition">
                                    <MessageCircle className="w-4 h-4" />
                                    Ask a question on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── H. Quote ─────────────────────────────────────────────────── */}
            <section id="transfer-quote" className="bg-[#F8F9FB] py-20 md:py-28 scroll-mt-20">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                Request a quote
                            </p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                                Send the journey, not just the airport
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                The destination address decides the quote far more than the airport
                                does, and the luggage count decides the vehicle more often than the
                                passenger count. The more exact you are, the more useful the answer.
                            </p>
                            <div className="bg-white rounded-xl p-6 border border-gray-100">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <Clock className="w-4 h-4 text-gold" />
                                    <p className="text-navy font-bold text-[0.95rem]">What to include</p>
                                </div>
                                <p className="text-gray-600 text-[0.9rem] leading-relaxed">
                                    Pickup airport or address · destination address · date and time ·
                                    flight number · passengers · luggage · child seats, a pet, extra
                                    stops or an invoice if you need them.
                                </p>
                            </div>
                            <div className="flex items-start gap-2.5 mt-5">
                                <PlaneLanding className="w-4 h-4 text-gray-400 shrink-0 mt-1" />
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    Already know your airport? Its own page has the terminal detail
                                    and the destinations around it.
                                </p>
                            </div>
                        </div>
                        <BookingForm sourceName="Italy Airport Transfers Service Page" />
                    </div>
                </div>
            </section>

            {/* ── I. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Airport Transfers in Italy — Frequently Asked Questions"
                badge="Traveller questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The specific services, and the guides that answer the planning questions a
                        service page should not try to settle on its own.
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
