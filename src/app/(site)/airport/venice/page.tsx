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
    Plane, PlaneLanding, PlaneTakeoff, Bus, Car, Ship, Waves, Anchor,
    Landmark, Mountain, Building2, TrainFront, Footprints, ChevronRight,
    MessageCircle, MapPin, Users, Luggage, CalendarClock, AlertTriangle,
} from 'lucide-react';

/**
 * /airport/venice — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared airport/[slug] template. A static segment
 * takes the URL over without adding one, exactly as /airport/bergamo,
 * /airport/turin, /airport/milan-malpensa, /airport/rome-ciampino and
 * /airport/naples already do. Confirmed after build via the prerender
 * manifest's srcRoute. Neither the template nor page-data.ts is touched, so
 * every other airport page renders exactly as before.
 *
 * ## Claims dropped
 *
 * The shared airportRichData['venice'] block and the page-data entry carry a
 * large set of claims. None of the following is republished here:
 *
 *   "has a single terminal"                 no readable source states a count
 *   "name-board area ... directly after
 *     the baggage carousel exit"            precise meeting spot unverified
 *   "first 60 minutes of waiting ...
 *     included free of charge"              unverified
 *   "our team monitors flood alerts
 *     proactively" (acqua alta)             no such operational process is
 *                                           verified; this is the single most
 *                                           specific unsupported claim on the
 *                                           old page
 *   "we will coordinate an alternative
 *     drop-off ... at no extra cost"        unverified, and a pricing promise
 *   "Water taxi connections (EUR 80-110)"   unverified fare for a service we
 *                                           do not sell
 *   "luggage porter services (facchini)
 *     meet at Piazzale Roma to assist"      LUGGAGE ASSISTANCE — the owner has
 *                                           confirmed this is NOT provided
 *   "Fixed pricing confirmed before you
 *     land" / "no meters"                   contradicts the quotation model
 *   "24/7 availability — early and late
 *     flights covered"                      NOT confirmed — see below
 *   20-30 min to Piazzale Roma, 15-20 to
 *     Mestre, 1h20 Verona, 45-55 Padova,
 *     25-35 Treviso, 2h30 Cortina          none verifiable; none published
 *   sedan 3 pax + 2 bags, minivan 7 + 7     unverified fleet inventory
 *   "English-speaking drivers"              unverified
 *   "we navigate the complex logistics
 *     so you don't have to"                 unsupported capability claim
 *
 * Owner-confirmed and therefore stated: meet and greet at arrivals, flight
 * tracking, and NCC-licensed drivers.
 *
 * Owner-corrected and therefore absent:
 *   - 24/7. Cover is "subject to availability", so journeys outside normal
 *     hours are described as requestable, never guaranteed.
 *   - Luggage assistance. The owner has confirmed this is NOT provided. It
 *     must never appear on this page in any form — including the "porter"
 *     and "facchini" wording the old Venice copy used, which is the same
 *     claim under a local name.
 *
 * ## The water leg — owner-confirmed, with limits
 *
 * The owner confirmed on 2026-11-30 that a water taxi CAN be arranged on a
 * customer's behalf. The page states that, and the first draft's wording
 * ("you arrange it with them") was corrected.
 *
 * Three limits still apply and must not be eroded:
 *   - It is a SEPARATE service and a SEPARATE price. It is never folded into
 *     the road quotation, because the road leg and the boat leg are priced by
 *     different businesses.
 *   - No fare, anywhere. Water taxi pricing is not ours to publish, and the
 *     old "EUR 80-110" figure had no source.
 *   - No guaranteed availability. Like every other journey it is requestable,
 *     subject to availability — never promised.
 * The vaporetto is public transport with fixed stops and is not something we
 * book; that distinction stays.
 *
 * ## Sources
 *
 * The airport operator's own site, veneziaairport.it, returns HTTP 403 to
 * automated requests, so nothing could be read from it and nothing is
 * attributed to it. The same applies to ACTV/AVM (connection refused) and
 * Venezia Unica (HTTP 200, empty body). Where those operators are the
 * authority, this page says to check with them rather than inventing detail.
 *
 * OFFICIAL — ATVO, at atvo.it/en/services-provided/airport-services/
 * venice-airport-bus-express:
 *   - the service is called "Venice airport bus express"; the page title is
 *     "Venice Airport VCE Bus to Venice and Mestre"
 *   - routes listed as "S.DONA'-VENEZIA-MESTRE-M.POLO-TREVISO-CORTINA" and
 *     "AEROPORTO MARCO POLO-MESTRE"
 *   - "stop no. 3 for Venice and no. 4 for Mestre"
 *   - tickets from "ATVO automatic ticket machines located in the baggage
 *     claim area" and "ATVO ticket offices in the arrivals hall (the main one
 *     is open from 8:00 a.m. to 11:45 p.m.)"
 *   - "Each passenger may travel with unlimited baggage, including carry-on
 *     and checked baggage, at no additional cost."
 *   - ATVO does NOT state a journey time, a numeric frequency, Piazzale Roma
 *     as a bus stop, or Mestre railway station as a stop. None is published
 *     here.
 *
 * OFFICIAL — Alilaguna, at alilaguna.it/en/linee and /en/linee/blue-line:
 *   - three airport lines: "Blue Line", "Orange Line" and "Red Line (summer
 *     seasonal)"
 *   - "The Blue Line connects Marco Polo Airport with Murano, Lido and
 *     several areas of Venice city center"
 *   - Blue Line stops include Murano Colonna, F.te Nove, Lido S.M.E.,
 *     San Zaccaria, San Marco (Giardinetti), Zattere, Tronchetto and
 *     Railway Station (S. Lucia)
 *   - Orange Line stops include Guglie, San Stae, Rialto, Ca' Rezzonico and
 *     Santa Maria del Giglio
 *   - Alilaguna does NOT state journey times or frequencies on those pages.
 *     None is published here.
 *
 * SECONDARY — Wikipedia, used only where the operator could not be reached,
 * and labelled as approximate in the copy: the codes VCE and LIPZ, the
 * operator SAVE S.p.A., and the location "near the village of Tessera, a
 * frazione of the comune of Venice located about 7.5 kilometres (4.7 miles)
 * northeast of Venice city centre".
 *
 * DELIBERATELY NOT PUBLISHED:
 *   - Any ACTV bus line number or Aerobus detail. Every ACTV/AVM/Venezia
 *     Unica page failed to load, and the only figures available came from
 *     ticket resellers and travel blogs. A line number and a journey time
 *     that cannot be checked are not worth the risk.
 *   - Any fare, for any operator, including the official land taxi and the
 *     private water taxi.
 *   - Any road journey time. The causeway and Piazzale Roma are congestion
 *     points and the old numbers had no source.
 *   - A terminal count.
 *   - An Alilaguna service notice that was live on their site while this was
 *     written (the Santa Maria del Giglio stop suspension, which expires on
 *     30 November 2026). A stale notice is worse than no notice.
 */

