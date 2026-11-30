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
    Plane, PlaneLanding, PlaneTakeoff, Train, Car, Grape, Building2,
    Landmark, Waves, ChevronRight, MessageCircle, MapPin, Users,
    Luggage, CalendarClock, AlertTriangle, Clock, Wallet, CreditCard,
} from 'lucide-react';

/**
 * /airport/pisa — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared airport/[slug] template, and note that
 * airportRichData has NO 'pisa' entry at all — the page rendered the bare
 * generic template with nothing airport-specific beyond the page-data blurb.
 * A static segment takes the URL over without adding one, as the seven
 * earlier rebuilds do. Confirmed after build via the prerender manifest's
 * srcRoute. The shared template and page-data.ts are untouched.
 *
 * ## What the GSC export says, and why it reframed the page
 *
 * (docs/, web search, last 3 months to 2026-11-01.)
 *
 *   /airport/pisa                2 clicks   897 impressions   pos 40.07
 *
 * Every Pisa commercial head term earns zero clicks:
 *   "pisa airport transfers"   155 impressions   pos 54.08
 *   "airport transfer pisa"    150               pos 55.09
 *   "pisa airport taxi"        120               pos 42.88
 *   "taxi pisa airport"         42               pos 34.33
 *   "taxi pisa"                 40               pos 42.30
 *   "pisa taxi"                 28               pos 36.86
 *   "pisa airport transfer"     25               pos 54.32
 *
 * That is roughly 560 impressions on this page's own primary keyword, at
 * positions 34 to 55, converting nothing.
 *
 * Now the contrast. Tuscan DESTINATION pages on this same site rank on page
 * one and convert well:
 *   /route/florence-to-antinori-chianti-classico-taxi
 *                               55 clicks  736 impr  7.47% CTR  pos 7.45
 *   /blog/pisa-vs-florence-airport
 *                               24 clicks 2400 impr             pos 5.00
 *   /route/florence-to-val-d-orcia-taxi
 *                               15 clicks   59 impr 25.42% CTR  pos 5.42
 *   /city/san-gimignano         21 clicks  596 impr             pos 9.65
 *   /city/lucca                 17 clicks  897 impr             pos 10.75
 *   /city/siena                 10 clicks  361 impr             pos 11.73
 *   /attraction-transfer/leaning-tower-of-pisa-taxi-transfer
 *                                3 clicks  225 impr             pos 11.63
 *   /it/distance/distanza-dallaeroporto-di-pisa-a-lucca
 *                                3 clicks  211 impr             pos 5.59
 *
 * The conclusion is uncomfortable but useful: this airport hub does not rank
 * and the destinations around it do. So the page is built as a ROUTER rather
 * than as another airport brochure. Its job is to take a PSA arrival and move
 * them to the Tuscan page that already ranks and already converts. The
 * signature section is therefore a geographic destination explorer, not a
 * feature grid.
 *
 * Lucca deserves its own emphasis: /city/lucca, the Italian Pisa-to-Lucca
 * distance page and the Lucca Comics transfer posts all rank, and
 * "lucca taxi service" sits at position 10.43. The demand is real.
 *
 * The export caps at 1,000 rows, so absence from it never proves zero. No
 * figure above was estimated.
 *
 * ## Claims dropped
 *
 * From the page-data entry (there was no rich-data block to strip):
 *
 *   "Leaning Tower in 10 minutes" /
 *     "PSA to Pisa Leaning Tower in
 *     10 minutes"                        unverified. No operator states it.
 *   "Florence in 1 hour"                 unverified
 *   "Lucca in 25 minutes"                unverified
 *   "any Tuscan destination at a
 *     fixed price" / "Fixed pricing"     contradicts the quotation model
 *   "24/7 service for all Pisa Airport
 *     flights"                           NOT confirmed by the owner
 *
 * The brief asked whether those three journey times were road or rail
 * estimates. Neither could be established: no source states them, and nothing
 * in the repository records where they came from. They are not republished in
 * any form, and this page publishes no road journey time at all.
 *
 * Owner-confirmed and therefore stated: meet and greet at arrivals, flight
 * tracking, and NCC-licensed drivers. Luggage assistance is NOT provided and
 * must never appear here. 24/7 is NOT confirmed.
 *
 * ## Sources
 *
 * OFFICIAL — PisaMover, pisa-mover.com (English pages and the shuttle service
 * page):
 *   - "A fast, safe, and eco-friendly shuttle service connecting Pisa Airport
 *     (PSA), Pisa Central Railway Station, and the two large Aurelia and
 *     Goletta park and ride lots"
 *   - "The fastest and most convenient connection between 'Galileo Galilei'
 *     Airport and Pisa railway station."
 *   - "The average travel time between 'Galileo Galilei' Airport and Pisa
 *     Central railway station, including the intermediate stop, is
 *     approximately 5 minutes."
 *   - "The service operates daily from 6:00 AM to 12:00 AM (midnight)",
 *     "365 days a year", and "6:00 AM - 1:00 AM (June - September)"
 *   - frequency "varying based on demand (consult the hourly frequency
 *     table)"
 *
 * The airport's own site could NOT be read: pisa-airport.com failed with
 * ECONNRESET on repeated attempts and toscana-aeroporti.com returned HTTP
 * 403. Nothing is therefore attributed to the airport operator, and the
 * following are NOT published because no readable source states them: a
 * terminal count, a distance from the airport to the city, the taxi rank
 * location, any official taxi fare, coach services to Florence, Lucca or
 * Siena, onward train times from Pisa Centrale, and any arrivals meeting
 * point.
 *
 * A NOTE ON PISAMOVER FREQUENCY: the operator publishes a seasonal hourly
 * table AND a reduced-service notice covering part of the winter, and the two
 * disagree about the current period without the site saying which governs. No
 * frequency figure is therefore published here — the page says it varies and
 * sends readers to the operator. The journey time and the operating hours are
 * consistent across its pages and are published.
 *
 * DELIBERATELY NOT PUBLISHED: any fare, ours or anyone else's; any road
 * journey time; and two dated notices live while this was written (a
 * PisaMover maintenance closure on 3 December 2026 and a strike notice).
 * Dated notices expire and a stale one is worse than none.
 */

