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
    Plane, PlaneLanding, PlaneTakeoff, Train, Bus, Car, Ship, Building2,
    Landmark, Briefcase, ChevronRight, MessageCircle, MapPin, Users,
    Luggage, CalendarClock, AlertTriangle, Clock, Wallet, CreditCard,
} from 'lucide-react';

/**
 * /airport/bologna-marconi — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared airport/[slug] template. A static segment
 * takes the URL over without adding one, as /airport/bergamo, /airport/turin,
 * /airport/milan-malpensa, /airport/rome-ciampino, /airport/naples,
 * /airport/venice and /airport/rome-fiumicino already do. Confirmed after
 * build via the prerender manifest's srcRoute. Neither the shared template nor
 * page-data.ts is touched, so every other airport page renders as before.
 *
 * ## What the GSC export actually says (docs/, last 3 months to 2026-11-01)
 *
 *   /airport/bologna-marconi       7 clicks   721 impressions   pos 25.4
 *   /city/bologna                  7 clicks   929 impressions   pos 22.5
 *   /blog/bologna-vs-florence      9 clicks  1190 impressions   pos  8.0
 *   /blog/bologna-airport-luggage-lounges
 *                                  2 clicks   898 impressions   pos  8.8
 *
 * Commercial head terms are stranded: "airport transfer bologna" 142
 * impressions at position 49.6 with zero clicks; "transfer bologna" 118 at
 * 57.8; "taxi bologna" 43 at 34.2; "bologna italy taxi" 37 at 34.2; "taxi
 * aeroporto bologna" 36 at 68.5. Every one of them has zero clicks.
 *
 * Two findings shaped this page:
 *
 * 1. The /bologna-transfer cluster is the only Bologna thing that converts.
 *    bologna-hotels-to-ravenna-cruise-port sits at position 9.0 with 6.1%
 *    CTR; bologna-city-centre-to-ravenna-cruise-port at 8.6 with 5.1%;
 *    royal-hotel-carlton-to-ravenna-cruise-port at 4.9 with 12.5%;
 *    nh-bologna-de-la-gare-to-bologna-airport at 9.9 with 12.5%. Ravenna
 *    cruise port is the proven demand out of Bologna, so it gets its own
 *    block here rather than one line in a destination list.
 *
 * 2. "what's the best way to get a taxi at bologna airport for a business
 *    trip?" — 57 impressions at position 7.23, zero clicks. A conversational
 *    query already on page one. The BolognaFiere / business-travel angle is
 *    evidence-backed, not a guess, and the page answers that question plainly.
 *
 * Note the export is capped at 1,000 rows, so absence from it never proves
 * zero traffic. No figure here was estimated.
 *
 * ## Claims dropped
 *
 * From airportRichData['bologna-marconi'] and the page-data entry:
 *
 *   "is a single-terminal airport"        the operator states NO terminal
 *                                         count. It refers to "the Terminal
 *                                         Building" in the singular, which is
 *                                         not the same statement.
 *   "meeting zone between the arrivals
 *     gate and the taxi/shuttle rank"     invented. The operator names no
 *                                         arrivals meeting point at all.
 *   "BLQ is 6km from Bologna city centre" the operator states no distance.
 *   "the drive takes approximately
 *     20 minutes"                         unverified
 *   travel times 15-20 / 12-18 / 40-50 /
 *     55-65 / 65-75 / 1h30                none verifiable; none published
 *   "both cities are reached in under
 *     50 minutes from BLQ via the A1"     unverified, and Parma is not on
 *                                         that road from Bologna
 *   "typically fast baggage handling --
 *     most passengers exit within 20-25
 *     minutes of landing"                 unverified
 *   "our team contacts you proactively
 *     via WhatsApp"                       unverified operational promise
 *   "contact our 24/7 WhatsApp line"      24/7 is NOT confirmed
 *   "24/7 availability"                   NOT confirmed
 *   "fixed pricing"                       contradicts the quotation model
 *   "English-speaking drivers"            NOT confirmed
 *   "BLQ to Bologna city centre in
 *     under 20 minutes"                   unverified
 *
 * Owner-confirmed and therefore stated: meet and greet at arrivals, flight
 * tracking, and NCC-licensed drivers. Luggage assistance is NOT provided and
 * must never appear here.
 *
 * ## Terms-backed claims
 *
 * The waiting allowances, the no-show rule, what an accepted quote covers,
 * the payment methods and the cancellation schedule all come from this site's
 * own /terms-and-conditions, sections 3, 4 and 5. They are the business's own
 * published commercial terms, so they are supportable — but the page states
 * them in full, including the parts that are not flattering: the driver may
 * leave once the grace period expires, and the hotel-pickup allowance is 15
 * minutes rather than the 60 that applies to an international arrival. The
 * old page applied a single 60-minute allowance to everything, which is not
 * what the Terms say.
 *
 * ## Sources
 *
 * OFFICIAL — Aeroporto Guglielmo Marconi di Bologna S.p.A., bologna-airport.it:
 *   - operator name and "Via Triumvirato, 84 - 40132 Bologna (BO) - Italy"
 *   - the Marconi Express station "can be reached from the First Floor in the
 *     Terminal Building", and at the other end is "in the train station hall
 *     on the side of the Carracci street entry"
 *   - "QUICK: 7-minute rides between airport and city centre."
 *   - "FREQUENT: a train every 7 /15 minutes."
 *   - "Operative from 05.40 until 24.00, 365 days a year."
 *   - taxi operators "Cotabo 051 372727" and "Cat 051 4590"
 *   - Bus Line Q "Daytime shuttle: Airport - Ospedale Maggiore" and "Night
 *     shuttle: Airport - Railway Station (Piazzale Medaglie d'Oro)", travel
 *     time "30 minutes"; Linea 54 "Airport - Villaggio Speranza"
 *   - intercity shuttles are listed for Ferrara, Firenze, Modena and
 *     Cesena-Rimini
 *   - the operator does NOT state: a terminal count, a distance from the
 *     city, the taxi rank's location, any fixed taxi fare, the bus stop
 *     location, or any arrivals meeting point. None is published here.
 *
 * OFFICIAL — Marconi Express, marconiexpress.it:
 *   - "The fast and direct connection between the airport," "Central train
 *     station and the centre of Bologna"
 *   - stations: bologna airport, lazzaretto, bologna central station
 *   - "The service always stops at Lazzaretto station, in both directions."
 *   - "during peak hours there is a train about every 7 minutes, in the hours
 *     of low inflow a train every 15 minutes"
 *   - "Marconi Express is active from 5:40 AM to midnight."
 *   - "From 0:00 to 5:40 bus line Q between airport and central station."
 *
 * DELIBERATELY NOT PUBLISHED:
 *   - Any fare, for any operator, ours included. The Marconi Express ticket
 *     price is on its website; it is not reprinted here, consistent with the
 *     decision taken on /airport/rome-fiumicino.
 *   - Any road journey time, to anywhere.
 *   - Two dated notices live while this was written: a Marconi Express
 *     suspension on 1 December 2026 and a national strike on 4 December 2026.
 *     Both expire, and a stale notice is worse than none.
 *   - Any claim that BLQ has one terminal.
 */

