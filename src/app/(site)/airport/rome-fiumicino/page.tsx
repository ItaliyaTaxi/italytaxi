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
    Plane, PlaneLanding, PlaneTakeoff, Train, Bus, Car, Ship, Landmark,
    Church, Mountain, ChevronRight, MessageCircle, MapPin, Users,
    Luggage, CalendarClock, AlertTriangle, Clock, Wallet, CreditCard,
} from 'lucide-react';

/**
 * /airport/rome-fiumicino — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared airport/[slug] template. A static segment
 * takes the URL over without adding one, as /airport/bergamo, /airport/turin,
 * /airport/milan-malpensa, /airport/rome-ciampino, /airport/naples and
 * /airport/venice already do. Confirmed after build via the prerender
 * manifest's srcRoute. Neither the template nor page-data.ts is touched.
 *
 * ## The terminal correction — the most important fix on this page
 *
 * The old copy stated: "Terminal 1 (Schengen EU flights), Terminal 2
 * (domestic Alitalia/ITA), or Terminal 3 (all international non-EU flights)".
 *
 * ADR, the airport operator, says something different. Its "which terminal"
 * page states that "Rome Fiumicino Airport operates mainly through two
 * passenger terminals", Terminal 1 and Terminal 3; that Terminal 1 is
 * "generally used for" "domestic flights" and "Schengen destinations"; and
 * that Terminal 3 is "primarily dedicated to" "extra-Schengen flights" and
 * "intercontinental routes". No Terminal 2 appears anywhere on the terminal,
 * taxi or bus pages.
 *
 * So the old page was wrong twice over: it sent domestic passengers to a
 * terminal ADR does not list, and it split domestic from Schengen when ADR
 * puts both in Terminal 1. Note that ADR does NOT state that Terminal 2 is
 * closed, so this page does not say so either — it says ADR describes two
 * passenger terminals and does not list a Terminal 2 among them. ADR also
 * warns that "Terminal assignments may change due to operational needs", so
 * the page tells people to trust their boarding pass over any website.
 *
 * ## Claims dropped
 *
 * From airportRichData['rome-fiumicino'] and the page-data entry:
 *
 *   "over 40 million passengers annually"   unverified, undated
 *   "30-45 min to Rome city centre" and all
 *     other journey times                   unverified
 *   "drivers pre-register via the airport's
 *     official greeter system"              no evidence; removed
 *   "hold a valid FCO airport pass"         no evidence; removed
 *   "FlightAware and FlightRadar24"         named vendors unverified. The
 *                                           Terms say "live flight tracking
 *                                           data", so that is what is said.
 *   "your driver stays until you arrive" /
 *     "we never abandon a booking"          CONTRADICTED BY OUR OWN TERMS,
 *                                           which say the driver may leave
 *                                           after the grace period and the
 *                                           booking is then a no-show. The
 *                                           page now states the real rule.
 *   "Fixed pricing to Rome city centre
 *     from EUR 50" / "From EUR 35"          no published price list exists
 *   "24/7 availability"                     NOT confirmed by the owner
 *   "Luxury Mercedes fleet", sedan 3+2,
 *     minivan 7+7                           unverified fleet inventory
 *   "2-3 hour quotation response"           unverified commitment
 *   "SSL-encrypted processing"              unverified configuration
 *   "bypassing the overcrowded Leonardo
 *     Express"                              unsupported and disparaging; the
 *                                           train is compared fairly instead
 *   "English-speaking drivers"              unverified
 *   "Do NOT exit through the taxi-hailing
 *     zone"                                 invented procedure
 *   "call the driver after 10 minutes"      invented procedure
 *
 * Owner-confirmed and therefore stated: meet and greet at arrivals, flight
 * tracking, and NCC-licensed drivers. 24/7 is NOT confirmed — cover is
 * subject to availability. Luggage assistance is NOT provided and must never
 * appear on this page.
 *
 * ## What is new here, and why it is allowed
 *
 * This page states a waiting policy and what a quotation includes. Earlier
 * rebuilds stripped both as unverified. They are not: they are set out in
 * this site's own published Terms & Conditions, which is the business's own
 * document and the authority on its own commercial terms. Sections 3 and 5
 * are the source, and the page does not go one word beyond them — including
 * the unflattering half, that the driver may leave once the grace period
 * expires. Publishing the favourable half of a policy and hiding the rest
 * would be worse than publishing neither.
 *
 * ## Sources
 *
 * OFFICIAL — ADR (Aeroporti di Roma), the airport operator:
 *   /which-terminal  : "operates mainly through two passenger terminals";
 *                      T1 "domestic flights", "Schengen destinations";
 *                      T3 "extra-Schengen flights", "intercontinental
 *                      routes"; "Terminal assignments may change due to
 *                      operational needs."
 *   /train           : "The main rail connections from Fiumicino Airport to
 *                      Rome are operated by Trenitalia"; Leonardo Express is
 *                      "the non-stop service dedicated to airport
 *                      passengers, connecting Fiumicino Airport with Roma
 *                      Termini"; "The journey takes 32 minutes, with
 *                      departures every 15 minutes."; FL1 trains "connect
 *                      Fiumicino Airport station with other Rome stations,
 *                      including Roma Tiburtina", "every 15 minutes on
 *                      working days and every 30 minutes on weekends and
 *                      holidays"; "The Leonardo Express ticket price
 *                      indicated by Trenitalia is EUR 14."
 *   /pax-fco-bus     : "Services are operated by COTRAL, Rome Airport Bus -
 *                      Schiaffini, SIT Bus Shuttle, T.A.M. Bus and
 *                      Terravision."; also serving "Roma Tiburtina, Vatican
 *                      area, Aurelia, Ostiense, Ostia and some of Rome's
 *                      underground stations."
 *   /pax-fco-taxi    : "The taxi service at Fiumicino Airport is available at
 *                      the Arrivals level of Terminal 1 and Terminal 3.";
 *                      fixed fares are "valid in both directions and
 *                      inclusive of all supplements", and apply to a list of
 *                      destinations including Rome city centre within the
 *                      Aurelian Walls, Tiburtina and Ostiense stations and
 *                      Civitavecchia Port; "Taxi fares at Fiumicino are set
 *                      by the competent municipality."
 *
 * ## NO FARES, OURS OR ANYONE ELSE'S
 *
 * An earlier draft of this page quoted the actual amounts ADR and Trenitalia
 * publish -- the Leonardo Express ticket, the fixed taxi fare to the centre,
 * the fare to Civitavecchia. The owner removed them on 2026-11-30. The rule
 * for this page is now absolute: no monetary amount appears on it at all,
 * whether it is ours or a third party's.
 *
 * The facts those figures sat in are kept, because they are what actually
 * help a reader choose -- that the train is non-stop to one station and
 * nowhere else, that the official fixed taxi fare applies only inside the
 * Aurelian Walls and most hotels are outside it, that buses sit in the same
 * traffic. The comparison is made on convenience, route flexibility, luggage
 * and destination coverage instead of on price. Do not reintroduce amounts.
 *
 * OFFICIAL — Trenitalia, /en/connections/leonardo-express.html: "the non-stop
 * train service connecting Roma Termini station to Rome Fiumicino Airport"
 * "in just 32 minutes."
 *
 * OWN DOCUMENT — /terms-and-conditions, sections 3 and 5, for the waiting
 * allowances, the no-show rule, what a quoted fare includes, and the payment
 * methods.
 *
 * DELIBERATELY NOT PUBLISHED:
 *   - Any road journey time. Rome traffic makes them unreliable and the old
 *     numbers had no source.
 *   - A passenger-volume figure.
 *   - Leonardo Express first and last departure times. ADR and Trenitalia
 *     give different last departures (23:27 vs 00:23 from the airport), so
 *     the page says the service does not run around the clock and sends
 *     people to the timetable instead of picking a side.
 *   - ADR's notice that the Terminal 3 People Mover is "temporarily
 *     suspended". It expires, and a stale notice is worse than none.
 *   - Any claim that Terminal 2 is closed. ADR does not say that.
 */