const CANONICAL = '/airport/pisa';

/**
 * Images.
 *
 * The page previously used /images/florence airport.jpg as its hero — a
 * photograph associated with a different Tuscan city standing in for Pisa.
 * The brief flagged it, and it is the same error class as the Florence image
 * found on /airport/bologna-marconi and the coast image on
 * /airport/rome-ciampino. It is not reused here. The file stays on disk
 * because page-data still references it elsewhere.
 *
 * Both replacements are from Pexels, whose licence states the photos are
 * "free to use", that "Attribution is not required" and that "You can
 * modify", with websites and marketing among the listed uses. Each was
 * resized and re-encoded locally, because nothing on Cloudflare Workers
 * optimises images at request time.
 *
 * The hero is verifiably Pisa and nowhere else: Pisa Cathedral in its striped
 * marble, with the Leaning Tower beside it on the lawn of the Piazza dei
 * Miracoli. Deliberately not one of the novelty "holding up the tower"
 * tourist shots.
 *
 * The second image is Tuscan countryside — a cypress-lined road winding to a
 * farmhouse. It illustrates the destination explorer rather than the airport,
 * and its alt text claims nothing more than that.
 */
const HERO_IMAGE = '/images/pisa-duomo-leaning-tower.jpg';
const HERO_ALT =
    'Pisa Cathedral in its striped white and grey marble, with the Leaning Tower standing beside it on the lawn of the Piazza dei Miracoli under a cloudy blue sky';

const TUSCANY_IMAGE = '/images/tuscany-cypress-road.jpg';
const TUSCANY_ALT =
    'Rolling Tuscan farmland with a pale road curving between lines of cypress trees towards a hilltop farmhouse';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Pisa%20airport%20transfer.';