const CANONICAL = '/airport/bologna-marconi';

/**
 * Hero image.
 *
 * The page previously used /images/florence airport.jpg — a photograph of a
 * different city's airport standing in for Bologna. That is the same class of
 * error as the Positano-sold-as-Amalfi and coast-sold-as-Ciampino images
 * found earlier, and it is not repeated.
 *
 * The replacement is re-encoded from /images/Bologna.jpg, already in the
 * repository (403 KB -> 374 KB, 1800px wide). It is verifiably Bologna: the
 * frame shows Piazza Maggiore from above, with the unfinished brick and
 * marble facade of the Basilica di San Petronio on the left and the clock
 * tower of the Palazzo d'Accursio opposite. Those buildings are unmistakable
 * and identify the city without anyone having to take the caption on trust.
 * The original file is left in place because PopularDestinations and
 * page-data both still reference it.
 *
 * It shows the city rather than the airport, and the alt text says so.
 */
const HERO_IMAGE = '/images/bologna-piazza-maggiore.jpg';
const HERO_ALT =
    'Piazza Maggiore in Bologna seen from above, with the brick and marble facade of the Basilica di San Petronio on one side and the clock tower of the Palazzo d’Accursio opposite, among the terracotta rooftops of the old city';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Bologna%20airport%20transfer.';