const CANONICAL = '/airport/rome-fiumicino';

/**
 * Hero image.
 *
 * Re-encoded from the existing /images/rome airport.png (1200x628 PNG, 300 KB
 * -> 141 KB JPEG). It is an aerial from an aircraft wing over a coastal town
 * with a long beach and pine woods inland. Nothing in the project records
 * where it was taken, so it is NOT asserted to be Fiumicino and the alt text
 * describes only what is visible. It was removed from /airport/rome-ciampino
 * during that rebuild precisely because Ciampino is inland south-east of Rome
 * and a coastal approach misrepresented it; Fiumicino genuinely does sit on
 * the coast, so the same photograph is honest illustration here rather than a
 * misleading one. The PNG is left in place because page-data still references
 * it.
 */
const HERO_IMAGE = '/images/fiumicino-coastal-approach.jpg';
const HERO_ALT =
    'The view from an aircraft window on descent over a coastal town, with a long sandy beach, the sea beyond and pine woods inland';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Rome%20Fiumicino%20airport%20transfer.';

export const metadata: Metadata = {
    // 69 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    // Primary keyword first, booking CTA second, brand last. The CTA is
    // "Book a Driver" rather than the brief's "Book a Taxi", which
    // /airport/naples and /airport/rome-ciampino already both use, and not
    // "Book Your Driver", which /airport/venice uses.
    title: { absolute: 'Rome Fiumicino Airport Transfers — Book a Driver | Italy Taxi Service' },
    description:
        'Private transfers from Rome Fiumicino Airport to Rome hotels, the historic centre, the Vatican and Civitavecchia cruise port. Request your journey quotation.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Rome Fiumicino Airport Transfers — Book a Driver | Italy Taxi Service',
        description:
            'Private transfers to and from Rome Fiumicino Airport (FCO) — Rome hotels, the Colosseum, the Vatican, Civitavecchia cruise port and destinations across Italy.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── Terminals, from ADR's own "which terminal" page. ──────────────────── */

const terminals = [
    {
        code: 'Terminal 1',
        adr: 'ADR says it is "generally used for"',
        uses: ['Domestic flights', 'Schengen destinations'],
    },
    {
        code: 'Terminal 3',
        adr: 'ADR says it is "primarily dedicated to"',
        uses: ['Extra-Schengen flights', 'Intercontinental routes'],
    },
];

/* ── SIGNATURE: the four journeys people actually take out of FCO. Every
      href was taken from the build manifest and confirmed to resolve. ──── */

const pathways = [
    {
        key: 'historic',
        icon: Landmark,
        title: 'Historic Rome',
        lede: 'The centre, and the hotels around it. Most of this area sits inside a limited-traffic zone, so the drop-off is the nearest point a vehicle may legally stop — which is usually the hotel door, and occasionally the end of the street.',
        items: [
            { name: 'Colosseum', href: '/route/rome-fiumicino-to-colosseum-taxi' },
            { name: 'Trevi Fountain', href: '/route/rome-fiumicino-to-trevi-fountain-taxi' },
            { name: 'Spanish Steps', href: '/route/rome-fiumicino-to-spanish-steps-taxi' },
            { name: 'Pantheon', href: '/route/rome-fiumicino-to-pantheon-taxi' },
            { name: 'Piazza Navona', href: '/route/rome-fiumicino-to-piazza-navona-taxi' },
            { name: 'Campo de’ Fiori', href: '/route/rome-fiumicino-to-campo-de-fiori-taxi' },
        ],
    },
    {
        key: 'vatican',
        icon: Church,
        title: 'Vatican and western Rome',
        lede: 'Across the Tiber. Prati and Trastevere are different in character and in access, and the Vatican itself is a separate state with its own entrances — so the address matters more than the landmark.',
        items: [
            { name: 'Vatican City', href: '/route/rome-fiumicino-to-vatican-taxi' },
            { name: 'Vatican Museums', href: '/attraction-transfer/vatican-museums-taxi-transfer' },
            { name: 'Castel Sant’Angelo', href: '/route/rome-fiumicino-to-castel-sant-angelo-taxi' },
            { name: 'Trastevere', href: '/route/rome-fiumicino-to-trastevere-taxi' },
            { name: 'Rome Cavalieri', href: '/rome-fiumicino-airport-to-rome-cavalieri-waldorf-astoria-transfer' },
        ],
    },
    {
        key: 'cruise',
        icon: Ship,
        title: 'Civitavecchia cruise port',
        lede: 'A long road journey north along the coast, not a city transfer — and the one booking on this page with a deadline that will not wait. Cruise lines close boarding well before departure.',
        items: [
            { name: 'Airport to the cruise port', href: '/route/rome-fiumicino-to-civitavecchia-taxi' },
            { name: 'Cruise port back to the airport', href: '/route/civitavecchia-to-rome-fiumicino-taxi' },
            { name: 'Civitavecchia to Rome', href: '/route/civitavecchia-to-rome-taxi' },
            { name: 'Distance and route guide', href: '/distance/rome-fiumicino-to-civitavecchia-distance' },
            { name: 'Arriving at the cruise port', href: '/blog/rome-cruise-port-arrival-guide' },
        ],
    },
    {
        key: 'beyond',
        icon: Mountain,
        title: 'Beyond Rome',
        lede: 'Fiumicino is a practical starting point for the rest of central and southern Italy, particularly if you are landing long-haul and going straight on rather than staying in Rome first.',
        items: [
            { name: 'Sorrento', href: '/route/rome-fiumicino-to-sorrento-taxi' },
            { name: 'Florence', href: '/route/rome-to-florence-taxi' },
            { name: 'Naples', href: '/route/rome-to-naples-taxi' },
            { name: 'Amalfi', href: '/route/rome-to-amalfi-taxi' },
            { name: 'Positano', href: '/route/rome-to-positano-taxi' },
            { name: 'Siena', href: '/route/rome-to-siena-taxi' },
            { name: 'Pompeii', href: '/route/rome-to-pompeii-taxi' },
            { name: 'Assisi', href: '/route/rome-to-assisi-taxi' },
        ],
    },
];

/* ── Transport comparison. Every operational detail below comes from ADR or
      Trenitalia. Fares are OTHER operators' fares, attributed, and none of
      them is ours. ──────────────────────────────────────────────────────── */

const transportOptions = [
    {
        icon: Train,
        name: 'Leonardo Express',
        detail:
            'ADR describes it as "the non-stop service dedicated to airport passengers, connecting Fiumicino Airport with Roma Termini", and states that "The journey takes 32 minutes, with departures every 15 minutes." Trenitalia runs it, and the station is inside the airport, so there is no transfer to reach it.',
        warn: 'It goes to Roma Termini and nowhere else. If you are not staying near Termini the journey continues by metro, bus, taxi or on foot with your luggage, and that second leg is the part people underestimate. It does not run around the clock — check the timetable against your arrival time.',
        suits: 'Travelling light, staying near Termini, arriving in the middle of the day.',
        source: 'Airport operator (ADR) and Trenitalia',
    },
    {
        icon: Train,
        name: 'FL1 regional trains',
        detail:
            'ADR states that FL1 trains "connect Fiumicino Airport station with other Rome stations, including Roma Tiburtina", with departures "every 15 minutes on working days and every 30 minutes on weekends and holidays".',
        warn: 'ADR publishes no FL1 journey time and no FL1 fare, so neither is reprinted here. It does not call at Roma Termini.',
        suits: 'Reaching a station on the FL1 line rather than Termini, and paying less than the express.',
        source: 'Airport operator (ADR)',
    },
    {
        icon: Bus,
        name: 'Airport buses',
        detail:
            'Several companies run coaches to Roma Termini. ADR names them as "COTRAL, Rome Airport Bus – Schiaffini, SIT Bus Shuttle, T.A.M. Bus and Terravision", departing from numbered stands outside Terminal 3, and lists other destinations including "Roma Tiburtina, Vatican area, Aurelia, Ostiense, Ostia and some of Rome’s underground stations".',
        warn: 'ADR states no journey times for any of them, so none is published here. Road coaches sit in the same traffic a car does, without the door-to-door ending.',
        suits: 'The cheapest way in, when time is not the constraint.',
        source: 'Airport operator (ADR)',
    },
    {
        icon: Car,
        name: 'Official airport taxi',
        detail:
            'ADR states that "The taxi service at Fiumicino Airport is available at the Arrivals level of Terminal 1 and Terminal 3", and that fares "are set by the competent municipality". For some destinations a fixed fare per ride applies, which ADR describes as "valid in both directions and inclusive of all supplements"; the airport lists Rome city centre within the Aurelian Walls, Tiburtina and Ostiense stations and Civitavecchia Port among them. Other destinations are metered, with a minimum fare and a cap on journeys inside the GRA ring road.',
        warn: 'The fixed fare applies only if your address falls inside the Aurelian Walls, and a great many Rome hotels do not — outside that line you are on the meter. No amounts are reprinted here; they are the municipality’s to set and ADR’s to publish, so check them there.',
        suits: 'Arriving without a booking, going to a central address, travelling light enough for one car, and willing to queue at the rank.',
        source: 'Airport operator (ADR)',
    },
    {
        icon: Plane,
        name: 'Pre-booked private transfer',
        detail:
            'The difference is not speed, it is shape. Everything above runs a fixed route to a fixed point on a timetable; this is arranged around your flight, to the address you give, in a vehicle sized for your group and your cases. No changing trains with luggage, no queue, no second leg across the city. It also reaches what the others do not — the cruise port, a hotel nowhere near a station, or a town hours outside Rome.',
        suits: 'Groups and families, heavy or awkward luggage, early and late arrivals, hotels away from a station, the cruise port, and onward journeys out of Rome.',
        source: 'What this page offers',
    },
];

/* ── Waiting allowances, quoted from this site's own Terms & Conditions,
      section 5. Both halves — the allowance and the no-show rule. ──────── */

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
    'Your terminal, if your airline has told you',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
    'The hotel name and its full address',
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
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses. In central Rome this decides where a vehicle may legally stop.' },
    { icon: CalendarClock, label: 'Date and time', body: 'When you land, or when you need collecting.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, so it actually fits.' },
    { icon: Plane, label: 'Flight details', body: 'Your flight number, so the journey is planned around it and tracked.' },
    { icon: Car, label: 'Extra stops', body: 'A stop on the way, which changes the quote.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so the visible text and structured data cannot drift. ─── */

const faqs = [
    {
        q: 'Where is Rome Fiumicino Airport?',
        a: 'It is on the coast west of Rome, in the comune of Fiumicino, and its full name is Rome Fiumicino "Leonardo da Vinci" Airport. It shows as FCO on tickets. It is Rome’s main international airport and is a different airport from Rome Ciampino, which lies south-east of the city.',
        link: { text: 'Rome Ciampino transfers', href: '/airport/rome-ciampino' },
    },
    {
        q: 'Which terminal will I arrive at — and is there a Terminal 2?',
        a: 'The airport operator says Fiumicino "operates mainly through two passenger terminals". Terminal 1 is generally used for domestic and Schengen flights, and Terminal 3 for extra-Schengen and intercontinental routes. No Terminal 2 is listed among them. The operator also warns that terminal assignments can change for operational reasons, so trust your boarding pass and your airline over any website, including this one, and send us the terminal if you know it.',
        link: { text: 'Fiumicino terminals guide', href: '/blog/fiumicino-terminals-guide' },
    },
    {
        q: 'How do I arrange a private transfer from Fiumicino to my hotel in Rome?',
        a: 'Send your flight number, arrival date, the number of passengers and cases, and the hotel name with its full address. We come back with a quotation for that journey. Nothing is confirmed until you accept it, and the price you accept is the price you pay.',
    },
    {
        q: 'Where do I meet my driver at FCO?',
        a: 'Transfers include a meet and greet at arrivals. The exact meeting arrangement, and a number to contact once you land, are confirmed with you before the day rather than described in general terms here — the arrangement depends on your terminal and your arrival time.',
        link: { text: 'where to meet your driver at Fiumicino', href: '/blog/where-meet-driver-rome-fiumicino' },
    },
    {
        q: 'What happens if my flight is delayed?',
        a: 'We track your flight, which is why the flight number matters, and the pickup is worked from the actual landing time rather than the scheduled one. Our Terms include complimentary waiting of 60 minutes from landing on international flights and 30 minutes on domestic ones. Be aware of the other half of that rule: if you have not appeared or made contact within the complimentary period, the driver may leave and the booking is treated as a no-show. Save the driver’s number and make contact if you are held up.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
    {
        q: 'Is the price fixed, or does it change on the day?',
        a: 'There is no published price list — each journey is quoted on its own details. Once you have accepted that quotation it is fixed and all-inclusive: our Terms state that the quote covers motorway tolls, road charges, fuel, parking and waiting time within the complimentary period, and that no additional charge is applied at the end of the journey without prior agreement. Changing the booking details can change the price, which is agreed with you first.',
    },
    {
        q: 'Can I book a transfer from Fiumicino to Civitavecchia cruise port?',
        a: 'Yes, and it is one of the most common requests from this airport. Send your ship, its departure time and the terminal if you know it, because the port is large and the boarding deadline is set by the cruise line, not by us. Return transfers from the port back to the airport are arranged the same way.',
        link: { text: 'Fiumicino to Civitavecchia', href: '/route/rome-fiumicino-to-civitavecchia-taxi' },
    },
    {
        q: 'Can you arrange a transfer to Vatican City?',
        a: 'Yes. The Vatican is a separate state inside Rome with its own entrances, and the streets around St Peter’s are busy and partly restricted, so give us the exact address you are heading for — a hotel, a museum entrance or a meeting point — rather than just "the Vatican".',
        link: { text: 'Fiumicino to the Vatican', href: '/route/rome-fiumicino-to-vatican-taxi' },
    },
    {
        q: 'Can I book a return transfer back to Fiumicino?',
        a: 'Yes, departures are arranged the same way as arrivals. Send the pickup address, your flight time and the pickup time you would like. Note that the complimentary waiting allowance for a hotel or address pickup is 15 minutes from the agreed time rather than the longer airport allowance, so be ready.',
        link: { text: 'Roma Termini to Fiumicino', href: '/route/roma-termini-to-rome-fiumicino-taxi' },
    },
    {
        q: 'Is the Leonardo Express a better option?',
        a: 'Sometimes, and we would rather say so. The airport operator states it is non-stop to Roma Termini, takes 32 minutes and runs every 15 minutes, and the station is inside the airport. If you are travelling light and staying near Termini it is hard to beat, and it costs a fraction of any car. It is less convenient with several cases, with children, late at night, or when your hotel is nowhere near Termini — because then the train is only the first leg, and the rest is a metro or a taxi with your luggage. That is where a door-to-door transfer earns its cost. Check the current ticket price with Trenitalia.',
        link: { text: 'getting from Fiumicino to the centre', href: '/blog/how-to-get-from-fiumicino-to-rome-centre' },
    },
    {
        q: 'Can I request a transfer to another Italian city?',
        a: 'Yes. Sorrento, Naples, Florence, Siena, the Amalfi Coast and Assisi are all regular journeys from Fiumicino, and several have their own route pages. They are long road journeys, so ask as far ahead as you can and send the full destination address.',
        link: { text: 'Fiumicino to Sorrento', href: '/route/rome-fiumicino-to-sorrento-taxi' },
    },
    {
        q: 'Can you collect me for a very early or very late flight?',
        a: 'Journeys outside normal hours can be requested and are subject to availability, so ask as far ahead as you can. It is also when a pre-arranged transfer is worth most, because the train and the airport coaches do not run through the night.',
    },
];

const relatedLinks = [
    { href: '/city/rome', label: 'Rome transfers', note: 'Journeys within the city' },
    { href: '/airport/rome-ciampino', label: 'Rome Ciampino Airport', note: 'The other Rome airport — CIA' },
    { href: '/rome-airport-transfer', label: 'Rome airport transfers', note: 'Both Rome airports together' },
    { href: '/route/rome-fiumicino-to-roma-termini-taxi', label: 'Fiumicino to Roma Termini', note: 'The main station' },
    { href: '/route/rome-fiumicino-to-roma-tiburtina-taxi', label: 'Fiumicino to Roma Tiburtina', note: 'The coach and rail hub' },
    { href: '/route/rome-fiumicino-to-rome-ciampino-taxi', label: 'Fiumicino to Ciampino', note: 'Airport to airport' },
    { href: '/rome-fiumicino-airport-to-hotel-eden-transfer', label: 'Airport to Hotel Eden', note: 'One of many hotel pages' },
    { href: '/rome-fiumicino-airport-to-the-st-regis-rome-transfer', label: 'Airport to The St. Regis Rome', note: 'Near Repubblica' },
    { href: '/hotel-artemide-to-rome-fiumicino-airport-transfer', label: 'Hotel Artemide to the airport', note: 'The departure direction' },
    { href: '/blog/fiumicino-or-ciampino-which-airport', label: 'Fiumicino or Ciampino?', note: 'Which one you are flying to' },
    { href: '/blog/first-time-arriving-rome-fiumicino-airport', label: 'Arriving at FCO for the first time', note: 'What to expect' },
    { href: '/services/airport-transfers', label: 'Airport transfers in Italy', note: 'How airport bookings work' },
];

export default function RomeFiumicinoAirportPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Rome Fiumicino Airport Transfers and Taxi Service"
                description="Private transfer and taxi service to and from Rome Fiumicino 'Leonardo da Vinci' Airport (FCO), for journeys to Rome hotels, the historic centre, the Vatican, Trastevere, Roma Termini, Civitavecchia cruise port and destinations across Italy. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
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
                            { name: 'Rome Fiumicino', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Leonardo da Vinci · FCO
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service from Rome Fiumicino Airport
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Request a private transfer from FCO to your Rome hotel, the historic
                            centre, the Vatican, Civitavecchia cruise port or destinations across
                            Italy — with a meet and greet at arrivals and your flight tracked.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Every journey is quoted on its own details. Once you accept that
                            quotation the fare is fixed and all-inclusive, tolls and parking
                            included, with nothing added at the end without your agreement.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#fiumicino-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Rome Fiumicino Airport Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Request Your Fiumicino Airport Taxi Quote
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. The direct answer ─────────────────────────────────────── */}
            <section className="bg-gold/10 border-b border-gold/25 py-10">
                <div className="max-w-4xl mx-auto px-5">
                    <p className="text-gray-400 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-3">
                        The short answer
                    </p>
                    <h2 className="text-navy font-montserrat text-xl md:text-2xl font-semibold leading-snug mb-4">
                        How do I arrange a private transfer from Fiumicino Airport to my hotel in Rome?
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Send four things: your flight number and arrival date, how many passengers
                        and cases you have, and the hotel name with its full address. You get a
                        quotation for that specific journey, and nothing is booked until you accept
                        it. On the day your driver meets you at arrivals and your flight is tracked,
                        so a delayed landing moves the pickup rather than losing it.
                    </p>
                </div>
            </section>

            {/* ── C. Which terminal — FCO-specific, and a correction ───────── */}
            <section className="bg-white py-16 md:py-20 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Before you book</p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Which terminal are you landing at?
                            </h2>
                            <div className="space-y-5 text-gray-600 leading-relaxed">
                                <p>
                                    It is the one detail about Fiumicino that is worth getting right
                                    before you travel, and the one most often reported wrongly. The
                                    airport operator states that Fiumicino &ldquo;operates mainly
                                    through two passenger terminals&rdquo;.
                                </p>
                                <p>
                                    You will still find pages online — including, until this rewrite,
                                    this one — splitting arrivals across Terminal 1, 2 and 3 and
                                    sending domestic flights to a Terminal 2 the operator does not
                                    list among its passenger terminals. If you planned around that,
                                    plan again.
                                </p>
                                <p className="text-gray-500 text-sm">
                                    Source: Aeroporti di Roma, the airport operator. We have not
                                    reprinted a passenger-volume figure or a journey time, because
                                    neither could be verified.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            {terminals.map((t) => (
                                <div key={t.code} className="border border-gray-200 rounded-xl p-6">
                                    <h3 className="text-navy font-bold text-xl mb-1">{t.code}</h3>
                                    <p className="text-gray-400 text-xs mb-4 italic">{t.adr}</p>
                                    <ul className="space-y-2">
                                        {t.uses.map((u) => (
                                            <li key={u} className="flex gap-3 text-gray-600 text-sm">
                                                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2" aria-hidden="true" />
                                                {u}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}

                            <div className="bg-navy rounded-xl p-6 text-white">
                                <div className="flex items-center gap-3 mb-3">
                                    <AlertTriangle className="w-5 h-5 text-gold" aria-hidden="true" />
                                    <h3 className="font-bold text-sm">Your boarding pass beats any website</h3>
                                </div>
                                <p className="text-white/70 text-sm leading-relaxed">
                                    The operator warns that &ldquo;Terminal assignments may change
                                    due to operational needs&rdquo;. Go by what your airline tells
                                    you, and send us the terminal with your booking if you have it.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── D. SIGNATURE SECTION: four journeys out of FCO ───────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Where are you going?
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four very different journeys leave this airport
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            A run to a hotel near the Pantheon and a run to a ship at Civitavecchia
                            are not the same job, and they are not quoted the same way. Find yours.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {pathways.map((p, i) => (
                            <div
                                key={p.key}
                                className={`rounded-2xl p-7 md:p-8 border ${
                                    p.key === 'cruise'
                                        ? 'bg-gold/[0.07] border-gold/35'
                                        : 'bg-white/[0.04] border-white/10'
                                }`}
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <span className="shrink-0 w-11 h-11 rounded-lg bg-gold grid place-items-center">
                                        <p.icon className="w-5 h-5 text-navy" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-gold/70 text-[0.65rem] font-bold uppercase tracking-[0.25em] mb-1">
                                            Route {i + 1}
                                        </p>
                                        <h3 className="text-white font-bold text-xl leading-tight">{p.title}</h3>
                                    </div>
                                </div>

                                <p className="text-white/55 text-sm leading-relaxed mb-6">{p.lede}</p>

                                <ul className="flex flex-wrap gap-2">
                                    {p.items.map((it) => (
                                        <li key={it.href}>
                                            <Link
                                                href={it.href}
                                                className="inline-flex items-center gap-1.5 text-white/85 text-sm bg-white/[0.06] border border-white/10 rounded-full px-4 py-2 hover:bg-gold hover:text-navy hover:border-gold transition"
                                            >
                                                {it.name}
                                                <ChevronRight className="w-3.5 h-3.5" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <p className="text-white/40 text-sm mt-12 leading-relaxed max-w-3xl">
                        Road journey times are not listed anywhere on this page. Rome traffic makes
                        them unreliable enough that publishing one you might plan a flight or a
                        sailing around would be irresponsible — a realistic time comes with your
                        quotation instead.
                    </p>
                </div>
            </section>

            {/* ── E. Cruise port, its own block ────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-5xl mx-auto px-5">
                    <div className="border border-gray-200 rounded-2xl p-8 md:p-10">
                        <div className="flex items-center gap-3 mb-5">
                            <Ship className="w-6 h-6 text-gold" aria-hidden="true" />
                            <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold">
                                Flying into Rome for a cruise
                            </h2>
                        </div>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Civitavecchia is the port Rome sails from, and it is a long road journey
                            north up the coast rather than a trip across the city. The deadline is
                            set by your cruise line, which closes boarding well before the ship
                            leaves, and it does not move for traffic. That makes this the one
                            booking on this page where the timing matters more than the price.
                        </p>

                        <div className="grid sm:grid-cols-3 gap-5 mb-7">
                            {[
                                { icon: Ship, t: 'Tell us the ship', b: 'The vessel, its sailing time, and the terminal if your line has given you one. The port is large.' },
                                { icon: Clock, t: 'Build in slack', b: 'Work back from boarding close, not from departure, and allow for a motorway that can stand still.' },
                                { icon: PlaneTakeoff, t: 'Book the return too', b: 'Disembarkation mornings are busy at the port. The journey back to FCO is arranged the same way.' },
                            ].map((c) => (
                                <div key={c.t} className="bg-[#F8F9FB] rounded-xl p-5">
                                    <c.icon className="w-5 h-5 text-gold mb-3" aria-hidden="true" />
                                    <h3 className="text-navy font-bold text-sm mb-1.5">{c.t}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{c.b}</p>
                                </div>
                            ))}
                        </div>

                        <p className="text-gray-500 text-sm leading-relaxed">
                            We publish no journey time for this route, deliberately — it is the last
                            number anyone should plan a sailing around.{' '}
                            <Link href="/route/rome-fiumicino-to-civitavecchia-taxi" className="text-navy font-semibold hover:text-gold transition">
                                The Fiumicino to Civitavecchia page
                            </Link>{' '}
                            covers the journey in more detail, and the{' '}
                            <Link href="/distance/rome-fiumicino-to-civitavecchia-distance" className="text-navy font-semibold hover:text-gold transition">
                                distance guide
                            </Link>{' '}
                            sets out the route itself.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── F. Transport comparison ──────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Getting into Rome</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Five ways out of FCO, compared honestly
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            A private transfer is not the cheapest way into Rome and it is not always
                            the fastest. Fiumicino has a genuinely good train, and we would rather
                            say so than pretend otherwise. Everything below comes from the airport
                            operator or Trenitalia.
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
                            Train, bus and official taxi prices are set by the operators and the
                            municipality, not by us. They change, and a figure copied here would go
                            stale without anyone noticing — so check the current ones with
                            Trenitalia, the bus companies and ADR directly. Our own transfers have
                            no price list either: tell us the journey and you get a quotation for
                            it, which is fixed once you accept it.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── G. Arrivals, departures and the waiting rules ────────────── */}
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
                            { icon: PlaneLanding, title: 'Arriving at FCO', intro: 'You are landing and need collecting.', list: arrivalInfo },
                            { icon: PlaneTakeoff, title: 'Departing from FCO', intro: 'You are being collected and taken to the airport.', list: departureInfo },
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
                                From our published Terms, not a sales promise. Both halves of it.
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
                                Your flight is tracked, so the allowance runs from when the aircraft
                                actually lands, not from the scheduled time.
                            </p>
                            <p className="text-white/50 text-xs leading-relaxed">
                                The part sales pages leave out: if you have not appeared or made
                                contact within that period, the driver may leave and the booking is
                                treated as a no-show. Save the driver&apos;s number and message
                                them if you are held up at baggage reclaim or passport control.
                                Extra waiting you ask for is set out in your quotation and agreed in
                                advance — never charged without your agreement.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="border-l-2 border-gold pl-5">
                                <h3 className="text-navy font-bold text-sm mb-2">How the meeting works</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Transfers include a meet and greet at arrivals, and we track your
                                    flight, which is why the flight number matters. The exact meeting
                                    arrangement, and a number to contact on landing, are confirmed
                                    with you before the day rather than left to chance.
                                </p>
                            </div>
                            <div className="border-l-2 border-gold pl-5">
                                <h3 className="text-navy font-bold text-sm mb-2">Leaving a Rome hotel</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    The allowance for a hotel or address pickup is much shorter than
                                    the airport one — 15 minutes from the agreed time — so be
                                    downstairs and ready. Tell us the pickup time you want rather
                                    than expecting one to be chosen for you.
                                </p>
                            </div>
                            <div className="border-l-2 border-gray-200 pl-5">
                                <h3 className="text-navy font-bold text-sm mb-2">Journeys outside normal hours</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Early and late journeys can be requested and are subject to
                                    availability. Ask as far ahead as you can — it is also when the
                                    train and the airport coaches are not running.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── H. Quotation ─────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Your quotation</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no published price list, because the same airport pickup can be
                            a short run to a Termini hotel or a long haul to Sorrento. Each
                            quotation is prepared individually — and once you accept it, it is fixed.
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
                                <h3 className="text-navy font-bold">Paying for it</h3>
                            </div>
                            <ul className="space-y-3 mb-4">
                                {[
                                    'Cash to the driver on the day — the standard default',
                                    'Card by secure online payment link',
                                    'Bank transfer for pre-approved advance bookings',
                                ].map((p) => (
                                    <li key={p} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                                        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2" aria-hidden="true" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-400 text-xs leading-relaxed">
                                Each journey is quoted and invoiced on its own, which is normally
                                what expense systems require. All drivers hold NCC licences, the
                                Italian private-hire category.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── I. Booking ───────────────────────────────────────────────── */}
            <section id="fiumicino-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Arrange Your Rome Fiumicino Airport Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing.
                        </p>
                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location — the airport, or your address.',
                                'Enter the destination, with the hotel name and full address.',
                                'Add the travel date and time.',
                                'Tell us how many passengers and how much luggage.',
                                'Add your flight number, and your terminal if you know it.',
                                'Mention any extra stop or a cruise sailing time.',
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
                        <BookingForm sourceName="Rome Fiumicino Airport Page" />
                    </div>
                </div>
            </section>

            {/* ── J. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Rome Fiumicino Airport Transfers — Frequently Asked Questions"
                badge="Fiumicino Airport questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The city, the other Rome airport, individual journeys and the hotel pages
                        most often paired with a Fiumicino arrival.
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