const CANONICAL = '/airport/venice';

/**
 * Images.
 *
 * The previous hero, /images/venice airport.webp, is NOT used here. It shows
 * an easyJet aircraft on an apron. Two problems: nothing in the project
 * records where it was taken, so it cannot be asserted to be Venice; and the
 * frame is dominated by another company's livery, which on a commercial
 * transfer page reads as an association that does not exist. The file is left
 * in place because page-data still points the Treviso and Verona airport
 * entries at it — removing it is a separate decision.
 *
 * Both replacements are from Pexels. The Pexels License states the photos are
 * "free to use", that "Attribution is not required" and that "You can
 * modify", with websites and marketing among the listed uses. Each was
 * resized and re-encoded locally before being committed, because nothing on
 * Cloudflare Workers optimises images at request time.
 *
 * The alt text describes only what is visible. Neither photograph is claimed
 * to show the airport, and neither shows a vehicle or a person connected with
 * this business.
 */
const HERO_IMAGE = '/images/venice-water-taxi-moorings.jpg';
const HERO_ALT =
    'A varnished wooden motor launch moored between mooring poles at a jetty on a Venetian canal, with Gothic palazzi on the far bank';

const TAXI_IMAGE = '/images/venice-licensed-water-taxi.jpg';
const TAXI_ALT =
    'The side of a wooden Venetian water taxi at its moorings, carrying the yellow Comune di Venezia licence plate that marks a public hire boat';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Venice%20airport%20transfer.';