export const metadata: Metadata = {
    // 69 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    // Primary keyword first, booking CTA second, brand last. The CTA is
    // "Book a Private Driver" — distinct from "Book a Taxi" (/airport/naples,
    // /airport/rome-ciampino), "Book Your Driver" (/airport/venice) and
    // "Book a Driver" (/airport/rome-fiumicino).
    title: { absolute: 'Bologna Airport Transfers — Book a Private Driver | Italy Taxi Service' },
    description:
        'Private transfers from Bologna Marconi Airport (BLQ) to Bologna, Modena, Parma, Ravenna and across Emilia-Romagna. Request a quote for your journey.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Bologna Airport Transfers — Book a Private Driver | Italy Taxi Service',
        description:
            'Private transfers to and from Bologna Guglielmo Marconi Airport (BLQ) — the city centre, Bologna Centrale, BolognaFiere, Emilia-Romagna and Ravenna cruise port.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE: the four things people actually do after landing at BLQ.
      Only journeys with a real page are linked; the rest are named as
      requestable without pretending a dedicated page exists. ───────────── */

const decisionPaths = [
    {
        key: 'city',
        icon: Building2,
        step: 'Staying in Bologna',
        title: 'Straight to a city address',
        body:
            'A hotel, an apartment, a street address. The road leg ends at the door, or at the nearest point a vehicle may legally stop — which in Bologna means the ZTL matters, because the historic centre is inside one.',
        links: [
            { label: 'Bologna city transfers', href: '/city/bologna' },
            { label: 'Airport to Bologna hotels', href: '/bologna-transfer' },
        ],
        note: 'This is also the journey where the Marconi Express is a genuine rival — see the comparison below.',
    },
    {
        key: 'rail',
        icon: Train,
        step: 'Connecting onward',
        title: 'Through Bologna Centrale',
        body:
            'Bologna is one of Italy’s main rail junctions, and a great many arrivals at BLQ are really heading somewhere else by train. If that is you, what matters is reaching the station with enough margin, not the scenery.',
        links: [
            { label: 'Hotels by the station', href: '/bologna-transfer/bologna-airport-to-nh-bologna-de-la-gare' },
        ],
        note: 'The Marconi Express runs airport to Bologna Centrale directly. For one traveller with one bag it is hard to argue with.',
    },
    {
        key: 'region',
        icon: Landmark,
        step: 'Leaving Bologna',
        title: 'Elsewhere in Emilia-Romagna',
        body:
            'Modena, Parma, Ferrara, Ravenna, Rimini. These are road journeys that can be requested from the airport like any other, subject to availability. They do not each have a dedicated page on this site, so send the full destination address with your request.',
        links: [
            { label: 'Rimini beach transfers', href: '/beach-transfer/rimini-beach-taxi' },
            { label: 'Modena and the Ferrari museum', href: '/blog/modena-day-trip-ferrari-museum' },
        ],
        note: 'The airport also lists scheduled intercity coaches to Ferrara, Modena and Cesena-Rimini, which may suit you better.',
    },
    {
        key: 'intercity',
        icon: Car,
        step: 'Going further',
        title: 'On to another Italian city',
        body:
            'Florence is the common one — BLQ is used as an alternative gateway to Tuscany, and the Apennine crossing is a real road journey rather than a hop. Rome is requested too.',
        links: [
            { label: 'Bologna to Florence', href: '/route/bologna-to-florence-taxi' },
            { label: 'Rome to Bologna', href: '/route/rome-to-bologna-taxi' },
        ],
        note: 'There is also a direct train on this corridor, and an airport coach to Florence. Both are worth pricing against a car.',
    },
];

/* ── Transport comparison. Operator-sourced detail only, and no fares. ─── */

const transportOptions = [
    {
        icon: Train,
        name: 'Marconi Express',
        detail:
            'The elevated people mover between the airport and Bologna Centrale. The airport describes "7-minute rides between airport and city centre" with "a train every 7 /15 minutes", "Operative from 05.40 until 24.00, 365 days a year". Marconi Express adds that it "always stops at Lazzaretto station, in both directions", that peak frequency is about every 7 minutes and off-peak every 15, and that it is "active from 5:40 AM to midnight". The airport end is reached from the first floor of the terminal building; the Bologna end is in the station hall on the Carracci street side.',
        warn: 'It goes to Bologna Centrale, not to your door — so if you are not staying by the station, the last stretch is still ahead of you, with your luggage. Outside 05:40 to midnight it is not running; the airport says bus line Q covers the airport to the station from 00:00 to 05:40.',
        suits: 'One or two travellers with light bags, staying near the station or happy to continue from it.',
        source: 'Airport operator and Marconi Express',
    },
    {
        icon: Bus,
        name: 'City and intercity buses',
        detail:
            'The airport lists Bus Line Q, run by TPER, as a "Daytime shuttle: Airport - Ospedale Maggiore" and a "Night shuttle: Airport - Railway Station (Piazzale Medaglie d’Oro)", giving a travel time of "30 minutes". Line 54 runs Airport to Villaggio Speranza. The airport also lists scheduled intercity coaches to Ferrara, Firenze, Modena and Cesena-Rimini.',
        warn: 'The airport does not publish the stop locations or fares on the pages read, so neither is reprinted here. The intercity coaches run to their own timetables, which rarely match a flight.',
        suits: 'Budget travel in daylight, or a scheduled run to Ferrara, Modena, Florence or Rimini that happens to fit your flight.',
        source: 'Airport operator',
    },
    {
        icon: Car,
        name: 'Official taxi',
        detail:
            'The airport names two taxi operators, Cotabo and Cat, with phone numbers. Taxis are metered under the local tariff.',
        warn: 'The airport does not state where the rank is, and publishes no fixed fare to the city, so neither appears here. Check with the airport or the operators directly.',
        suits: 'Arriving without a booking and willing to queue.',
        source: 'Airport operator',
    },
    {
        icon: Plane,
        name: 'Pre-booked private transfer',
        detail:
            'Arranged in advance for a named passenger to a specific address, with the vehicle matched to your group and luggage, a meet and greet at arrivals, and your flight tracked. It is the only option here that is planned around your flight rather than a timetable, and the only one that reaches an address rather than a station or a stop.',
        suits: 'Groups and families, awkward luggage, BolognaFiere and business addresses, arrivals before 05:40 or after midnight, the cruise port, and any destination outside Bologna.',
        source: 'What this page offers',
    },
];

/* ── Terms-backed figures. Both halves, as published. ──────────────────── */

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
    'The full destination address, with the hotel name if there is one',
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
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses. Inside Bologna’s ZTL this decides where a vehicle may legally stop.' },
    { icon: CalendarClock, label: 'Date and time', body: 'When you land, or when you need collecting.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, so it actually fits.' },
    { icon: Plane, label: 'Flight details', body: 'Your flight number, so the journey is planned around it and tracked.' },
    { icon: Car, label: 'Extra stops', body: 'A stop on the way, which changes the quote.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ─────── */

const faqs = [
    {
        q: 'Where is Bologna Airport, and what is its full name?',
        a: 'It is Bologna Guglielmo Marconi Airport, operated by Aeroporto Guglielmo Marconi di Bologna S.p.A. and shown as BLQ on tickets. The operator gives its address as Via Triumvirato, 84, in Bologna itself. It does not publish a distance from the city centre, so none is quoted here — the old figure on this page had no source behind it.',
        link: { text: 'Bologna Airport guide', href: '/blog/bologna-airport-blq-guide' },
    },
    {
        q: 'Where will my driver meet me at BLQ?',
        a: 'Transfers include a meet and greet at arrivals. The exact meeting arrangement, and a number to contact once you land, are confirmed with you before the day rather than described in general terms here. The airport does not designate a public meeting point for drivers, so anyone who tells you precisely where to stand before your booking is confirmed is guessing.',
        link: { text: 'what the pickup involves', href: '/blog/driver-pickup-bologna-marconi' },
    },
    {
        q: 'Should I just take the Marconi Express instead?',
        a: 'For a lot of arrivals, genuinely yes, and we would rather say so. The airport describes it as a 7-minute ride with a train every 7 to 15 minutes, operating from 05.40 to 24.00, 365 days a year, and it stops at Lazzaretto in both directions. If you are travelling light and staying near Bologna Centrale, it is hard to beat. A private transfer earns its cost elsewhere: a door address rather than a station, a group with luggage, an arrival before 05:40 or after midnight, or any destination outside Bologna.',
    },
    {
        q: 'Can I travel directly from BLQ to Bologna Centrale?',
        a: 'Yes, and it is a common request — Bologna is one of Italy’s main rail junctions, so plenty of people landing here are really catching a train. Tell us your onward departure time when you ask and the pickup is planned with that in mind rather than against a generic allowance.',
    },
    {
        q: 'Can I request a transfer to Modena, Parma, Ferrara or Ravenna?',
        a: 'Yes. These are ordinary road journeys from the airport and can be requested like any other, subject to availability. They do not each have a dedicated page on this site, so send the full destination address with your request and the quotation is prepared from it. The airport also runs scheduled intercity coaches to Ferrara, Modena and Cesena-Rimini, which may suit you better if your timing is flexible.',
    },
    {
        q: 'Can you take me to Ravenna cruise port?',
        a: 'Yes, and it is one of the journeys we are asked for most often out of Bologna. Send your ship and its sailing time along with the pickup details, because a cruise line sets the boarding deadline and it does not move for traffic. Transfers in the other direction, from the port back to the airport or to a Bologna hotel on disembarkation morning, are arranged the same way.',
        link: { text: 'Bologna Airport to Ravenna cruise port', href: '/bologna-transfer/bologna-airport-to-ravenna-cruise-port' },
    },
    {
        q: 'Can I get to Florence from Bologna Airport?',
        a: 'Yes. BLQ is used as an alternative gateway to Tuscany and the transfer to Florence is a regular request. It is a real road journey across the Apennines rather than a short hop, so ask as far ahead as you can. There is also a direct train on this corridor and a scheduled airport coach, both worth comparing before you book a car.',
        link: { text: 'Bologna to Florence transfers', href: '/route/bologna-to-florence-taxi' },
    },
    {
        q: 'Is a private transfer a sensible choice for a business trip or BolognaFiere?',
        a: 'It is the case where it makes most sense. Exhibition and business addresses are often outside the centre and poorly served by a station-to-station link, arrival and departure times are fixed by the event rather than by you, and a quoted fare is easier to put through an expense system than a meter reading. Each journey is quoted and invoiced on its own, which is normally what expense systems require.',
    },
    {
        q: 'What happens if my flight is delayed?',
        a: 'We track your flight, so the pickup works from the actual landing time rather than the scheduled one. Our Terms include complimentary waiting of 60 minutes from landing on international flights and 30 minutes on domestic ones. The other half of that rule matters too: if you have not appeared or made contact within the complimentary period, the driver may leave and the booking is treated as a no-show. Save the driver’s number and message them if you are held up.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
    {
        q: 'What waiting allowance applies when you collect me from a hotel?',
        a: 'Fifteen minutes from the scheduled pickup time — much shorter than the airport allowance, because there is no flight to track and no baggage hall to clear. Train station pickups get 60 minutes from your train’s arrival. It is worth knowing which one applies to your booking rather than assuming the airport figure covers everything.',
    },
    {
        q: 'How is the price worked out, and is it fixed?',
        a: 'There is no price list — each journey is quoted on its own details, because a run into the centre and a run to Rimini are not the same job. Once you accept the quotation it is fixed and all-inclusive: our Terms state it covers motorway tolls, road charges, fuel, parking and waiting within the complimentary period, with nothing added at the end without your prior agreement. Changing the booking details can revise the price, which is agreed with you first.',
    },
];

const relatedLinks = [
    { href: '/city/bologna', label: 'Bologna transfers', note: 'Journeys within the city' },
    { href: '/bologna-transfer', label: 'Bologna transfer pages', note: 'Airport, hotels and the cruise port' },
    { href: '/bologna-transfer/bologna-airport-to-ravenna-cruise-port', label: 'Airport to Ravenna cruise port', note: 'The cruise journey in detail' },
    { href: '/bologna-transfer/ravenna-cruise-port-to-bologna-airport', label: 'Cruise port back to the airport', note: 'Disembarkation mornings' },
    { href: '/bologna-transfer/bologna-airport-to-savhotel-fiera-bologna', label: 'Airport to the Fiera district', note: 'For BolognaFiere' },
    { href: '/bologna-transfer/bologna-airport-to-grand-hotel-majestic-gia-baglioni', label: 'Airport to the historic centre', note: 'Inside the ZTL' },
    { href: '/route/bologna-to-florence-taxi', label: 'Bologna to Florence', note: 'Across the Apennines' },
    { href: '/route/rome-to-bologna-taxi', label: 'Rome to Bologna', note: 'The long north-south run' },
    { href: '/beach-transfer/rimini-beach-taxi', label: 'Rimini beach transfers', note: 'On the Adriatic coast' },
    { href: '/blog/bologna-airport-blq-guide', label: 'Bologna Airport guide', note: 'Background on BLQ' },
    { href: '/blog/bologna-airport-to-florence', label: 'BLQ to Florence, compared', note: 'Train, coach or car' },
    { href: '/blog/emilia-romagna-road-trip', label: 'Emilia-Romagna by road', note: 'What is near what' },
    { href: '/blog/ravenna-day-trip-from-bologna', label: 'Ravenna from Bologna', note: 'The mosaics, not the port' },
    { href: '/blog/bologna-airport-luggage-lounges', label: 'Luggage and lounges at BLQ', note: 'Practical airport detail' },
    { href: '/services/airport-transfers', label: 'Airport transfers in Italy', note: 'How airport bookings work' },
];

export default function BolognaMarconiAirportPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Bologna Airport Transfers and Taxi Service"
                description="Private transfer and taxi service to and from Bologna Guglielmo Marconi Airport (BLQ), for journeys to Bologna city centre, Bologna Centrale, the BolognaFiere district, Modena, Parma, Ferrara, Ravenna, Rimini and Florence. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
                url={CANONICAL}
                image={HERO_IMAGE}
            />

            {/* ── A. Hero ──────────────────────────────────────────────────── */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <Image src={HERO_IMAGE} alt={HERO_ALT} fill priority className="object-cover object-center" sizes="100vw" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E] via-[#0F1C2E]/92 to-[#0F1C2E]/50" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-20 md:pt-36 md:pb-28">
                    <Breadcrumb
                        items={[
                            { name: 'Home', item: '/' },
                            { name: 'Airports', item: '/airport' },
                            { name: 'Bologna', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Guglielmo Marconi · BLQ
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service from Bologna Airport
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Request a private transfer from BLQ to a Bologna address, to Bologna
                            Centrale, to BolognaFiere, or on to Modena, Parma, Ravenna, Rimini and
                            Florence — with a meet and greet at arrivals and your flight tracked.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Bologna is the one airport where we will tell you to consider the train
                            first. It is genuinely good. This page sets out when it is the right
                            answer and when a car is — then quotes your journey either way.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#bologna-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Bologna Airport Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Ask About Your BLQ Journey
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
                            { k: 'Code on your ticket', v: 'BLQ' },
                            { k: 'Full name', v: 'Bologna Guglielmo Marconi Airport' },
                            { k: 'Operator', v: 'Aeroporto G. Marconi di Bologna S.p.A.' },
                            { k: 'Serves', v: 'Bologna and Emilia-Romagna' },
                        ].map((f) => (
                            <div key={f.k} className="border-l-2 border-gold pl-5">
                                <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">{f.k}</p>
                                <p className="text-navy font-semibold leading-snug">{f.v}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-start">
                        <div>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                A small airport that is mostly a junction
                            </h2>
                            <div className="space-y-5 text-gray-600 leading-relaxed">
                                <p>
                                    Bologna Marconi is compact, and that is the point of it. Few
                                    people land here because Bologna was the only option; they land
                                    here because it is the practical way into Emilia-Romagna, or a
                                    quieter back door to Tuscany, or because the city is one of
                                    Italy&apos;s great rail junctions and the real journey starts at
                                    Bologna Centrale.
                                </p>
                                <p>
                                    That changes what an airport transfer page should do. The
                                    question is rarely &ldquo;how do I get into town&rdquo; — the
                                    airport has an excellent answer to that already. It is
                                    &ldquo;where am I actually going, and what gets me there with my
                                    luggage and my connection intact&rdquo;.
                                </p>
                                <p>
                                    So the next section is a decision, not a sales pitch. Four
                                    shapes of journey leave this airport, and they want different
                                    things from you.
                                </p>
                            </div>
                        </div>

                        <div className="bg-navy rounded-2xl p-7 text-white">
                            <div className="flex items-center gap-3 mb-4">
                                <AlertTriangle className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="font-bold">What we have not told you</h3>
                            </div>
                            <p className="text-white/70 text-sm leading-relaxed mb-4">
                                This page publishes no distance from the airport to the city, no
                                terminal count, and no road journey time to anywhere. The airport
                                operator states none of them, and the figures that used to sit here
                                had no source behind them.
                            </p>
                            <p className="text-white/50 text-xs leading-relaxed">
                                A realistic time for your journey comes with your quotation, where
                                it can account for the hour, the day and where exactly you are
                                going.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── C. SIGNATURE: the decision guide ─────────────────────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Start here
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four journeys leave Bologna Airport. Which is yours?
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            Work out which one you are making before you compare anything else. The
                            right transport for the first is often wrong for the third.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {decisionPaths.map((p, i) => (
                            <div
                                key={p.key}
                                className="grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-8 items-start bg-white/[0.04] border border-white/10 rounded-2xl p-6 md:p-8 hover:border-gold/40 transition"
                            >
                                <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-3">
                                    <span className="shrink-0 w-12 h-12 rounded-xl bg-gold grid place-items-center">
                                        <p.icon className="w-6 h-6 text-navy" aria-hidden="true" />
                                    </span>
                                    <span className="text-white/25 font-montserrat text-3xl font-bold leading-none">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <div>
                                    <p className="text-gold text-[0.65rem] font-bold uppercase tracking-[0.25em] mb-2">
                                        {p.step}
                                    </p>
                                    <h3 className="text-white font-bold text-xl mb-3 leading-snug">{p.title}</h3>
                                    <p className="text-white/60 text-sm leading-relaxed mb-4">{p.body}</p>
                                    <p className="text-white/40 text-sm leading-relaxed italic">{p.note}</p>
                                </div>

                                <div className="md:w-56 md:border-l md:border-white/10 md:pl-8">
                                    <p className="text-white/35 text-[0.65rem] font-bold uppercase tracking-[0.2em] mb-3">
                                        Pages for this
                                    </p>
                                    <ul className="space-y-2.5">
                                        {p.links.map((l) => (
                                            <li key={l.href}>
                                                <Link
                                                    href={l.href}
                                                    className="text-white/85 text-sm hover:text-gold transition inline-flex items-start gap-1.5"
                                                >
                                                    <ChevronRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-gold" />
                                                    {l.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── D. Ravenna cruise port — the proven demand ───────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-5xl mx-auto px-5">
                    <div className="border border-gray-200 rounded-2xl p-8 md:p-10">
                        <div className="flex items-center gap-3 mb-5">
                            <Ship className="w-6 h-6 text-gold" aria-hidden="true" />
                            <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold">
                                Flying into Bologna for a cruise
                            </h2>
                        </div>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Ravenna&apos;s cruise terminal is the single journey we are asked for
                            most often out of Bologna, and it is the reason a good many people land
                            at BLQ at all. It is a road journey east to the Adriatic, and the
                            deadline belongs to your cruise line, not to the traffic.
                        </p>

                        <div className="grid sm:grid-cols-3 gap-5 mb-7">
                            {[
                                { icon: Ship, t: 'Name the ship', b: 'The vessel and its sailing time. Ports run to the ship’s schedule, not the other way round.' },
                                { icon: Clock, t: 'Work back from boarding close', b: 'Not from departure. Boarding shuts well before the ship moves.' },
                                { icon: PlaneTakeoff, t: 'Book the return too', b: 'Disembarkation mornings are busy. The run back to BLQ or a Bologna hotel is arranged the same way.' },
                            ].map((c) => (
                                <div key={c.t} className="bg-[#F8F9FB] rounded-xl p-5">
                                    <c.icon className="w-5 h-5 text-gold mb-3" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-sm mb-1.5">{c.t}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{c.b}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {[
                                { l: 'Airport to Ravenna cruise port', h: '/bologna-transfer/bologna-airport-to-ravenna-cruise-port' },
                                { l: 'Cruise port to the airport', h: '/bologna-transfer/ravenna-cruise-port-to-bologna-airport' },
                                { l: 'Bologna hotels to the port', h: '/bologna-transfer/bologna-hotels-to-ravenna-cruise-port' },
                            ].map((x) => (
                                <Link
                                    key={x.h}
                                    href={x.h}
                                    className="inline-flex items-center gap-1.5 text-navy text-sm font-semibold border border-gray-200 rounded-full px-5 py-2.5 hover:border-gold hover:text-gold transition"
                                >
                                    {x.l}
                                    <ChevronRight className="w-3.5 h-3.5" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── E. Transport comparison ──────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Getting out of BLQ</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            The train is good. Here is when it is not the answer
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Bologna has one of the better airport rail links in Italy, and pretending
                            otherwise would not survive your first search. Everything below comes
                            from the airport operator or Marconi Express. No fares appear — ours or
                            anyone else&apos;s.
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
                        <h3 className="text-navy font-bold text-sm mb-2">Why there are no fares on this page</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Train and bus prices are set by the operators and change without anyone
                            telling us, so check the current ones with Marconi Express, TPER and the
                            airport directly. Our own transfers have no price list either: tell us
                            the journey and you get a quotation for it, which is fixed once you
                            accept it.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── F. Business and BolognaFiere ─────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Business travel</p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Arriving for BolognaFiere or a meeting
                            </h2>
                            <div className="space-y-5 text-gray-600 leading-relaxed">
                                <p>
                                    Bologna runs a serious exhibition calendar, and the fair district
                                    sits away from both the historic centre and the station. That is
                                    exactly the case a station-to-station link handles badly: you
                                    arrive at Bologna Centrale and the journey is not over.
                                </p>
                                <p>
                                    It is also the case where the paperwork matters. Each journey is
                                    quoted and invoiced on its own, which is normally what expense
                                    systems want, and an accepted quotation is a figure you can put
                                    in a claim before you travel rather than a meter reading you
                                    have to justify afterwards.
                                </p>
                                <p>
                                    If your arrival or departure is pinned to a stand build, a
                                    session time or a flight, say so when you ask. That is the part
                                    worth planning around.
                                </p>
                            </div>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href="/bologna-transfer/bologna-airport-to-savhotel-fiera-bologna"
                                    className="inline-flex items-center gap-1.5 text-navy text-sm font-semibold border border-gray-200 rounded-full px-5 py-2.5 hover:border-gold hover:text-gold transition"
                                >
                                    Airport to the Fiera district
                                    <ChevronRight className="w-3.5 h-3.5" />
                                </Link>
                                <Link
                                    href="/blog/ttg-travel-experience-rimini-transfer"
                                    className="inline-flex items-center gap-1.5 text-navy text-sm font-semibold border border-gray-200 rounded-full px-5 py-2.5 hover:border-gold hover:text-gold transition"
                                >
                                    Trade fairs on the coast
                                    <ChevronRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>

                        <div className="bg-[#F8F9FB] border border-gray-200 rounded-2xl p-7 md:p-8">
                            <div className="flex items-center gap-3 mb-5">
                                <Briefcase className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-navy font-bold">The ZTL, briefly</h3>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                Bologna&apos;s historic centre is a limited-traffic zone. All our
                                drivers hold NCC licences, the Italian private-hire category, but a
                                licence is not a universal pass: access depends on the street and
                                the hour, and some lanes in the centre are closed to every vehicle.
                            </p>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Send the exact address with your request and the drop-off point is
                                agreed with you in advance, rather than discovered at the end of a
                                street with your cases. It is the single most useful thing you can
                                tell us about a Bologna booking.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── G. Arrivals, departures and the waiting rules ────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Arrivals and departures</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            What we need, and what you can hold us to
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                        {[
                            { icon: PlaneLanding, title: 'Arriving at BLQ', intro: 'You are landing and need collecting.', list: arrivalInfo },
                            { icon: PlaneTakeoff, title: 'Departing from BLQ', intro: 'You are being collected and taken to the airport.', list: departureInfo },
                        ].map((c) => (
                            <div key={c.title} className="border border-gray-200 bg-white rounded-xl p-7 md:p-8">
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
                                    with you before the day. The airport designates no public meeting
                                    point for drivers, so it is agreed rather than assumed.
                                </p>
                            </div>
                            <div className="border-l-2 border-gold pl-5">
                                <h3 className="text-navy font-bold text-sm mb-2">Leaving a Bologna hotel</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    The allowance for a hotel or address pickup is 15 minutes from
                                    the agreed time — much shorter than the airport one — so be
                                    downstairs and ready. Tell us the pickup time you want rather
                                    than expecting one to be chosen for you.
                                </p>
                            </div>
                            <div className="border-l-2 border-gray-200 pl-5">
                                <h3 className="text-navy font-bold text-sm mb-2">Journeys outside normal hours</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Early and late journeys can be requested and are subject to
                                    availability. It is also when the Marconi Express is not
                                    running: the airport gives its hours as 05.40 to 24.00.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── H. Quotation ─────────────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Your quotation</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no published price list, because a run into the centre and a
                            run to the Adriatic coast are not the same job. Each quotation is
                            prepared individually — and once you accept it, it is fixed.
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

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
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

                        <div className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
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
                                applies. All drivers hold NCC licences.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── I. Booking ───────────────────────────────────────────────── */}
            <section id="bologna-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Bologna Airport Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing — including if you decide the train is the
                            better answer.
                        </p>
                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location — the airport, or your address.',
                                'Enter the destination, with the full address.',
                                'Add the travel date and time.',
                                'Tell us how many passengers and how much luggage.',
                                'Add your flight number where relevant.',
                                'Mention a train connection, a ship or an event time to plan around.',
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
                        <BookingForm sourceName="Bologna Airport Page" />
                    </div>
                </div>
            </section>

            {/* ── J. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Bologna Airport Transfers — Frequently Asked Questions"
                badge="Bologna Airport questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The city, the cruise port, the journeys out of Emilia-Romagna, and the
                        guides that cover BLQ in more detail than a transfer page should.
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
