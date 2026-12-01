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
    PlaneLanding, Car, Anchor, Ship, Footprints, Bus, TrainFront, Clock,
    Users, Luggage, MapPin, CalendarClock, Wallet, CreditCard, ChevronRight,
    MessageCircle, AlertTriangle, Building2,
} from 'lucide-react';

/**
 * /treviso-airport-to-venice-city-centre — page-specific override.
 *
 * ## Route ownership
 *
 * This URL was served by the shared root /[slug] template, which renders
 * VenetoTransferContent from veneto-transfer-data.ts. That data file powers
 * roughly a hundred Veneto routes, so it is NOT edited. A static segment
 * takes this one URL over without adding one and without affecting the other
 * ninety-nine, exactly as the airport and city overrides do. Confirmed after
 * build via the prerender manifest's srcRoute.
 *
 * ## Claims dropped
 *
 * Rendered by the old page via the shared template and page furniture:
 *
 *   "fixed price" x16        contradicts the quotation model
 *   "24/7" x5                NOT confirmed by the owner
 *   "free waiting" x5        the Terms set four different allowances, not a
 *                            blanket one; the airport figure does not apply
 *                            to every pickup
 *   "English-speaking" x2    NOT confirmed
 *   "Mercedes" x2            unverified fleet composition
 *   "~40 km", "~45-55 min"   veneto-transfer-data.ts describes its own
 *                            figures as "realistic approximations", which is
 *                            not a source. No road distance or journey time
 *                            is published here.
 *
 * ## The image
 *
 * The old hero was /images/venice airport.webp — an easyJet aircraft on an
 * apron. It was rejected during the /airport/venice rebuild for two reasons:
 * nothing records where it was taken, and the frame is dominated by another
 * company's livery. On a TREVISO page it is worse still, because the file is
 * named for a different airport entirely.
 *
 * The replacement is an aerial of the Venetian lagoon in which the Ponte
 * della Libertà causeway runs in from the right with traffic visible on it,
 * reaches the edge of the island, and stops. Everything beyond is water. It
 * is the argument of this page in a single frame, and it is unmistakably
 * Venice. 79 KB at 1600px as WebP.
 *
 * A second image, the licensed Venetian water taxi, is REUSED from the
 * /airport/venice rebuild rather than adding a download — it is already
 * deployed and cached.
 *
 * ## Sources
 *
 * OFFICIAL — ATVO, atvo.it/en/services-provided/airport-services/
 * treviso-airport-bus-express:
 *   - the service is the "Treviso Airport Bus Express"; the route label is
 *     "VENEZIA-MESTRE- TREVISO AEROPORTO A.CANOVA"
 *   - "A direct, fast and comfortable connection between Treviso Canova
 *     Airport, Mestre and Venice."
 *   - "From 10 August, with the new Route 351 service, you'll reach Mestre in
 *     just 30 minutes and Venice in just 40 minutes." The page does not give
 *     the year, so this is attributed to ATVO and flagged as needing a check
 *     against its timetable rather than presented as current fact.
 *   - tickets from an "ATVO automatic ticket machine located in the baggage
 *     claim area" and "ATVO ticket offices in the arrivals hall"
 *   - an ATVO "ticket office in Piazzale Roma, near the Carabinieri station"
 *   - ATVO does NOT state a numeric frequency, and does NOT state whether the
 *     coach terminates at Piazzale Roma. Neither is published here.
 *
 * NOT READABLE — trevisoairport.it returned HTTP 403 to every request. So
 * nothing on this page is attributed to the airport operator, and none of the
 * following is published: the operator company, a terminal count, a distance
 * from Treviso or Venice, an arrivals meeting point, or whether any rail
 * station serves the airport. The IATA code TSF is taken from ATVO's own page
 * title rather than asserted independently.
 *
 * OWN DOCUMENT — /terms-and-conditions sections 3, 4 and 5 for the waiting
 * allowances, the no-show rule, what an accepted quote covers, per-journey
 * invoicing, payment methods and the cancellation schedule.
 *
 * OWNER-CONFIRMED — a water taxi can be arranged on a customer's behalf
 * (2026-11-30). It remains a separate service at a separate price, subject to
 * availability, and no boat fare is published. The vaporetto is public
 * transport we do not book, and that distinction is kept.
 *
 * DELIBERATELY NOT PUBLISHED: any fare, ours or anyone else's; any road
 * journey time or distance; any claim that a vehicle reaches an island hotel;
 * any meet-and-greet procedure specific to Treviso, since the airport's own
 * site could not be read.
 */