export const metadata: Metadata = {
    // 60 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    // Primary keyword first, then a booking CTA that also carries the
    // secondary keyword, then the brand. "Book Your Taxi" is distinct from
    // "Book a Taxi" (/airport/naples, /airport/rome-ciampino), "Book Your
    // Driver" (/airport/venice), "Book a Driver" (/airport/rome-fiumicino)
    // and "Book a Private Driver" (/airport/bologna-marconi).
    title: { absolute: 'Pisa Airport Transfers — Book Your Taxi | Italy Taxi Service' },
    description:
        'Private transfers from Pisa Airport (PSA) to Pisa, Florence, Lucca, Siena and across Tuscany. NCC-licensed drivers and individually quoted journeys.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Pisa Airport Transfers — Book Your Taxi | Italy Taxi Service',
        description:
            'Private transfers to and from Pisa International Airport (PSA) — Pisa, Lucca, Florence, Siena, San Gimignano, Chianti and the Tuscan countryside.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE: Tuscany as bands radiating out from the airport. Every href
      came from the build manifest and was confirmed to resolve. Nothing is
      linked that does not exist, and destinations without a page are named
      without pretending one does. ──────────────────────────────────────── */

const bands = [
    {
        key: 'pisa',
        label: 'Pisa itself',
        ring: 'Closest',
        icon: Landmark,
        blurb:
            'The shortest journeys, and the ones where the PisaMover is a real competitor rather than a formality. Worth reading the comparison below before you book a car.',
        items: [
            { name: 'Pisa city transfers', href: '/city/pisa-taxi-service' },
            { name: 'The Leaning Tower', href: '/attraction-transfer/leaning-tower-of-pisa-taxi-transfer' },
            { name: 'Pisa Centrale station', href: null, note: 'Reached by PisaMover in about five minutes, per the operator. A car makes sense here mainly for groups, luggage or hours when the shuttle is not running.' },
        ],
    },
    {
        key: 'west',
        label: 'Western Tuscany and the coast',
        ring: 'Near',
        icon: Waves,
        blurb:
            'The side of Tuscany most PSA arrivals forget about, and the one the airport is genuinely closest to. Lucca in particular is a journey we are asked for constantly.',
        items: [
            { name: 'Lucca', href: '/route/pisa-airport-to-lucca-taxi' },
            { name: 'Lucca city transfers', href: '/city/lucca' },
            { name: 'Lucca Comics travel', href: '/blog/lucca-comics-2026-transfers' },
            { name: 'Livorno and the coast', href: '/route/florence-to-livorno-taxi', note: 'For the cruise port and the Tyrrhenian coast.' },
        ],
    },
    {
        key: 'florence',
        label: 'Florence and central Tuscany',
        ring: 'Further',
        icon: Building2,
        blurb:
            'Pisa is widely used as the budget-carrier way into Florence, and the onward journey is the part people underestimate. There are several ways to make it, and a car is only sometimes the right one.',
        items: [
            { name: 'Pisa Airport to Florence', href: '/route/pisa-airport-to-florence-taxi' },
            { name: 'Florence city centre', href: '/florence-transfer/pisa-airport-to-florence-city-centre' },
            { name: 'Santa Maria Novella station', href: '/florence-transfer/pisa-airport-to-santa-maria-novella-station' },
            { name: 'Siena', href: '/city/siena' },
            { name: 'San Gimignano', href: '/city/san-gimignano' },
        ],
    },
    {
        key: 'deep',
        label: 'The countryside and the wine country',
        ring: 'Furthest',
        icon: Grape,
        blurb:
            'The journeys with no realistic public-transport answer at all. A villa down a white road in Chianti or the Val d’Orcia is precisely where a pre-arranged car stops being a luxury.',
        items: [
            { name: 'Chianti wine region', href: '/route/florence-to-chianti-wine-region-taxi' },
            { name: 'Antinori Chianti Classico', href: '/route/florence-to-antinori-chianti-classico-taxi' },
            { name: 'Val d’Orcia', href: '/route/florence-to-val-d-orcia-taxi' },
            { name: 'Castelfalfi', href: '/florence-transfer/pisa-airport-to-castelfalfi' },
            { name: 'Castiglion del Bosco', href: '/florence-transfer/pisa-airport-to-rosewood-castiglion-del-bosco' },
        ],
    },
];

/* ── Transport comparison. PisaMover detail is operator-sourced. Nothing is
      attributed to the airport, whose site could not be read. ───────────── */

const transportOptions = [
    {
        icon: Train,
        name: 'PisaMover',
        detail:
            'The automated shuttle between the airport and Pisa Centrale. The operator calls it "the fastest and most convenient connection between ‘Galileo Galilei’ Airport and Pisa railway station", and states that the average travel time, "including the intermediate stop, is approximately 5 minutes". It runs "daily from 6:00 AM to 12:00 AM (midnight)", 365 days a year, and later in summer — until 1:00 AM from June to September.',
        warn: 'It takes you to Pisa Centrale, not to your destination. If you are heading for Florence, Lucca or anywhere else, the shuttle is the first few minutes of a longer journey involving a train and your luggage. Frequency varies by hour and season and the operator’s own published figures currently disagree, so check the live table rather than trusting any number copied onto a page like this one.',
        suits: 'Reaching Pisa Centrale, or starting a rail journey, travelling light, between 06:00 and midnight.',
        source: 'PisaMover',
    },
    {
        icon: Train,
        name: 'Onward trains from Pisa Centrale',
        detail:
            'Pisa Centrale is the city’s main railway station and where onward services across Tuscany depart from. Combined with the PisaMover it is the standard public route from the airport to Florence and Lucca.',
        warn: 'We could not read the airport’s own transport pages when this was written, so no timetable, journey time or fare is reproduced here for any train. Check Trenitalia directly. Remember that the trip involves at least one change with your bags, and that the station you arrive at is not usually your hotel.',
        suits: 'Solo and couple travellers on a budget, going city centre to city centre.',
        source: 'General, unverified timings deliberately omitted',
    },
    {
        icon: Car,
        name: 'Official airport taxi',
        detail:
            'Licensed taxis serve the airport under the local tariff.',
        warn: 'The airport’s website was unreachable, so this page states nothing about where the rank is or what a fare might be. Check with the airport or the taxi operators directly rather than relying on a figure from a transfer company.',
        suits: 'Arriving without a booking, going somewhere nearby, willing to queue.',
        source: 'Not verified — no detail published',
    },
    {
        icon: Plane,
        name: 'Pre-booked private transfer',
        detail:
            'Arranged in advance for a named passenger to a specific address, with the vehicle matched to your group and luggage, a meet and greet at arrivals, and your flight tracked. It is the only option here that ends at an address rather than a station, and the only one that reaches a farmhouse in Chianti without a hire car.',
        suits: 'Groups and families, heavy luggage, villas and countryside hotels, multi-stop itineraries, and arrivals when the shuttle is not running.',
        source: 'What this page offers',
    },
];

/* ── Terms-backed. Published in full, including the unflattering half. ─── */

const waitingPolicy = [
    { k: 'International flights', v: '60 minutes from actual landing time' },
    { k: 'Domestic flights', v: '30 minutes from actual landing time' },
    { k: 'Train station pickups', v: '60 minutes from your train’s arrival' },
    { k: 'Hotel or address pickups', v: '15 minutes from the scheduled pickup time' },
];

const quoteIncludes = [
    'Motorway tolls and road charges',
    'Fuel and parking',
    'Waiting time within the complimentary period',
    'No charge added at the end without prior agreement',
];

const arrivalInfo = [
    'Your flight number and arrival date',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
    'The full destination address, with the property name if it is a villa or agriturismo',
    'Child seats or accessibility requirements',
];

const departureInfo = [
    'The pickup address in full, and whether a car can reach it',
    'Your flight departure time and date',
    'The pickup time you would like',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
];

const quoteFactors = [
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses. In the countryside this decides whether a car can reach the door at all.' },
    { icon: CalendarClock, label: 'Date and time', body: 'When you land, or when you need collecting.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, so it actually fits.' },
    { icon: Plane, label: 'Flight details', body: 'Your flight number, so the journey is planned around it and tracked.' },
    { icon: Car, label: 'Extra stops', body: 'A winery or a town on the way, which changes the quote.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ─────── */

const faqs = [
    {
        q: 'Where will my driver meet me at Pisa Airport?',
        a: 'Transfers include a meet and greet at arrivals. The exact meeting arrangement, and a number to contact once you land, are confirmed with you before the day rather than described in general terms here. The airport’s own website could not be read when this page was written, so nothing about its arrivals layout or any designated meeting point is asserted — anyone telling you precisely where to stand before your booking is confirmed is guessing.',
        link: { text: 'what the pickup involves', href: '/blog/driver-pickup-pisa-airport' },
    },
    {
        q: 'Is the PisaMover available from the airport, and should I use it?',
        a: 'Yes, and often you should. Its operator describes it as the fastest connection between the airport and Pisa railway station, with an average travel time of about five minutes including the intermediate stop, running daily from 6:00 AM to midnight — and until 1:00 AM between June and September. If you are heading to Pisa Centrale, travelling light, it is hard to beat. It is less useful when your destination is an address rather than a station, when there are several of you with luggage, or outside those hours.',
    },
    {
        q: 'How do I travel from Pisa Airport to Florence?',
        a: 'Three realistic ways: the PisaMover to Pisa Centrale and then a train to Florence, a coach, or a direct private transfer to the address you are actually staying at. The train is the cheapest and is a sensible choice if you are travelling light and staying near Santa Maria Novella. A private transfer earns its cost when there are several of you, when your luggage makes a change awkward, or when your hotel is nowhere near the station.',
        link: { text: 'Pisa Airport to Florence', href: '/route/pisa-airport-to-florence-taxi' },
    },
    {
        q: 'Can I request a transfer to Lucca?',
        a: 'Yes, and it is one of the most frequent requests from this airport — Lucca is genuinely close to Pisa, and the walled centre is a straightforward drive rather than an expedition. Send the address inside or outside the walls, because that affects where a vehicle can set you down.',
        link: { text: 'Pisa Airport to Lucca', href: '/route/pisa-airport-to-lucca-taxi' },
    },
    {
        q: 'Can I book a private transfer to Siena or San Gimignano?',
        a: 'Yes. Both are regular journeys and both have their own pages on this site. They sit in central Tuscany rather than near Pisa, so they are longer road journeys — worth requesting as far ahead as you can, especially in summer.',
        link: { text: 'Siena transfers', href: '/city/siena' },
    },
    {
        q: 'Can you take me to a villa or agriturismo in the countryside?',
        a: 'Yes, and this is the case where a pre-arranged car is worth most. Chianti and the Val d’Orcia are full of properties at the end of unmade white roads with no bus and no station anywhere near. Send the property’s full name and address — not just the nearest town — so the route and the drop-off can be checked before you travel.',
        link: { text: 'Chianti wine region transfers', href: '/route/florence-to-chianti-wine-region-taxi' },
    },
    {
        q: 'Should I fly into Pisa or Florence for Tuscany?',
        a: 'It depends entirely on where you are staying, and it is a question worth answering before you book flights rather than afterwards. Pisa is better placed for Lucca, the coast and western Tuscany; Florence is better for the city itself and for central Tuscany. We have written about the comparison separately rather than arguing it on a page that wants to sell you a transfer.',
        link: { text: 'Pisa or Florence airport?', href: '/blog/pisa-vs-florence-airport' },
    },
    {
        q: 'What happens if my flight is delayed?',
        a: 'We track your flight, so the pickup works from the actual landing time rather than the scheduled one. Our Terms include complimentary waiting of 60 minutes from landing on international flights and 30 minutes on domestic ones. The other half of that rule matters too: if you have not appeared or made contact within the complimentary period, the driver may leave and the booking is treated as a no-show. Save the driver’s number and message them if you are held up.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
    {
        q: 'What waiting allowance applies if you collect me from a hotel?',
        a: 'Fifteen minutes from the scheduled pickup time — much shorter than the airport allowance, because there is no flight to track and no baggage hall to clear. Train station pickups get 60 minutes from your train’s arrival. It is worth knowing which allowance applies to your booking rather than assuming the airport figure covers every pickup.',
    },
    {
        q: 'How is the transfer price calculated, and is it fixed?',
        a: 'There is no price list — each journey is quoted on its own details, because a run into Pisa and a run to a farmhouse south of Siena are not the same job. Once you accept the quotation it is fixed and all-inclusive: our Terms state it covers motorway tolls, road charges, fuel, parking and waiting within the complimentary period, with nothing added at the end without your prior agreement. Changing the booking details can revise the price, which is agreed with you first.',
    },
    {
        q: 'Can I request a return transfer back to Pisa Airport?',
        a: 'Yes, departures are arranged the same way as arrivals. Send the pickup address, your flight time and the pickup time you would like. If you are leaving from somewhere rural, say so clearly — a vehicle reaching a countryside property early in the morning needs planning rather than assuming.',
    },
];

const relatedLinks = [
    { href: '/city/pisa-taxi-service', label: 'Pisa transfers', note: 'Journeys within the city' },
    { href: '/city/lucca', label: 'Lucca transfers', note: 'The walled city next door' },
    { href: '/city/florence', label: 'Florence transfers', note: 'Across Tuscany' },
    { href: '/city/siena', label: 'Siena transfers', note: 'Central Tuscany' },
    { href: '/city/san-gimignano', label: 'San Gimignano', note: 'The towered hill town' },
    { href: '/route/pisa-airport-to-florence-taxi', label: 'Pisa Airport to Florence', note: 'The journey in detail' },
    { href: '/route/pisa-airport-to-lucca-taxi', label: 'Pisa Airport to Lucca', note: 'The short one' },
    { href: '/route/pisa-airport-to-florence-airport-taxi', label: 'Pisa Airport to Florence Airport', note: 'Airport to airport' },
    { href: '/distance/pisa-airport-to-florence-distance', label: 'Pisa Airport to Florence distance', note: 'The route itself' },
    { href: '/distance/pisa-airport-to-lucca-distance', label: 'Pisa Airport to Lucca distance', note: 'The route itself' },
    { href: '/attraction-transfer/leaning-tower-of-pisa-taxi-transfer', label: 'Leaning Tower transfers', note: 'The Piazza dei Miracoli' },
    { href: '/blog/pisa-vs-florence-airport', label: 'Pisa or Florence airport?', note: 'Which to fly into' },
    { href: '/blog/florence-or-pisa-airport-for-tuscany', label: 'Choosing an airport for Tuscany', note: 'The longer version' },
    { href: '/blog/pisa-airport-luggage-wifi', label: 'Luggage and wifi at PSA', note: 'Practical airport detail' },
    { href: '/blog/tuscany-wine-tour-without-a-car-private-driver', label: 'Tuscan wine country without a car', note: 'How the countryside works' },
    { href: '/services/airport-transfers', label: 'Airport transfers in Italy', note: 'How airport bookings work' },
];

export default function PisaAirportPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Pisa Airport Transfers and Taxi Service"
                description="Private transfer and taxi service to and from Pisa International Airport (PSA), for journeys to Pisa, Lucca, Florence, Siena, San Gimignano, the Chianti wine region, the Val d'Orcia and destinations across Tuscany. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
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
                            { name: 'Pisa', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Galileo Galilei · PSA
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service from Pisa Airport
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Request a private transfer from PSA to Pisa, Lucca, Florence, Siena or
                            a farmhouse somewhere down a white road in Chianti — with a meet and
                            greet at arrivals and your flight tracked.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Hardly anyone lands at Pisa to see Pisa. This page is organised around
                            where you are actually going, because in Tuscany that decides
                            everything — including whether you need us at all.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#pisa-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Pisa Airport Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Ask About Your Tuscany Journey
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. SIGNATURE: Tuscany in bands, outward from the airport ── */}
            <section className="bg-navy">
                <div className="max-w-7xl mx-auto px-5 pt-20 md:pt-28 pb-6">
                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-end mb-14">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                Where are you really going?
                            </p>
                            <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                                Pisa Airport is a door into Tuscany, not a destination
                            </h2>
                            <p className="text-white/60 leading-relaxed">
                                Find your part of the region below. The further out you go, the
                                weaker the public-transport answer gets and the more a pre-arranged
                                car is simply the practical option rather than the comfortable one.
                            </p>
                        </div>
                        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10">
                            <Image
                                src={TUSCANY_IMAGE}
                                alt={TUSCANY_ALT}
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 45vw"
                            />
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-5 pb-20 md:pb-28">
                    <div className="space-y-4">
                        {bands.map((b, i) => (
                            <div
                                key={b.key}
                                className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 bg-white/[0.04] border border-white/10 rounded-2xl p-6 md:p-8 hover:border-gold/40 transition"
                            >
                                <div className="md:w-44 shrink-0">
                                    <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-4">
                                        <span className="shrink-0 w-12 h-12 rounded-xl bg-gold grid place-items-center">
                                            <b.icon className="w-6 h-6 text-navy" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <p className="text-gold/70 text-[0.6rem] font-bold uppercase tracking-[0.25em] mb-1">
                                                {b.ring}
                                            </p>
                                            <p className="text-white font-bold leading-snug">{b.label}</p>
                                        </div>
                                    </div>
                                    {/* Distance bar: four segments, filled to this band's depth. */}
                                    <div className="hidden md:flex gap-1 mt-5" aria-hidden="true">
                                        {[0, 1, 2, 3].map((s) => (
                                            <span
                                                key={s}
                                                className={`h-1 flex-1 rounded-full ${s <= i ? 'bg-gold' : 'bg-white/10'}`}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <p className="text-white/60 text-sm leading-relaxed mb-5 max-w-3xl">{b.blurb}</p>
                                    <ul className="flex flex-wrap gap-2.5">
                                        {b.items.map((it) => (
                                            <li key={it.name}>
                                                {it.href ? (
                                                    <Link
                                                        href={it.href}
                                                        className="inline-flex items-center gap-1.5 text-white/85 text-sm bg-white/[0.06] border border-white/10 rounded-full px-4 py-2 hover:bg-gold hover:text-navy hover:border-gold transition"
                                                    >
                                                        {it.name}
                                                        <ChevronRight className="w-3.5 h-3.5" />
                                                    </Link>
                                                ) : (
                                                    <span className="inline-flex items-center text-white/45 text-sm border border-dashed border-white/15 rounded-full px-4 py-2">
                                                        {it.name}
                                                    </span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                    {b.items.some((it) => it.note) && (
                                        <div className="mt-4 space-y-1.5">
                                            {b.items.filter((it) => it.note).map((it) => (
                                                <p key={it.name} className="text-white/35 text-xs leading-relaxed">
                                                    <span className="text-white/55 font-semibold">{it.name}:</span> {it.note}
                                                </p>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="text-white/40 text-sm mt-12 leading-relaxed max-w-3xl">
                        No road journey times appear anywhere on this page. The figures that used
                        to sit here — the tower in ten minutes, Florence in an hour, Lucca in
                        twenty-five minutes — had no source, and it was not even clear whether they
                        described a car or a train. A realistic time for your journey comes with
                        your quotation instead.
                    </p>
                </div>
            </section>

            {/* ── C. PisaMover vs a transfer ───────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Getting out of PSA</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            The shuttle is five minutes. That is not the whole journey
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Pisa has one of the neatest airport connections in Italy, and for some
                            arrivals it is all you need. The catch is that it ends at Pisa Centrale,
                            and most people landing at PSA are not going to Pisa Centrale. No fares
                            appear below — ours or anyone else&apos;s.
                        </p>
                    </div>

                    <div className="space-y-5 mb-8">
                        {transportOptions.map((o) => (
                            <div key={o.name} className="grid md:grid-cols-[auto_1fr_1fr] gap-5 md:gap-8 items-start bg-white rounded-xl p-6 md:p-7 border border-gray-100">
                                <div className="w-11 h-11 rounded-lg bg-navy grid place-items-center shrink-0">
                                    <o.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="text-navy font-bold mb-2">{o.name}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{o.detail}</p>
                                    {o.warn && (
                                        <p className="mt-3 flex gap-2 text-[0.8rem] leading-relaxed text-navy bg-gold/15 border border-gold/30 rounded-lg p-3">
                                            <AlertTriangle className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                                            <span>{o.warn}</span>
                                        </p>
                                    )}
                                    <p className="text-gray-400 text-xs mt-2 italic">Source: {o.source}</p>
                                </div>
                                <div className="md:border-l md:border-gray-200 md:pl-8">
                                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">Best when</p>
                                    <p className="text-gray-600 text-sm leading-relaxed">{o.suits}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-3xl">
                        <h3 className="text-navy font-bold text-sm mb-2">What this page could not verify</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            The airport&apos;s own website refused every request while this was
                            written, so nothing here is attributed to it: not a terminal count, not
                            a distance into the city, not the taxi rank, not a coach service. The
                            PisaMover details come from PisaMover. Everything else we could not
                            confirm has simply been left out rather than filled in from a travel
                            blog.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── D. Arrivals, departures and the waiting rules ────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Arrivals and departures</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            What we need, and what you can hold us to
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                        {[
                            { icon: PlaneLanding, title: 'Arriving at PSA', intro: 'You are landing and need collecting.', list: arrivalInfo },
                            { icon: PlaneTakeoff, title: 'Departing from PSA', intro: 'You are being collected and taken to the airport.', list: departureInfo },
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

                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
                        <div className="bg-navy rounded-2xl p-7 md:p-8 text-white">
                            <div className="flex items-center gap-3 mb-2">
                                <Clock className="w-6 h-6 text-gold" aria-hidden="true" />
                                <h3 className="font-bold text-xl">Complimentary waiting time</h3>
                            </div>
                            <p className="text-white/50 text-sm mb-6">
                                From our published Terms. Four different allowances, not one.
                            </p>
                            <dl className="space-y-3 mb-6">
                                {waitingPolicy.map((w) => (
                                    <div key={w.k} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                                        <dt className="text-white/80 text-sm font-semibold">{w.k}</dt>
                                        <dd className="text-gold text-sm">{w.v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="text-white/70 text-sm leading-relaxed mb-3">
                                Your flight is tracked, so the airport allowance runs from when the
                                aircraft actually lands, not from the scheduled time.
                            </p>
                            <p className="text-white/50 text-xs leading-relaxed">
                                The part sales pages leave out: if you have not appeared or made
                                contact within that period, the driver may leave and the booking is
                                treated as a no-show. Save the driver&apos;s number and message them
                                if you are held up. Extra waiting you ask for is set out in your
                                quotation and agreed in advance — never charged without your
                                agreement.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="border-l-2 border-gold pl-5">
                                <h3 className="text-navy font-bold text-sm mb-2">How the meeting works</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Transfers include a meet and greet at arrivals, and we track your
                                    flight, which is why the flight number matters. The exact meeting
                                    arrangement, and a number to contact on landing, are confirmed
                                    with you before the day rather than assumed from a website.
                                </p>
                            </div>
                            <div className="border-l-2 border-gold pl-5">
                                <h3 className="text-navy font-bold text-sm mb-2">Leaving a villa or agriturismo</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Rural departures need more notice than city ones. An unmade
                                    road, a gate code or an early flight all change the plan, so
                                    send the property&apos;s full address and flag anything unusual
                                    about reaching it.
                                </p>
                            </div>
                            <div className="border-l-2 border-gray-200 pl-5">
                                <h3 className="text-navy font-bold text-sm mb-2">Journeys outside normal hours</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Early and late journeys can be requested and are subject to
                                    availability. It is also when the PisaMover is not running: its
                                    operator gives the hours as 06:00 to midnight, later in summer.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── E. Quotation ─────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Your quotation</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no published price list, because a five-minute run into Pisa
                            and a long haul to a farmhouse south of Siena are not the same job.
                            Each quotation is prepared individually — and once you accept it, it is
                            fixed.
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

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-xl p-7 border border-gray-100">
                            <div className="flex items-center gap-3 mb-4">
                                <Wallet className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-navy font-bold">What an accepted quote includes</h3>
                            </div>
                            <ul className="space-y-3 mb-4">
                                {quoteIncludes.map((q) => (
                                    <li key={q} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                                        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2" aria-hidden="true" />
                                        {q}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-400 text-xs leading-relaxed">
                                From our Terms. Changing the destination, date, time, vehicle or
                                number of stops can revise the price, which is agreed with you
                                first.
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-7 border border-gray-100">
                            <div className="flex items-center gap-3 mb-4">
                                <CreditCard className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-navy font-bold">Paying, and changing your mind</h3>
                            </div>
                            <ul className="space-y-3 mb-4">
                                {[
                                    'Cash to the driver on the day — the standard default',
                                    'Card by secure online payment link',
                                    'Bank transfer for pre-approved advance bookings',
                                    'Free cancellation more than 24 hours before pickup, with a full refund',
                                ].map((p) => (
                                    <li key={p} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                                        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2" aria-hidden="true" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-400 text-xs leading-relaxed">
                                Inside 24 hours the cancellation schedule in our{' '}
                                <Link href="/terms-and-conditions" className="text-gray-500 underline hover:text-gold">Terms</Link>{' '}
                                applies. All drivers hold NCC licences, the Italian private-hire
                                category.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── F. Booking ───────────────────────────────────────────────── */}
            <section id="pisa-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Pisa Airport Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing — including if you decide the shuttle and a
                            train suit you better.
                        </p>
                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location — the airport, or your address.',
                                'Enter the destination, with the full address or property name.',
                                'Add the travel date and time.',
                                'Tell us how many passengers and how much luggage.',
                                'Add your flight number where relevant.',
                                'Mention a winery, a town or any other stop you want on the way.',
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
                        <BookingForm sourceName="Pisa Airport Page" />
                    </div>
                </div>
            </section>

            {/* ── G. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Pisa Airport Transfers — Frequently Asked Questions"
                badge="Pisa Airport questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The cities, the individual journeys, and the guides that answer the
                        questions a transfer page should not try to settle on its own.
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