export const metadata: Metadata = {
    // 64 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    // Primary keyword first, then a booking call to action, then the brand.
    // The CTA is deliberately "Book Your Driver" rather than the "Book a
    // Taxi" already used by /airport/naples and /airport/rome-ciampino.
    title: { absolute: 'Venice Airport Transfers — Book Your Driver | Italy Taxi Service' },
    description:
        'Arrange a private transfer from Venice Marco Polo Airport to Mestre, Piazzale Roma, Venice and destinations across Veneto. Request your journey quotation.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Venice Airport Transfers — Book Your Driver | Italy Taxi Service',
        description:
            'Private road transfers to and from Venice Marco Polo Airport (VCE) — Mestre, Piazzale Roma, Padua, Treviso, Verona and the Dolomites.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── The two journey shapes. This is the page's signature content: the whole
      Venice problem is that these are not the same journey. ─────────────── */

const mainlandJourney = [
    { label: 'Land at Venice Marco Polo', note: 'You clear arrivals as at any airport.' },
    { label: 'Private road transfer', note: 'One vehicle, your group, your luggage.' },
    { label: 'Your address', note: 'The car reaches the door, or the nearest point it may legally stop.' },
];

const islandJourney = [
    { label: 'Land at Venice Marco Polo', note: 'Exactly the same start.' },
    { label: 'Private road transfer', note: 'Across the lagoon causeway into Venice.' },
    { label: 'The road ends', note: 'Piazzale Roma or the Tronchetto. No road goes further.', terminus: true },
    { label: 'Boat, or on foot', note: 'A water taxi we can arrange for you, the vaporetto, or walking.', water: true },
    { label: 'Your hotel', note: 'Reached from the nearest canal landing or on foot.', water: true },
];

/* ── Road-accessible points. Every href was taken from the build manifest and
      confirmed to return 200. ──────────────────────────────────────────── */

const accessPoints = [
    {
        icon: Car,
        name: 'Piazzale Roma',
        role: 'Where the road into Venice stops',
        body:
            'The square at the end of the causeway is as far as any car, taxi or bus can go into Venice. Almost everyone heading for an island hotel changes here — onto a boat, or onto their feet. It is a transport interchange, not a destination.',
        href: '/venice-marco-polo-airport-to-piazzale-roma',
        label: 'Venice Airport to Piazzale Roma transfer',
    },
    {
        icon: Anchor,
        name: 'Tronchetto',
        role: 'The other vehicle terminus',
        body:
            'The artificial island beside Piazzale Roma, used for parking and for boat connections. Alilaguna lists it as a Blue Line stop, so it can also be a sensible handover point depending on where you are going.',
        href: '/venice-marco-polo-airport-to-tronchetto',
        label: 'Venice Airport to Tronchetto transfer',
    },
    {
        icon: Building2,
        name: 'Mestre',
        role: 'Mainland, and ordinary roads',
        body:
            'Mestre is the mainland part of the same comune. There is no water leg and no access restriction of the island kind: a vehicle reaches the hotel entrance like anywhere else. If you are weighing where to stay, this is the practical difference.',
        href: '/venice-marco-polo-airport-to-mestre',
        label: 'Venice Airport to Mestre transfer',
    },
    {
        icon: TrainFront,
        name: 'Santa Lucia railway station',
        role: 'On the island, across the water from the road',
        body:
            'Venezia Santa Lucia stands on the island side of the Grand Canal, facing Piazzale Roma. A road transfer reaches Piazzale Roma; the station itself is crossed to on foot over the bridge, or reached by boat. Say which you intend.',
        href: '/venice-marco-polo-airport-to-santa-lucia-train-station',
        label: 'Venice Airport to Santa Lucia station transfer',
    },
];

/* ── Destinations, grouped by the kind of journey rather than one flat list. */

const destinationGroups = [
    {
        icon: Waves,
        heading: 'Venice and the lagoon',
        blurb: 'Road to the vehicle terminus, then a separate water or walking leg where the address needs one.',
        items: [
            { name: 'Venice historic centre', href: '/venice-marco-polo-airport-to-venice-city-centre', label: 'Venice Airport to Venice city centre transfer' },
            { name: 'Venice cruise port', note: 'Confirm which terminal — Marittima, San Basilio or Fusina — because they are not the same place.', href: '/venice-marco-polo-airport-to-venice-cruise-port', label: 'Venice Airport to the cruise port transfer' },
            { name: 'Fusina cruise terminal', href: '/venice-marco-polo-airport-to-fusina-cruise-terminal', label: 'Venice Airport to Fusina terminal transfer' },
            { name: 'Lido di Venezia', note: 'An island reached by boat. The road leg ends on the mainland side.', href: '/venice-marco-polo-airport-to-lido-di-venezia', label: 'Venice Airport to Lido di Venezia transfer' },
            { name: 'Murano and Burano', note: 'Lagoon islands, so the same two-stage pattern applies.', href: '/venice-marco-polo-airport-to-murano', label: 'Venice Airport to Murano transfer' },
        ],
    },
    {
        icon: Landmark,
        heading: 'Veneto cities',
        blurb: 'Ordinary road journeys, door to door, with none of the island complication.',
        items: [
            { name: 'Padua', href: '/venice-marco-polo-airport-to-padua', label: 'Venice Airport to Padua transfer' },
            { name: 'Treviso', note: 'The city — not Treviso Airport, which is a separate place with its own page.', href: '/venice-marco-polo-airport-to-treviso', label: 'Venice Airport to Treviso transfer' },
            { name: 'Verona', href: '/venice-marco-polo-airport-to-verona', label: 'Venice Airport to Verona transfer' },
            { name: 'Vicenza', href: '/venice-marco-polo-airport-to-vicenza', label: 'Venice Airport to Vicenza transfer' },
            { name: 'Abano Terme', note: 'The spa towns south of Padua.', href: '/venice-marco-polo-airport-to-abano-terme', label: 'Venice Airport to Abano Terme transfer' },
        ],
    },
    {
        icon: Mountain,
        heading: 'Further out',
        blurb: 'Longer journeys that are worth arranging well ahead, particularly in winter.',
        items: [
            { name: "Cortina d'Ampezzo", note: 'Into the Dolomites. Mountain roads and winter conditions make the departure time matter.', href: '/venice-marco-polo-airport-to-cortina-dampezzo', label: "Venice Airport to Cortina d'Ampezzo transfer" },
            { name: 'Lake Garda', href: '/venice-marco-polo-airport-to-lake-garda', label: 'Venice Airport to Lake Garda transfer' },
            { name: 'Jesolo', note: 'The coast north-east of the lagoon.', href: '/venice-marco-polo-airport-to-jesolo', label: 'Venice Airport to Jesolo transfer' },
            { name: 'Chioggia', note: 'At the southern end of the lagoon, reached by road rather than by boat.', href: '/venice-marco-polo-airport-to-chioggia', label: 'Venice Airport to Chioggia transfer' },
        ],
    },
];

/* ── Transport comparison. Operator-sourced detail only, and the gaps are
      stated as gaps rather than filled in. ──────────────────────────────── */

const transportOptions = [
    {
        icon: Bus,
        name: 'ATVO Venice airport bus express',
        detail:
            'ATVO calls its airport service the "Venice airport bus express" and lists routes including Marco Polo to Mestre and a longer run taking in Venice, Mestre, Treviso and Cortina. Its own instruction at the airport is "stop no. 3 for Venice and no. 4 for Mestre". Tickets come from ATVO machines in the baggage claim area and from ticket offices in the arrivals hall.',
        warn: 'ATVO does not publish a journey time or a frequency on that page, so none is reprinted here. Check its timetable before you plan around it.',
        suits: 'Travelling light to Mestre or the edge of Venice, in daylight, on a budget.',
        source: 'ATVO website',
    },
    {
        icon: Ship,
        name: 'Alilaguna water bus',
        detail:
            'A scheduled boat rather than a private one. Alilaguna runs three airport lines — Blue, Orange and a seasonal Red. It describes the Blue Line as connecting "Marco Polo Airport with Murano, Lido and several areas of Venice city center", calling at stops including Fondamente Nove, San Zaccaria, San Marco Giardinetti, Tronchetto and the Santa Lucia railway station. The Orange Line runs up the inner canals to Guglie, Rialto and Ca’ Rezzonico.',
        warn: 'Alilaguna does not state journey times or frequencies on those pages. It is a scheduled service with fixed stops, so you still walk from the stop to your door.',
        suits: 'Island hotels near a listed stop, when you would rather not change at Piazzale Roma at all.',
        source: 'Alilaguna website',
    },
    {
        icon: Waves,
        name: 'Private water taxi',
        detail:
            'The licensed motor launches that work the lagoon as public hire boats, under the Comune di Venezia. They can reach a canal landing close to many island hotels, which no road vehicle can. We can arrange one on your behalf to continue the journey from the vehicle terminus — ask for it when you request your transfer.',
        warn: 'It is a separate service and a separate price, never folded into the road quotation, and like any journey it is subject to availability. No fare is published here because the boats are operated by other businesses.',
        suits: 'Island arrivals where the hotel has its own water entrance, or where you would rather not change onto a scheduled boat with luggage.',
        source: 'What this page offers',
    },
    {
        icon: Plane,
        name: 'Pre-booked private road transfer',
        detail:
            'Arranged in advance for a named passenger, with the vehicle matched to your group and luggage, a meet and greet at arrivals, and the meeting arrangement agreed before you travel. It covers the road part of the journey — to a mainland address directly, or to the vehicle terminus if you are going onto the island.',
        suits: 'Groups, families, mainland destinations, Veneto cities, and anyone who would rather not work out the connection on arrival.',
        source: 'What this page offers',
    },
];

const arrivalInfo = [
    'Your flight number and arrival date',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
    'The hotel name and its full address',
    'Whether that address is on the mainland or on the island',
    'Child seats or accessibility requirements',
];

const departureInfo = [
    'The pickup address in full, and whether a vehicle can reach it',
    'Your flight departure time and date',
    'The pickup time you would like',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
];

const quoteFactors = [
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses. In Venice this decides where the road part of the journey can end at all.' },
    { icon: Waves, label: 'Mainland or island', body: 'A door-to-door run and a transfer to a vehicle terminus are different jobs.' },
    { icon: CalendarClock, label: 'Date and time', body: 'When you land, or when you need collecting.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, so it actually fits in the vehicle.' },
    { icon: Plane, label: 'Flight details', body: 'Your flight number, so the journey is planned around it.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so the visible text and the structured data cannot drift. */

const faqs = [
    {
        q: 'Where is Venice Marco Polo Airport?',
        a: 'It is on the mainland at Tessera, part of the comune of Venice, roughly 7.5 km north-east of the historic centre according to secondary sources — the airport operator’s own site could not be read when this page was written. It shows as VCE on tickets and is operated by SAVE. It is not Treviso Airport, which is a different airport some distance away.',
    },
    {
        q: 'Can a private car drive directly to my hotel in Venice?',
        a: 'If your hotel is on the historic island, no. No road reaches it. Cars, taxis and buses all stop at Piazzale Roma or the Tronchetto, and the last part of the journey is made by boat or on foot. If your hotel is in Mestre or anywhere else on the mainland, then yes — the vehicle reaches the entrance in the ordinary way.',
    },
    {
        q: 'Where does a road transfer end if I am staying on the island?',
        a: 'At Piazzale Roma or the Tronchetto, the two points vehicles can reach. Which one suits you depends on where you are going and how you intend to continue, so send the hotel name and address and the drop-off is agreed with you before the day rather than decided on arrival.',
    },
    {
        q: 'What is the difference between Mestre and Venice?',
        a: 'They are parts of the same comune but they are not alike for a transfer. Mestre is on the mainland with normal roads, so a vehicle reaches the hotel door. The historic island is car-free, so it does not. People book a Mestre hotel believing it is "Venice" and are surprised by the connection; it is worth checking which one yours is before you travel.',
        link: { text: 'Mestre transfers', href: '/venice-marco-polo-airport-to-mestre' },
    },
    {
        q: 'Is a water taxi included in a private road transfer?',
        a: 'Not included, but it can be arranged. A road transfer quotation covers the road journey only. If you ask when you request the transfer, we can arrange a water taxi for the onward leg as well, subject to availability — it is quoted separately, because the boat is run by a different business and priced by them. If you would rather take the vaporetto or walk, tell us the time you need to be at the water and the road leg is planned around it.',
    },
    {
        q: 'How do I get from Piazzale Roma to my hotel?',
        a: 'By water taxi, by the vaporetto waterbus, or on foot, depending on where the hotel is and how much luggage you have. We can arrange the water taxi for you if you ask when booking the transfer, so the two legs are planned together. Alilaguna also runs scheduled boats from the airport itself to a number of stops, which can avoid the change at Piazzale Roma entirely. Your hotel is the best source on which landing is closest to its door.',
        link: { text: 'vaporetto and water taxi compared', href: '/blog/vaporetto-vs-water-taxi-venice' },
    },
    {
        q: 'Will someone meet me at arrivals, and what if my flight is late?',
        a: 'Yes, transfers include a meet and greet at arrivals, and we track your flight, so send the flight number when you book. The meeting arrangement and a number to contact on landing are confirmed with you before the day. If you already know of a delay, tell us as early as you can; the waiting arrangement is agreed with you as part of the booking rather than being a standard allowance.',
    },
    {
        q: 'Can I book a transfer from Venice back to Marco Polo Airport?',
        a: 'Yes, and departures from the island need a little more thought than arrivals. A vehicle cannot collect you from an island hotel, so you reach Piazzale Roma or the Tronchetto by boat or on foot first, and the car meets you there at an agreed time. Send the flight time and the pickup point and the timing is worked out with you.',
        link: { text: 'departures from Piazzale Roma', href: '/piazzale-roma-to-venice-marco-polo-airport' },
    },
    {
        q: 'Can I request a transfer from Venice Airport to Verona, Padua or Treviso?',
        a: 'Yes. Those are ordinary road journeys across the Veneto with no water leg at all, and each has its own page. Give the full destination address and the quotation is prepared from it.',
        link: { text: 'Padua transfers', href: '/venice-marco-polo-airport-to-padua' },
    },
    {
        q: "Can you take me to Cortina d'Ampezzo or the Dolomites?",
        a: 'Yes, as a requested journey like any other. It is a long run into the mountains and winter conditions affect it, so ask as far ahead as you can and expect the departure time to be discussed rather than assumed.',
        link: { text: "Cortina d'Ampezzo transfers", href: '/venice-marco-polo-airport-to-cortina-dampezzo' },
    },
    {
        q: 'Can you collect me for a very early or very late flight?',
        a: 'Journeys outside normal hours can be requested and are subject to availability, so ask as far ahead as you can. If you are leaving the island for an early flight, remember that the boat or walking leg has to happen first, and scheduled boats do not run at every hour.',
    },
    {
        q: 'What information do you need for a quotation?',
        a: 'Pickup location, destination, travel date and time, passenger count, luggage, your flight number where relevant, and any child seat or accessibility requirement. For Venice, the hotel name and full address matter more than anywhere else we work, because they decide where the vehicle can actually take you.',
    },
];

const relatedLinks = [
    { href: '/city/venice', label: 'Venice transfers', note: 'Journeys to and within the city' },
    { href: '/airport/treviso', label: 'Treviso Airport', note: 'A different airport — TSF, not VCE' },
    { href: '/airport/verona', label: 'Verona Airport', note: 'The other Veneto gateway' },
    { href: '/venice-marco-polo-airport-to-venice-city-centre', label: 'Airport to the historic centre', note: 'The two-stage journey in detail' },
    { href: '/venice-marco-polo-airport-to-mestre', label: 'Airport to Mestre', note: 'Mainland, door to door' },
    { href: '/venice-marco-polo-airport-to-piazzale-roma', label: 'Airport to Piazzale Roma', note: 'Where the road ends' },
    { href: '/mestre-to-venice-marco-polo-airport', label: 'Mestre to the airport', note: 'The departure direction' },
    { href: '/venice-city-centre-to-venice-marco-polo-airport', label: 'Venice to the airport', note: 'Leaving the island for a flight' },
    { href: '/route/venice-to-verona-taxi', label: 'Venice to Verona', note: 'City to city, not airport' },
    { href: '/route/venice-to-padua-taxi', label: 'Venice to Padua', note: 'City to city, not airport' },
    { href: '/route/treviso-airport-to-venice-taxi', label: 'Treviso Airport to Venice', note: 'If you land at TSF instead' },
    { href: '/blog/venice-airport-to-hotel-no-roads-guide', label: 'Getting to a hotel with no road', note: 'The island problem explained' },
    { href: '/blog/venice-airport-to-venice-guide', label: 'Venice Airport to Venice guide', note: 'Background reading' },
    { href: '/blog/vaporetto-vs-water-taxi-venice', label: 'Vaporetto or water taxi?', note: 'Choosing the boat leg' },
    { href: '/services/airport-transfers', label: 'Airport transfers in Italy', note: 'How airport bookings work' },
];

export default function VeniceAirportPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Venice Marco Polo Airport Transfers and Taxi Service"
                description="Private road transfer and taxi service to and from Venice Marco Polo Airport (VCE), for journeys to Mestre, Piazzale Roma, the Tronchetto, Padua, Treviso, Verona, Vicenza, Lake Garda and the Dolomites. Venice's historic island is car-free, so transfers to island addresses end at a vehicle-accessible point; a water taxi for the onward leg can be arranged on request and is quoted separately."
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
                            { name: 'Venice', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Venice Marco Polo · VCE
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service from Venice Marco Polo Airport
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Request a private road transfer from VCE to Mestre, Piazzale Roma,
                            Venice and destinations across the Veneto, with a meet and greet at
                            arrivals.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Venice is the one Italian airport where the destination changes the
                            shape of the journey. Mainland addresses are reached door to door.
                            Historic-island addresses are not, because no road goes there — and
                            this page explains exactly what happens instead.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#venice-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Venice Airport Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Request Your Venice Airport Taxi Quote
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. The direct answer, stated before anything else ────────── */}
            <section className="bg-gold/10 border-b border-gold/25 py-10">
                <div className="max-w-4xl mx-auto px-5">
                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-3">
                        The question everyone asks first
                    </p>
                    <h2 className="text-navy font-montserrat text-xl md:text-2xl font-semibold leading-snug mb-4">
                        Can a private car take me directly to my hotel in Venice?
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        If the hotel is on the historic island, no — and no other car can either.
                        Venice&apos;s centre is car-free, so every road vehicle stops at Piazzale
                        Roma or the Tronchetto, and the last stretch is made by boat or on foot.
                        If the hotel is in Mestre or elsewhere on the mainland, then yes: the
                        vehicle reaches the entrance exactly as it would anywhere else in Italy.
                    </p>
                </div>
            </section>

            {/* ── C. Understanding the airport ─────────────────────────────── */}
            <section className="bg-white py-16 md:py-20 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                        {[
                            { k: 'Code on your ticket', v: 'VCE' },
                            { k: 'Also written', v: 'Aeroporto di Venezia-Tessera' },
                            { k: 'Where', v: 'Tessera, on the mainland edge of the lagoon' },
                            { k: 'Operator', v: 'SAVE S.p.A.' },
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
                                A mainland airport serving a city built on water
                            </h2>
                            <div className="space-y-5 text-gray-600 leading-relaxed">
                                <p>
                                    Venice Marco Polo is the main airport for Venice, and it stands
                                    on the mainland near Tessera, within the comune of Venice
                                    itself. Secondary sources put it around 7.5 km north-east of
                                    the historic centre; the operator&apos;s own website blocks
                                    automated access, so that figure is given as approximate rather
                                    than quoted as official.
                                </p>
                                <p>
                                    What matters for your transfer is not the distance but the last
                                    few hundred metres. The airport sits on roads. So does Mestre.
                                    So do Padua, Treviso and Verona. The historic island does not,
                                    and that single fact reorganises the whole journey.
                                </p>
                                <p>
                                    This is also why we ask for a hotel name and a full address
                                    rather than just &ldquo;Venice&rdquo;. Two bookings that both
                                    say Venice can be an ordinary door-to-door run and a transfer
                                    that ends at a car park beside a canal. We would rather know
                                    which one yours is before quoting it.
                                </p>
                            </div>
                        </div>

                        <div className="bg-navy rounded-2xl p-7 text-white">
                            <div className="flex items-center gap-3 mb-4">
                                <AlertTriangle className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="font-bold">VCE is not Treviso</h3>
                            </div>
                            <p className="text-white/70 text-sm leading-relaxed mb-4">
                                Treviso Airport (TSF) is marketed by some airlines as serving
                                Venice. It is a separate airport in a different town, and a
                                transfer from one is not a transfer from the other.
                            </p>
                            <p className="text-white/50 text-xs leading-relaxed mb-5">
                                Check the three-letter code on your booking before you tell us
                                where to collect you. It is the single most common mix-up on
                                Venice arrivals.
                            </p>
                            <Link href="/airport/treviso" className="text-gold text-sm font-semibold hover:underline inline-flex items-center gap-1">
                                Treviso Airport transfers
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── D. SIGNATURE SECTION: the two journey shapes ─────────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            The Venice distinction
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Two arrivals that start identically and end nothing alike
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            Both begin on the same aircraft at the same airport. One finishes at a
                            hotel door. The other finishes at the edge of the water, where a
                            different kind of transport takes over.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-6">
                        {/* Mainland */}
                        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 md:p-9">
                            <div className="flex items-center gap-3 mb-2">
                                <Car className="w-6 h-6 text-gold" aria-hidden="true" />
                                <h3 className="text-white font-bold text-xl">Mainland arrival</h3>
                            </div>
                            <p className="text-white/50 text-sm mb-8">
                                Mestre, Padua, Treviso, Verona, Vicenza, the lakes, the mountains.
                            </p>

                            <ol className="space-y-0">
                                {mainlandJourney.map((s, i) => (
                                    <li key={s.label} className="relative pl-11 pb-7 last:pb-0">
                                        {i < mainlandJourney.length - 1 && (
                                            <span className="absolute left-[0.92rem] top-8 bottom-0 w-px bg-gold/30" aria-hidden="true" />
                                        )}
                                        <span className="absolute left-0 top-0 w-8 h-8 rounded-full bg-gold text-navy grid place-items-center text-sm font-bold">
                                            {i + 1}
                                        </span>
                                        <p className="text-white font-semibold leading-snug pt-1">{s.label}</p>
                                        <p className="text-white/50 text-sm leading-relaxed mt-1">{s.note}</p>
                                    </li>
                                ))}
                            </ol>

                            <p className="mt-8 pt-6 border-t border-white/10 text-white/70 text-sm leading-relaxed">
                                Three steps, one vehicle, one quotation. Nothing about this is
                                particular to Venice.
                            </p>
                        </div>

                        {/* Island */}
                        <div className="bg-white/[0.04] border border-gold/30 rounded-2xl p-7 md:p-9">
                            <div className="flex items-center gap-3 mb-2">
                                <Waves className="w-6 h-6 text-gold" aria-hidden="true" />
                                <h3 className="text-white font-bold text-xl">Historic-island arrival</h3>
                            </div>
                            <p className="text-white/50 text-sm mb-8">
                                San Marco, Cannaregio, Dorsoduro, Castello, Santa Croce, San Polo.
                            </p>

                            <ol className="space-y-0">
                                {islandJourney.map((s, i) => (
                                    <li key={s.label} className="relative pl-11 pb-7 last:pb-0">
                                        {i < islandJourney.length - 1 && (
                                            <span
                                                className={`absolute left-[0.92rem] top-8 bottom-0 w-px ${s.terminus ? 'bg-white/15' : 'bg-gold/30'}`}
                                                aria-hidden="true"
                                            />
                                        )}
                                        <span
                                            className={`absolute left-0 top-0 w-8 h-8 rounded-full grid place-items-center text-sm font-bold ${
                                                s.water
                                                    ? 'border border-white/30 text-white/70'
                                                    : 'bg-gold text-navy'
                                            }`}
                                        >
                                            {i + 1}
                                        </span>
                                        <p className={`font-semibold leading-snug pt-1 ${s.water ? 'text-white/70' : 'text-white'}`}>
                                            {s.label}
                                        </p>
                                        <p className="text-white/50 text-sm leading-relaxed mt-1">{s.note}</p>
                                        {s.terminus && (
                                            <p className="mt-3 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold bg-gold/10 border border-gold/25 rounded-full px-3 py-1.5">
                                                <Footprints className="w-3.5 h-3.5" aria-hidden="true" />
                                                The road part of your journey ends here
                                            </p>
                                        )}
                                    </li>
                                ))}
                            </ol>

                            <p className="mt-8 pt-6 border-t border-white/10 text-white/70 text-sm leading-relaxed">
                                Steps four and five are a different transport service with its own
                                price. We can arrange the water taxi for you — just ask — but it is
                                quoted separately from the road journey rather than hidden inside
                                it, and we would rather you knew that now than at Piazzale Roma.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── E. Where the road can actually end ───────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Access points</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Where a road transfer can take you
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Four places worth understanding before you book. The first two are
                            where the road into Venice stops; the third is mainland and behaves
                            normally; the fourth is the one people most often misjudge.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {accessPoints.map((p) => (
                            <div key={p.name} className="border border-gray-200 rounded-xl p-7 hover:border-gold/50 transition">
                                <div className="flex items-center gap-3 mb-2">
                                    <p.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-lg">{p.name}</h3>
                                </div>
                                <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.18em] mb-4">{p.role}</p>
                                <p className="text-gray-600 text-sm leading-relaxed mb-5">{p.body}</p>
                                <Link href={p.href} className="text-navy text-sm font-semibold hover:text-gold transition inline-flex items-center gap-1">
                                    {p.label}
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>

                    <p className="text-gray-500 text-sm mt-12 leading-relaxed max-w-3xl">
                        Not every Venice address is reachable by road, and this page does not
                        pretend otherwise. If you send the hotel name and address with your
                        request, the drop-off point is agreed with you as part of the quotation
                        rather than discovered on the day.
                    </p>
                </div>
            </section>

            {/* ── F. Staying on the island ─────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[1fr_0.85fr] gap-12 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Island addresses</p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Staying on Venice&apos;s historic island? Read this part
                            </h2>
                            <div className="space-y-5 text-gray-600 leading-relaxed">
                                <p>
                                    Your journey has two halves and they are priced separately. We
                                    provide the first: a private road transfer from the airport to
                                    an agreed vehicle-accessible point. For the second, a water
                                    taxi can be arranged on your behalf if you ask for it when you
                                    request the transfer — but it remains a separate service with
                                    its own cost rather than part of the road quotation.
                                </p>
                                <p>
                                    That split is not us passing you off. It is how Venice works.
                                    There are three realistic ways to finish the journey, and which
                                    one suits you depends entirely on where you are staying and
                                    what you are carrying.
                                </p>
                            </div>

                            <div className="space-y-4 mt-8">
                                {[
                                    {
                                        icon: Ship,
                                        name: 'The vaporetto',
                                        body: 'The public waterbus. Scheduled, with fixed landings, and the cheapest of the three. You walk from the landing to your door.',
                                    },
                                    {
                                        icon: Waves,
                                        name: 'A private water taxi',
                                        body: 'A licensed motor launch for hire. It can reach a canal landing close to many hotels, which is its advantage. We can arrange this for you alongside the road transfer, subject to availability, quoted separately.',
                                    },
                                    {
                                        icon: Footprints,
                                        name: 'On foot',
                                        body: 'Realistic for addresses near Piazzale Roma. Less so further in: Venice is bridges and steps, and that is worth being honest about before you plan it.',
                                    },
                                ].map((o) => (
                                    <div key={o.name} className="flex gap-4 bg-white rounded-xl p-5 border border-gray-100">
                                        <o.icon className="w-5 h-5 text-gold shrink-0 mt-1" aria-hidden="true" />
                                        <div>
                                            <h3 className="text-navy font-bold text-sm mb-1">{o.name}</h3>
                                            <p className="text-gray-600 text-sm leading-relaxed">{o.body}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 bg-navy rounded-xl p-6 text-white">
                                <h3 className="font-bold mb-2 text-sm">Asking us to handle the handover</h3>
                                <p className="text-white/70 text-sm leading-relaxed mb-3">
                                    Say so when you request the transfer and we can arrange the
                                    water taxi for you, so the car and the boat are planned as one
                                    journey instead of two bookings you have to join up yourself.
                                    Like any journey it is subject to availability.
                                </p>
                                <p className="text-white/50 text-xs leading-relaxed">
                                    It is quoted separately from the road leg, and no fare for it
                                    appears on this page — boat pricing is set by the operators who
                                    run them. If you would rather take the vaporetto or walk, that
                                    is yours to arrange and we will time the road leg around it.
                                </p>
                            </div>
                        </div>

                        <div>
                            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                                <Image
                                    src={TAXI_IMAGE}
                                    alt={TAXI_ALT}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                />
                            </div>
                            <p className="text-gray-500 text-xs leading-relaxed mt-4">
                                A licensed Venetian water taxi at its moorings. The yellow plate is
                                the Comune di Venezia licence that marks it as a public hire boat.
                                Boats like this run the second half of an island journey — and they
                                are operated by businesses independent of this one.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── G. Destinations ──────────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Destinations</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Where Venice Airport transfers go
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {destinationGroups.map((g) => (
                            <div key={g.heading}>
                                <div className="flex items-center gap-3 mb-3">
                                    <g.icon className="w-5 h-5 text-gold" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-lg">{g.heading}</h3>
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6">{g.blurb}</p>
                                <ul className="space-y-4">
                                    {g.items.map((it) => (
                                        <li key={it.name} className="border-l-2 border-gray-200 pl-4">
                                            <Link href={it.href} className="text-navy font-semibold text-[0.95rem] hover:text-gold transition inline-flex items-center gap-1">
                                                {it.name}
                                                <ChevronRight className="w-3.5 h-3.5" />
                                                <span className="sr-only">{it.label}</span>
                                            </Link>
                                            {it.note && <p className="text-gray-500 text-sm leading-relaxed mt-1">{it.note}</p>}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <p className="text-gray-500 text-sm mt-12 leading-relaxed max-w-3xl">
                        Road journey times are not listed here. The causeway and the approach to
                        Piazzale Roma are congestion points, mountain routes change with the
                        season, and we would rather confirm a realistic time with your quotation
                        than publish a number you might plan a flight around.
                    </p>
                </div>
            </section>

            {/* ── H. Transport comparison ──────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Getting out of the airport</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four ways out of VCE, and when each one works
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            A private transfer is not automatically the best choice and it is not
                            the cheapest. The bus and boat details below come from those
                            operators&apos; own websites. No fares are reprinted, because fares
                            change and a stale figure here would be worse than none.
                        </p>
                    </div>

                    <div className="space-y-5 mb-10">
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
                        <h3 className="text-navy font-bold text-sm mb-2">One gap, stated rather than filled</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Venice&apos;s city transport operator also runs a bus between the
                            airport and Piazzale Roma, and there is an official land taxi rank. We
                            have deliberately published no line number, timetable, journey time or
                            fare for either: the airport&apos;s own website and the city transport
                            operator&apos;s site were both unreachable when this page was written,
                            and the only figures available came from ticket resellers. Check those
                            two services with the operators directly.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── I. Arrivals and departures ───────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Two different journeys</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Arriving at VCE and leaving from it need different details
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        {[
                            { icon: PlaneLanding, title: 'Arriving at VCE', intro: 'You are landing and need collecting.', list: arrivalInfo },
                            { icon: PlaneTakeoff, title: 'Departing from VCE', intro: 'You are being collected and taken to the airport.', list: departureInfo },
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

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="border-l-2 border-gold pl-5">
                            <h3 className="text-navy font-bold text-sm mb-2">How the meeting works</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Transfers include a meet and greet at arrivals, and we track your
                                flight, which is why the flight number matters. The exact meeting
                                arrangement, and a number to contact on landing, are confirmed with
                                you before the day rather than left to chance.
                            </p>
                        </div>
                        <div className="border-l-2 border-gold pl-5">
                            <h3 className="text-navy font-bold text-sm mb-2">Leaving an island hotel for a flight</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                A vehicle cannot collect you from an island address, so you reach
                                Piazzale Roma or the Tronchetto first and the car meets you there.
                                Work backwards from the flight, allow for the boat or the walk, and
                                send the pickup point and time with your request.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── J. Quote factors ─────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Your quotation</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no published price list. A run to a Mestre hotel and a long
                            haul to Cortina are not the same job, and neither is a drop at Piazzale
                            Roma. Each quotation is prepared individually from the details below.
                            If you also want a water taxi arranged for the onward leg, that is
                            quoted separately alongside it.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

                    <p className="text-gray-500 text-sm mt-10 leading-relaxed max-w-3xl">
                        Journeys are subject to availability, and all drivers working through Italy
                        Taxi Service hold NCC licences — the Italian private-hire category.
                    </p>
                </div>
            </section>

            {/* ── K. Booking ───────────────────────────────────────────────── */}
            <section id="venice-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Venice Airport Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing.
                        </p>

                        <div className="bg-gold/10 border border-gold/30 rounded-xl p-5 mb-9">
                            <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">
                                The field that matters most here
                            </p>
                            <p className="text-white/80 text-sm leading-relaxed">
                                Put the hotel&apos;s exact name and address in the destination box,
                                not just &ldquo;Venice&rdquo;. It is what decides whether the
                                vehicle reaches your door or stops at the edge of the water, and
                                therefore what the quotation actually covers.
                            </p>
                        </div>

                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location — the airport, or your address.',
                                'Enter the destination, with the hotel name and full address.',
                                'Add the travel date and time.',
                                'Tell us how many passengers and how much luggage.',
                                'Add your flight number where relevant.',
                                'Say whether the address is on the mainland or the historic island.',
                                'Ask for a water taxi too if you want the onward leg arranged.',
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
                        <BookingForm sourceName="Venice Airport Page" />
                    </div>
                </div>
            </section>

            {/* ── L. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Venice Airport Transfers — Frequently Asked Questions"
                badge="Venice Airport questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        Individual journeys, the other Veneto airports, and the guides that cover
                        the water leg in more detail than a transfer page should.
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