const CANONICAL = '/treviso-airport-to-venice-city-centre';

const HERO_IMAGE = '/images/venice-lagoon-causeway.webp';
const HERO_ALT =
    'Aerial view of Venice on its islands in the lagoon, with the road and rail causeway running in from the right and ending at the edge of the city, and open water on every other side';

const TAXI_IMAGE = '/images/venice-licensed-water-taxi.jpg';
const TAXI_ALT =
    'The side of a wooden Venetian water taxi at its moorings, carrying the yellow Comune di Venezia licence plate that marks a public hire boat';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Treviso%20Airport%20to%20Venice%20transfer.';

export const metadata: Metadata = {
    // 68 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template. Primary intent first, then the
    // service, then the brand.
    title: { absolute: 'Treviso Airport to Venice Transfer — Private Taxi | Italy Taxi Service' },
    description:
        'Private transfer from Treviso Airport (TSF) towards Venice. The road ends at Piazzale Roma or the Tronchetto, where the car-free city begins. Get a quote.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Treviso Airport to Venice Transfer — Private Taxi | Italy Taxi Service',
        description:
            'Private road transfer from Treviso Airport (TSF) towards Venice, ending at Piazzale Roma or the Tronchetto, with the onward water or walking leg explained.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── Journey at a glance. Only figures that could be verified appear; the
      road distance and time deliberately do not. ───────────────────────── */

const glance = [
    { k: 'From', v: 'Treviso Airport (TSF)', n: 'Antonio Canova, beside Treviso' },
    { k: 'Road ends at', v: 'Piazzale Roma or Tronchetto', n: 'Agreed with you before the day' },
    { k: 'Then', v: 'Boat or on foot', n: 'A separate leg into the car-free centre' },
    { k: 'Quoted', v: 'Per journey', n: 'Fixed once you accept it' },
];

/* ── SIGNATURE: the journey as a timeline with a hard car-free boundary.
      Steps 1-4 are ours; step 5 is not, and the layout says so. ────────── */

const journey = [
    { n: '01', icon: PlaneLanding, t: 'You land at Treviso', d: 'Send the flight number with your request so the pickup is planned around the arrival rather than a guessed time.' },
    { n: '02', icon: Users, t: 'You meet your driver', d: 'The meeting arrangement and a contact number are confirmed with you before the day. We do not publish a meeting spot here, because the airport’s own site could not be read.' },
    { n: '03', icon: Car, t: 'The road transfer', d: 'One vehicle, your group, your luggage, straight through without a change or a timetable.' },
    { n: '04', icon: Anchor, t: 'The road ends', d: 'At Piazzale Roma or the Tronchetto. These are the furthest points any car, taxi or coach can reach.', terminus: true },
    { n: '05', icon: Footprints, t: 'Into the city', d: 'By water taxi, by vaporetto, or on foot across the bridges — a separate leg with its own cost.', beyond: true },
];

/* ── Where a vehicle can actually stop. Each href confirmed against the
      build manifest. ───────────────────────────────────────────────────── */

const dropoffs = [
    {
        name: 'Piazzale Roma',
        role: 'The usual drop-off',
        body: 'The square at the head of the causeway, and the standard arrival point for the historic centre. Vaporetto lines, the People Mover and the footbridge towards Santa Lucia all start here, so most island hotels are reached from it.',
        href: '/treviso-airport-to-piazzale-roma',
        label: 'Treviso Airport to Piazzale Roma',
    },
    {
        name: 'Tronchetto',
        role: 'The alternative terminus',
        body: 'The artificial island beside Piazzale Roma, used for parking and boat connections. Depending on where you are going and how you intend to continue, it can be the better handover point.',
        href: '/treviso-airport-to-tronchetto',
        label: 'Treviso Airport to Tronchetto',
    },
];

const notTheSame = [
    {
        name: 'Venice Mestre',
        body: 'Mainland, and ordinary roads. A vehicle reaches the hotel entrance with no water leg at all. People book a Mestre hotel believing it is Venice and are surprised by the connection.',
        href: '/treviso-airport-to-mestre',
    },
    {
        name: 'Santa Lucia station',
        body: 'On the island side of the Grand Canal, facing Piazzale Roma. The road reaches Piazzale Roma; the station itself is crossed to on foot over the bridge, or reached by boat.',
        href: '/treviso-airport-to-santa-lucia-train-station',
    },
    {
        name: 'Venice cruise port',
        body: 'A working port rather than a district. Confirm your terminal when you book, because they are not in the same place.',
        href: '/treviso-airport-to-venice-cruise-port',
    },
];

/* ── Comparison. ATVO detail is operator-sourced; no fares anywhere. ──── */

const options = [
    {
        icon: Car,
        name: 'Private road transfer',
        detail: 'Arranged in advance for a named passenger, with the vehicle matched to your group and luggage, and a price agreed before you travel. It runs to your flight rather than to a timetable, and it carries you and your bags in one go to the vehicle terminus.',
        warn: 'It still ends where every road ends. It does not reach an island hotel, and the onward boat or walk is a separate leg.',
        suits: 'Groups and families, heavy luggage, early or late arrivals, and anyone who would rather not work out a connection after a flight.',
        source: 'What this page offers',
    },
    {
        icon: Bus,
        name: 'ATVO airport coach',
        detail: 'ATVO runs the "Treviso Airport Bus Express", which it describes as "a direct, fast and comfortable connection between Treviso Canova Airport, Mestre and Venice". Tickets come from a machine in the baggage claim area or the ticket offices in arrivals, and ATVO also has a ticket office at Piazzale Roma.',
        warn: 'ATVO advertises reaching Mestre in 30 minutes and Venice in 40 with its Route 351 service, but its page does not date that claim — check the current timetable. It publishes no frequency, and it is a scheduled coach, so it leaves when it leaves rather than when you land.',
        suits: 'Travelling light, flexible on timing, happy to wait for a departure.',
        source: 'ATVO',
    },
    {
        icon: TrainFront,
        name: 'Rail, via a connection',
        detail: 'Trains serve Venice well, but not from this airport directly — reaching the rail network from Treviso Airport means getting to a station first, which makes rail a two-stage option rather than a one-seat ride.',
        warn: 'We could not read the airport operator’s own site, so nothing specific about rail arrangements at Treviso is published here. Check with the airport before planning around it.',
        suits: 'Travellers already heading somewhere else in the Veneto by train.',
        source: 'Stated as a gap, not a fact',
    },
];

/* ── Terms-backed. ──────────────────────────────────────────────────────── */

const waitingPolicy = [
    { k: 'International flights', v: '60 minutes from actual landing time', emphasis: true },
    { k: 'Domestic flights', v: '30 minutes from actual landing time' },
    { k: 'Hotel or address pickups', v: '15 minutes from the scheduled time' },
    { k: 'Train station pickups', v: '60 minutes from your train’s arrival' },
];

const quoteIncludes = [
    'Motorway tolls and road charges',
    'Fuel and parking',
    'Waiting time within the complimentary period',
    'No charge added at the end without prior agreement',
];

const quoteFactors = [
    { icon: MapPin, label: 'Where the road ends', body: 'Piazzale Roma or the Tronchetto, agreed from your destination.' },
    { icon: CalendarClock, label: 'Date and time', body: 'When you land, taken from the flight rather than guessed.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky — it matters more here, because bags cross bridges on foot.' },
    { icon: Ship, label: 'A water taxi, if you want one', body: 'Quoted separately alongside the road leg, subject to availability.' },
    { icon: Car, label: 'Extra stops', body: 'Mestre or another address on the way changes the journey.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ─────── */

const faqs = [
    {
        q: 'Can a car drive into Venice city centre?',
        a: 'No, and no other car can either. The historic centre is car-free: every road vehicle stops at Piazzale Roma or the Tronchetto, and the rest of the journey is made by boat or on foot. That is a feature of the city, not a limitation of any particular operator.',
    },
    {
        q: 'Where exactly does the transfer from Treviso Airport end?',
        a: 'At Piazzale Roma or the Tronchetto, whichever suits your destination and how you intend to continue. The drop-off point is agreed with you as part of the quotation rather than decided on arrival, so send the hotel name and its full address with your request.',
        link: { text: 'Treviso Airport to Piazzale Roma', href: '/treviso-airport-to-piazzale-roma' },
    },
    {
        q: 'Is a water taxi included in the transfer price?',
        a: 'No. The quotation covers the road journey. A water taxi can be arranged on your behalf if you ask when you request the transfer, subject to availability, but it is a separate service with its own cost and is quoted separately — the boats are run by other businesses. If you would rather take the vaporetto or walk, tell us the time you need to be at the water and the road leg is planned around that.',
    },
    {
        q: 'Should I choose Piazzale Roma or the Tronchetto?',
        a: 'Piazzale Roma is the usual choice: it is the head of the causeway and the point most island hotels are reached from, with vaporetto lines, the People Mover and the footbridge towards Santa Lucia all starting there. The Tronchetto is the alternative and can suit some destinations better. Send your address and we will tell you which makes more sense before you book.',
        link: { text: 'Treviso Airport to Tronchetto', href: '/treviso-airport-to-tronchetto' },
    },
    {
        q: 'Can I take my luggage across the bridges?',
        a: 'You can, but Venice is bridges and steps, and a wheeled case is heavy work over them. It is the single biggest reason people choose a boat for the last leg rather than walking. Tell us how many cases you have when you ask, because it genuinely changes which onward option is sensible.',
    },
    {
        q: 'What happens if my flight is delayed?',
        a: 'Send the flight number with your request and the pickup is worked from the arrival. Our Terms include complimentary waiting of 60 minutes from actual landing on international flights and 30 minutes on domestic ones. Be aware of the other half of that rule: if you have not appeared or made contact within the complimentary period, the driver may leave and the booking is treated as a no-show.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
    {
        q: 'How does the transfer compare with the airport coach?',
        a: 'ATVO runs a coach it calls the Treviso Airport Bus Express, connecting the airport with Mestre and Venice, with tickets sold in the baggage claim area and the arrivals hall. It is the cheaper option and a sensible one if you are travelling light. A private transfer is arranged around your flight rather than a timetable, takes your group and luggage in one vehicle, and does not require you to wait for a departure. Neither reaches an island hotel.',
    },
    {
        q: 'Is my hotel in Venice or in Mestre?',
        a: 'Worth checking before you travel, because they are not the same journey. Mestre is the mainland part of the comune, reached by ordinary roads, so a vehicle takes you to the hotel entrance with no water leg at all. The historic island does not work that way. People book a Mestre hotel believing it is Venice and are caught out by the connection.',
        link: { text: 'Treviso Airport to Mestre', href: '/treviso-airport-to-mestre' },
    },
    {
        q: 'How is the price calculated?',
        a: 'From the pickup and destination, the date and time, the number of passengers, the luggage and any extra stop. There is no price list. Once you accept the quotation it is fixed and all-inclusive under our Terms — tolls, road charges, fuel, parking and waiting within the complimentary period are inside it, and nothing is added at the end without your prior agreement.',
    },
    {
        q: 'Can I book the return journey back to Treviso Airport?',
        a: 'Yes, and leaving the island needs more thought than arriving. A vehicle cannot collect you from an island hotel, so you reach Piazzale Roma or the Tronchetto by boat or on foot first and the car meets you there at an agreed time. Work backwards from the flight and send the pickup point with your request.',
        link: { text: 'Venice city centre to Treviso Airport', href: '/venice-city-centre-to-treviso-airport' },
    },
];

const relatedLinks = [
    { href: '/airport/treviso', label: 'Treviso Airport transfers', note: 'All journeys from TSF' },
    { href: '/venice-city-centre-to-treviso-airport', label: 'Venice to Treviso Airport', note: 'The return direction' },
    { href: '/treviso-airport-to-piazzale-roma', label: 'Airport to Piazzale Roma', note: 'The usual drop-off' },
    { href: '/treviso-airport-to-tronchetto', label: 'Airport to Tronchetto', note: 'The alternative terminus' },
    { href: '/treviso-airport-to-mestre', label: 'Airport to Mestre', note: 'Mainland, door to door' },
    { href: '/treviso-airport-to-santa-lucia-train-station', label: 'Airport to Santa Lucia', note: 'For onward rail' },
    { href: '/treviso-airport-to-venice-cruise-port', label: 'Airport to the cruise port', note: 'For sailings' },
    { href: '/treviso-airport-to-murano', label: 'Airport to Murano', note: 'A lagoon island' },
    { href: '/treviso-airport-to-lido-di-venezia', label: 'Airport to the Lido', note: 'Reached by boat' },
    { href: '/airport/venice', label: 'Venice Marco Polo Airport', note: 'The other Venice airport' },
    { href: '/venice-marco-polo-airport-to-venice-city-centre', label: 'Marco Polo to Venice', note: 'If you land at VCE' },
    { href: '/city/venice', label: 'Venice transfers', note: 'Journeys around the city' },
    { href: '/blog/venice-airport-to-hotel-no-roads-guide', label: 'Reaching a hotel with no road', note: 'The island problem explained' },
    { href: '/blog/vaporetto-vs-water-taxi-venice', label: 'Vaporetto or water taxi?', note: 'Choosing the boat leg' },
];

export default function TrevisoAirportToVeniceCityCentrePage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Treviso Airport to Venice City Centre Private Transfer"
                description="Private road transfer from Treviso Airport (TSF, Antonio Canova) to Venice. Venice's historic centre is car-free, so the road journey ends at Piazzale Roma or the Tronchetto, the furthest points a vehicle can reach, and the final leg into the city is made by water taxi, vaporetto or on foot. A water taxi can be arranged on request as a separate service. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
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
                            { name: 'Treviso Airport', item: '/airport/treviso' },
                            { name: 'Venice City Centre', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Treviso TSF → Venice
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.2rem] font-semibold leading-[1.12] mb-6">
                            Treviso Airport to Venice City Centre Private Transfer
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            A private car from Treviso Airport to the edge of Venice — Piazzale
                            Roma or the Tronchetto — with your group and your luggage in one
                            vehicle and no timetable to catch.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Look at the causeway behind this text: it runs in, reaches the island
                            and stops. That is where every road transfer to Venice ends, ours
                            included, and this page is honest about what happens next.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#treviso-quote"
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
                                Ask About Your Venice Address
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. Journey at a glance ───────────────────────────────────── */}
            <section className="bg-white border-b border-gray-100 py-10">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {glance.map((g) => (
                            <div key={g.k} className="border-l-2 border-gold pl-5">
                                <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">{g.k}</p>
                                <p className="text-navy font-semibold leading-snug">{g.v}</p>
                                <p className="text-gray-500 text-xs leading-relaxed mt-1">{g.n}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mt-8 max-w-3xl">
                        No road distance or journey time appears on this page. The figures the old
                        version carried came from a data file that describes its own numbers as
                        approximations, which is not a source — and a time you might plan a flight
                        around should be better than that. A realistic one comes with your
                        quotation.
                    </p>
                </div>
            </section>

            {/* ── C. SIGNATURE: the journey, with the car-free wall ────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">How it works</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Five steps, and a wall in the middle of them
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            The first four are the transfer you are booking. The fifth is a
                            different kind of transport, and the boundary between them is the
                            whole reason this page exists.
                        </p>
                    </div>

                    {/* Horizontal on desktop, vertical on mobile */}
                    <ol className="grid md:grid-cols-5 gap-5 md:gap-3">
                        {journey.map((s) => (
                            <li
                                key={s.n}
                                className={`relative rounded-2xl p-6 border ${
                                    s.beyond
                                        ? 'bg-transparent border-dashed border-white/25'
                                        : 'bg-white/[0.05] border-white/10'
                                } ${s.terminus ? 'md:border-r-2 md:border-r-gold' : ''}`}
                            >
                                <span
                                    className={`font-montserrat text-3xl font-bold leading-none block mb-4 ${
                                        s.beyond ? 'text-white/20' : 'text-gold/35'
                                    }`}
                                >
                                    {s.n}
                                </span>
                                <s.icon
                                    className={`w-5 h-5 mb-3 ${s.beyond ? 'text-white/40' : 'text-gold'}`}
                                    aria-hidden="true"
                                />
                                <h3 className={`font-bold mb-2 leading-snug ${s.beyond ? 'text-white/65' : 'text-white'}`}>
                                    {s.t}
                                </h3>
                                <p className="text-white/50 text-sm leading-relaxed">{s.d}</p>

                                {s.terminus && (
                                    <p className="mt-4 inline-flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold bg-gold/10 border border-gold/25 rounded-full px-3 py-1.5">
                                        Our part ends here
                                    </p>
                                )}
                                {s.beyond && (
                                    <p className="mt-4 inline-flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white/45 border border-white/20 rounded-full px-3 py-1.5">
                                        Separate leg
                                    </p>
                                )}
                            </li>
                        ))}
                    </ol>

                    <p className="text-white/40 text-sm mt-10 leading-relaxed max-w-3xl">
                        A water taxi for step five can be arranged on your behalf if you ask when
                        you book — it is quoted separately, subject to availability, and no boat
                        fare is published here because the boats belong to other businesses. The
                        vaporetto is public transport and you board it yourself.
                    </p>
                </div>
            </section>

            {/* ── D. Where the vehicle can stop ────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Drop-off points</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Two places a car can reach, and three that are not the same thing
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            People use these names interchangeably and they are not
                            interchangeable. Which one you want changes the booking.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                        {dropoffs.map((d) => (
                            <div key={d.name} className="border-2 border-gold/30 rounded-2xl p-7 md:p-8 bg-gold/[0.04]">
                                <h3 className="text-navy font-bold text-xl mb-1">{d.name}</h3>
                                <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.18em] mb-4">{d.role}</p>
                                <p className="text-gray-600 text-sm leading-relaxed mb-5">{d.body}</p>
                                <Link href={d.href} className="text-navy text-sm font-semibold hover:text-gold transition inline-flex items-center gap-1">
                                    {d.label}
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>

                    <div className="grid md:grid-cols-3 gap-5">
                        {notTheSame.map((x) => (
                            <div key={x.name} className="border border-gray-200 rounded-xl p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <Building2 className="w-4 h-4 text-gray-400" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-[0.95rem]">{x.name}</h3>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4">{x.body}</p>
                                <Link href={x.href} className="text-gray-500 text-sm font-semibold hover:text-gold transition inline-flex items-center gap-1">
                                    See that route
                                    <ChevronRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── E. After the road ends ───────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[1fr_0.8fr] gap-12 items-center">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">The last leg</p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Getting from the car to your door
                            </h2>
                            <div className="space-y-4">
                                {[
                                    { i: Ship, t: 'A private water taxi', b: 'A licensed motor launch that can reach a canal landing close to many hotels. We can arrange one alongside the road transfer if you ask, subject to availability — quoted separately, because the boats are operated by other businesses.' },
                                    { i: Anchor, t: 'The vaporetto', b: 'The public waterbus. Scheduled, with fixed landings, and much the cheapest. You buy the ticket and board it yourself; we do not book it.' },
                                    { i: Footprints, t: 'On foot', b: 'Realistic if you are staying near Piazzale Roma and travelling light. Less so further in — Venice is bridges and steps, and luggage makes that honest assessment matter.' },
                                ].map((o) => (
                                    <div key={o.t} className="flex gap-4 bg-white rounded-xl p-5 border border-gray-100">
                                        <o.i className="w-5 h-5 text-gold shrink-0 mt-1" aria-hidden="true" />
                                        <div>
                                            <h3 className="text-navy font-bold text-sm mb-1">{o.t}</h3>
                                            <p className="text-gray-600 text-sm leading-relaxed">{o.b}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed mt-6">
                                Send the hotel name and its full address with your request and we
                                will tell you which of the three actually suits it, rather than
                                leaving you to work it out at the kerb.
                            </p>
                        </div>

                        <div>
                            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                                <Image
                                    src={TAXI_IMAGE}
                                    alt={TAXI_ALT}
                                    fill
                                    loading="lazy"
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 38vw"
                                />
                            </div>
                            <p className="text-gray-400 text-xs leading-relaxed mt-4">
                                A licensed Venetian water taxi. The yellow plate is the Comune di
                                Venezia licence that marks it as a public hire boat.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── F. Comparison ────────────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Ways to make this journey</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            A car is not the only option, or always the right one
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            No fares appear below — ours or anyone else&apos;s. The coach details
                            come from ATVO, which runs it.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {options.map((o) => (
                            <div key={o.name} className="grid md:grid-cols-[auto_1fr_1fr] gap-5 md:gap-8 items-start bg-[#F8F9FB] rounded-xl p-6 md:p-7 border border-gray-100">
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
                                    <p className="text-gray-400 text-xs mt-2 italic">Source: {o.source}</p>
                                </div>
                                <div className="md:border-l md:border-gray-200 md:pl-8">
                                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">Best when</p>
                                    <p className="text-gray-600 text-sm leading-relaxed">{o.suits}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#F8F9FB] border border-gray-200 rounded-xl p-6 max-w-3xl mt-8">
                        <h3 className="text-navy font-bold text-sm mb-2">What we could not check</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Treviso Airport&apos;s own website refused every request while this
                            page was written, so nothing here is attributed to the airport
                            operator — not a terminal count, not a distance, not an arrivals
                            meeting point, not its rail arrangements. The code TSF comes from
                            ATVO&apos;s page. Check anything airport-side with the airport itself.
                        </p>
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
                            There is no price list. Each journey is quoted on its own details —
                            and once you accept the quotation, it is fixed.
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
                                From our published Terms. Four allowances, not one — and for this
                                journey it is the first row.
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

            {/* ── H. Booking ───────────────────────────────────────────────── */}
            <section id="treviso-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Treviso to Venice Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing.
                        </p>

                        <div className="bg-gold/10 border border-gold/30 rounded-xl p-5 mb-9">
                            <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">
                                Send the hotel address, not just &ldquo;Venice&rdquo;
                            </p>
                            <p className="text-white/80 text-sm leading-relaxed">
                                It decides whether the drop-off is Piazzale Roma or the Tronchetto,
                                and whether the last leg is a boat or a short walk. It is the one
                                detail that makes the quote fit the journey.
                            </p>
                        </div>

                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter Treviso Airport as the pickup.',
                                'Enter the destination, with the hotel name and full address.',
                                'Add the arrival date and your flight number.',
                                'Tell us how many passengers and how many cases.',
                                'Say if you would like a water taxi arranged for the last leg.',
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
                        <BookingForm sourceName="Treviso Airport to Venice City Centre" />
                    </div>
                </div>
            </section>

            {/* ── I. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Treviso Airport to Venice — Frequently Asked Questions"
                badge="Treviso to Venice questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related transfers</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The same airport to other destinations, the return direction, and the other
                        Venice airport.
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
