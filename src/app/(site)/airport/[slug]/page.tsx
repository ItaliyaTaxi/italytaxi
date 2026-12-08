import { notFound } from 'next/navigation';
import { airports } from '@/lib/page-data';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import { ShieldCheck, Clock, UserCheck, Plane, MousePointer2, MessageCircle, MapPin, AlertCircle, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import ServiceSchema from '@/components/ServiceSchema';
import Image from 'next/image';
import Link from 'next/link';
import { extraRoutesRome } from '@/lib/extra-routes-rome';
import VehiclePriceTable, { type VehicleTier } from '@/components/VehiclePriceTable';

// ── Airport-specific unique content ─────────────────────────────────────────
interface AirportRichData {
    terminalPickup: string;
    travelTimes: { destination: string; duration: string; note?: string }[];
    flightDelayPolicy: string;
    // Optional onward-route links for this airport. Opt-in: airports that
    // omit it render exactly as before (the block below is gated on it).
    relatedRoutes?: { href: string; label: string }[];
    // Full <title>, used verbatim in place of the generated
    // "{name} Transfer & Taxi | Italy Taxi Service" title below.
    seoTitle?: string;
    // Airport-specific FAQs appended after the generic ones. Opt-in: airports
    // that omit it render exactly the generic list. FAQSection builds the
    // FAQPage schema from the same combined array.
    extraFaqs?: { q: string; a: string; link?: { text: string; href: string } }[];
    // Meta description override. Airports that omit it use the generated one.
    seoDescription?: string;
    // Starting rates per vehicle, rendered above the journey-times block.
    // Opt-in: airports without confirmed rates render exactly as before.
    // Only ever populate this from rates the owner has confirmed.
    pricing?: {
        routeLabel: string;
        heading?: string;
        intro?: string;
        note?: string;
        vehicles: VehicleTier[];
    };
}

// Shorter display names used in the H1 and generated <title> where the full
// official name would read awkwardly or run long. Airports not listed here use
// `airport.name` from page-data unchanged.
const AIRPORT_DISPLAY_NAMES: Record<string, string> = {
    'bergamo': 'Milan Bergamo (Orio al Serio) Airport',
    'treviso': 'Treviso Canova Airport',
    'bologna-marconi': 'Bologna Airport',
    'genoa': 'Genoa Airport',
    'palermo': 'Palermo Airport',
};

function airportDisplayName(airport: { slug: string; name: string }): string {
    return AIRPORT_DISPLAY_NAMES[airport.slug] ?? airport.name;
}

const airportRichData: Record<string, AirportRichData> = {
    'rome-fiumicino': {
        terminalPickup:
            'At Rome Fiumicino (FCO), your driver will be waiting in the arrivals hall of your specific terminal — Terminal 1 (Schengen EU flights), Terminal 2 (domestic Alitalia/ITA), or Terminal 3 (all international non-EU flights). Look for your name sign held by the driver just after you exit the customs green/red channel and collect your luggage. Our drivers pre-register via the airport\'s official greeter system and hold a valid FCO airport pass. Do NOT exit through the taxi-hailing zone (immediately outside) — proceed to the designated meeting point displayed on your confirmation. If you cannot locate your driver after 10 minutes of exiting customs, call the driver directly using the number on your booking confirmation. We do not use the official FCO taxi rank (metered white taxis).',
        travelTimes: [
            { destination: 'Rome City Centre (Colosseum / Termini)', duration: '30–45 min', note: 'Via A91 motorway' },
            { destination: 'Vatican & Prati district', duration: '35–50 min', note: 'Direct via ring road' },
            { destination: 'Trastevere', duration: '40–55 min' },
            { destination: 'EUR business district', duration: '20–30 min', note: 'Closest major destination to FCO' },
            { destination: 'Civitavecchia Cruise Port', duration: '60–75 min', note: 'Via Aurelia coastal road' },
            { destination: 'Naples', duration: '2h 30min', note: 'Via A1 motorway' },
        ],
        flightDelayPolicy:
            'We include 60 minutes of complimentary waiting time from your actual landing time — not the scheduled arrival. We track your flight in real-time via FlightAware and FlightRadar24, so we know your exact landing time the moment the aircraft touches down. If your delay extends beyond 60 minutes (e.g. due to lost luggage or prolonged immigration queues), contact your driver directly via WhatsApp to update your expected exit time. Extended waiting beyond 60 minutes is quoted in advance and only charged with your agreement. We never abandon a booking due to a flight delay — your driver stays until you arrive.',
        relatedRoutes: extraRoutesRome.map((r) => ({ href: `/route/${r.slug}`, label: `Fiumicino to ${r.to}` })),
    },
    'milan-malpensa': {
        // Owner-confirmed 2026-12-08: starting rates €90 / €115 / €125 for the
        // Malpensa–Milan run. This replaces the conflicting "Da €75" that was
        // published on /it/servizi/trasferimenti-aeroportuali. Same three-tier
        // structure as the Rome page (€85 / €110 / €120).
        // "from" is mandatory — these are starting rates, never a fixed price.
        seoTitle: 'Malpensa Airport Transfer to Milan from €90 | Private Car',
        seoDescription:
            'Malpensa (MXP) to central Milan from €90 per car, €115 per van. Meet & greet in Terminal 1 or 2, flight tracking, 60 minutes free waiting. See all prices.',
        pricing: {
            routeLabel: 'Malpensa Airport to central Milan',
            heading: 'Malpensa to Milan — starting rates',
            intro:
                'Prices are per vehicle, not per person, and cover motorway tolls, fuel and parking. They are starting rates for the Malpensa–Milan city-centre run: your own address, party size and luggage are priced into the figure you are given before you book, and nothing is added afterwards without your agreement.',
            note:
                'Journeys starting between 22:00 and 06:00 and on Italian public holidays can carry a surcharge; where one applies it is shown before you book. For comparison, the official licensed-taxi tariff set by Regione Lombardia is €114 from Malpensa to the city of Milan. Lake Como, Bergamo, Lugano and Turin are priced separately — send the address for those.',
            vehicles: [
                {
                    tier: 'Sedan',
                    examples: 'Mercedes E-Class, BMW 5 Series or similar',
                    passengers: 'Up to 3 passengers',
                    bags: 'Up to 3 suitcases',
                    from: '€90',
                    popular: true,
                },
                {
                    tier: 'Van',
                    examples: 'Mercedes V-Class or similar',
                    passengers: 'Up to 7 passengers',
                    bags: 'Up to 10 suitcases',
                    from: '€115',
                },
                {
                    tier: 'Large van',
                    examples: 'Mercedes V-Class or similar',
                    passengers: '8 passengers',
                    bags: 'Up to 10 suitcases',
                    from: '€125',
                },
            ],
        },
        terminalPickup:
            'Milan Malpensa Airport (MXP) has two terminals: Terminal 2 is used only by easyJet; every other airline — including ITA Airways, Ryanair and Wizz Air — uses Terminal 1. Confirm your terminal when booking — the terminals are 3km apart and not walkable. Your driver will meet you in the arrivals hall of your correct terminal, name sign displayed, immediately after you clear customs. Terminal 1: exit into the arrivals hall, where your driver waits with a name sign. Terminal 2: exit directly from the single arrivals gate — the meeting area is just outside. From MXP, the drive to Milan city centre takes about 50–65 minutes under normal conditions. If you are connecting to Lake Como (about 50 min) or Bergamo (55–70 min), confirm at booking so the driver is positioned correctly.',
        travelTimes: [
            { destination: 'Milan City Centre (Duomo)', duration: '50–65 min', note: 'Via SS336 and A8 motorway' },
            { destination: 'Milan Centrale Train Station', duration: '55–70 min' },
            { destination: 'Lake Como (Como city)', duration: '45–60 min', note: 'Scenic route available' },
            { destination: 'Bergamo City Centre', duration: '55–70 min', note: 'Via A36 Pedemontana' },
            { destination: 'Lugano, Switzerland', duration: '70–85 min', note: 'Cross-border transfer available' },
            { destination: 'Turin City Centre', duration: '1h 45min' },
        ],
        flightDelayPolicy:
            'For all Milan Malpensa arrivals, we monitor your flight via live tracking from the moment it departs its origin airport. The first 60 minutes of waiting after landing are complimentary and included in your booking price. For flights significantly delayed (over 2 hours), our team will proactively contact you via WhatsApp to confirm the updated itinerary. Extended waiting beyond 60 minutes is quoted in advance and only charged with your agreement. We never cancel a booking due to a delay — your driver remains available until you are ready.',
        extraFaqs: [
            {
                q: 'How much is a taxi from Malpensa to Milan?',
                a: 'Official licensed taxis charge a fixed €114 from Malpensa to any address in the city of Milan, €94 to Fiera Milano in Rho and €128 to Linate airport, set by Regione Lombardia. Our private transfers start from €90 for a car carrying up to 3 passengers and 3 bags, from €115 for a van carrying up to 7 passengers, and from €125 for a van carrying 8. Those are starting rates rather than a tariff: send your flight, address, passengers and luggage and the figure for your actual journey is confirmed in writing before you book, usually within 2–3 hours. Tolls, fuel and parking are inside it.',
            },
            {
                q: 'Which Malpensa terminal will I arrive at?',
                a: 'Terminal 2 is used only by easyJet; every other airline, including Ryanair and Wizz Air, uses Terminal 1. The terminals are about 3 km apart, so tell us your airline and flight number when booking and your driver will wait at the right terminal.',
            },
            {
                q: 'Can you take me from Malpensa straight to Fiera Milano in Rho?',
                a: 'Yes. Fiera Milano is on the same side of Milan as Malpensa, so the transfer avoids the city centre and takes about 25–35 minutes in normal traffic. For the opening and closing days of large fairs, book early.',
                link: { text: 'Fiera Milano', href: '/milan-chauffeur-service#exhibition-venues' },
            },
            {
                q: 'Can you drive me from Malpensa to my hotel in central Milan?',
                a: 'Yes, door to door wherever a car can legally stop. Much of central Milan is inside the Area C charge zone and parts of the Duomo and fashion quarter are pedestrian, so send your full hotel address and we plan the route to the nearest accessible point.',
            },
            {
                q: 'How long does it take from Malpensa to Lake Como?',
                a: 'About 50 minutes to Como town in normal traffic. Bellagio takes about 1 h 35 and Varenna about 1 h 50 from Malpensa, because the lakeside roads beyond Como are slow. Tell us your exact lakeside address when booking.',
            },
        ],
    },
    'venice': {
        terminalPickup:
            'Venice Marco Polo Airport (VCE) has a single terminal. Your driver meets you in the arrivals hall name-board area, located directly after the baggage carousel exit. Important: Venice\'s island is car-free — your private taxi will transfer you to Piazzale Roma (the road terminus on the Venice island edge) or to any hotel in Venice Mestre (the mainland). For island hotels, luggage porter services (facchini) meet at Piazzale Roma to assist with the final water taxi or vaporetto leg. If your hotel is in Mestre, we deliver directly to the hotel entrance. For Verona, Padova, Treviso, or other Veneto mainland destinations, our taxi provides a direct door-to-door service without any Venice island complications. Water taxi connections (€80–€110 direct to island hotels) can be arranged separately on request.',
        travelTimes: [
            { destination: 'Piazzale Roma (Venice island access)', duration: '20–30 min' },
            { destination: 'Venice Mestre (mainland hotels)', duration: '15–20 min' },
            { destination: 'Verona City Centre', duration: '1h 20min' },
            { destination: 'Padova (Padua) City Centre', duration: '45–55 min' },
            { destination: 'Treviso City Centre', duration: '25–35 min' },
            { destination: 'Cortina d\'Ampezzo (Dolomites)', duration: '2h 30min', note: 'Seasonal mountain access' },
        ],
        flightDelayPolicy:
            'We provide real-time flight tracking for all VCE arrivals. The first 60 minutes of waiting after your actual landing time are included free of charge. For VCE-specific considerations: water-high (acqua alta) events between November and April can affect Piazzale Roma accessibility — our team monitors flood alerts proactively and will communicate any impact to your transfer plan before you land. If significant flooding affects Piazzale Roma, we will coordinate an alternative drop-off and water taxi arrangement at no extra cost. For delayed flights, your driver updates their position in real-time. Extended waiting beyond 60 minutes is quoted in advance and only charged with your agreement.',
    },
    'naples': {
        terminalPickup:
            'Naples Capodichino Airport (NAP) is a single-terminal airport. After collecting your luggage and clearing customs, your driver will be waiting in the arrivals hall holding your name sign, adjacent to the taxi and shuttle bus area. NAP is just 7km from Naples city centre — under normal traffic conditions, you\'ll reach your hotel in 15–20 minutes. For Amalfi Coast-bound passengers (Positano, Amalfi, Ravello, Sorrento), the journey time from NAP is 60–120 minutes depending on your specific destination and the season. For Pompeii transfers, allow 35–45 minutes. Our drivers for Amalfi Coast routes hold specialist knowledge of the SS163 coastal road and the inland A3 motorway bypass — they select the optimal route based on real-time conditions to get you to your coastal destination safely and efficiently.',
        travelTimes: [
            { destination: 'Naples City Centre', duration: '15–20 min', note: 'Via Autostrada Tangenziale' },
            { destination: 'Pompeii (main entrance)', duration: '35–45 min' },
            { destination: 'Sorrento', duration: '45–60 min' },
            { destination: 'Positano', duration: '75–100 min', note: 'Via SS163 coastal road' },
            { destination: 'Amalfi Town', duration: '90–120 min' },
            { destination: 'Ravello', duration: '100–130 min' },
        ],
        flightDelayPolicy:
            'Flight tracking is active from departure at origin for all NAP arrivals. The first 60 minutes of waiting after landing are included at no charge. Naples Capodichino is a compact airport — baggage claim is typically fast (15–20 minutes), so most passengers exit within 30 minutes of landing. For Amalfi Coast-bound transfers delayed significantly (over 1.5 hours), we proactively check SS163 coastal road conditions to plan the optimal departure timing — the coastal road is subject to traffic controls and closures in peak season. Extended waiting beyond 60 minutes is quoted in advance and only charged with your agreement. We never cancel for flight delays.',
    },
    'florence': {
        terminalPickup:
            'Florence Peretola Airport (FLR) is one of Italy\'s smallest and most convenient airports — the single terminal makes meeting your driver extremely straightforward. After collecting luggage from the single baggage carousel, exit via the arrivals gate where your driver will be visible immediately with your name sign. FLR is just 5km from Florence\'s historic city centre — the journey to your hotel typically takes 15–20 minutes. For hotels inside Florence\'s ZTL restricted zone (which covers nearly the entire city centre), our NCC-licensed drivers have pre-authorised access — this is critical, as standard metered taxis cannot legally enter ZTL areas without incurring fines. For onward connections to Siena, Pisa, or Chianti, confirm your destination at booking so the driver plans the appropriate route.',
        travelTimes: [
            { destination: 'Florence Historic Centre (Duomo area)', duration: '15–20 min' },
            { destination: 'Florence Santa Maria Novella Station', duration: '10–15 min' },
            { destination: 'Pisa City Centre', duration: '55–65 min', note: 'Via A11 or SP1r' },
            { destination: 'Siena City Centre', duration: '1h 15min', note: 'Scenic Chianti route available' },
            { destination: 'Lucca City Walls', duration: '45–55 min' },
            { destination: 'Chianti wine country (Greve)', duration: '40–50 min', note: 'Day trip option' },
        ],
        flightDelayPolicy:
            'We monitor all FLR arrivals in real-time. The first 60 minutes of waiting after landing are complimentary. FLR\'s compact size means baggage is typically on the belt within 10–15 minutes of landing — most passengers exit within 25 minutes of touchdown. For longer delays beyond the 60-minute free period, extended waiting is quoted in advance and only charged with your agreement. We maintain contact via WhatsApp throughout your journey — simply message your driver if you encounter any delays at immigration or baggage reclaim.',
    },
    'bologna-marconi': {
        terminalPickup:
            'Bologna Guglielmo Marconi Airport (BLQ) is a single-terminal airport with a compact, manageable arrivals hall. Your driver meets you just beyond the baggage collection area with a name-sign, in the meeting zone between the arrivals gate and the taxi/shuttle rank. BLQ is 6km from Bologna city centre — the drive takes approximately 20 minutes. The airport has a direct people-mover train (Marconi Express) to Bologna Centrale station, but a private taxi offers door-to-door service direct to your hotel without station transfers, particularly important if you are carrying luggage. For Modena (Ferrari Museum) and Parma connections, confirm your destination when booking — both cities are reached in under 50 minutes from BLQ via the A1 motorway.',
        travelTimes: [
            { destination: 'Bologna City Centre (Piazza Maggiore)', duration: '15–20 min' },
            { destination: 'Bologna Centrale Train Station', duration: '12–18 min' },
            { destination: 'Modena (Ferrari Museum)', duration: '40–50 min', note: 'Via A1 motorway' },
            { destination: 'Parma City Centre', duration: '55–65 min' },
            { destination: 'Ravenna City Centre', duration: '65–75 min', note: 'Via A14 Adriatica' },
            { destination: 'Florence City Centre', duration: '1h 30min' },
        ],
        flightDelayPolicy:
            'Flight tracking is active for all BLQ arrivals. The first 60 minutes of free waiting apply after actual landing. BLQ is a well-organised airport with typically fast baggage handling — most passengers exit within 20–25 minutes of landing. For significantly delayed flights (2+ hours), our team contacts you proactively via WhatsApp to confirm revised timing. Extended waiting beyond the 60-minute free period is quoted in advance and only charged with your agreement. In the event of a flight cancellation requiring a same-day alternative arrangement, contact our 24/7 WhatsApp line and we will do our best to accommodate rescheduling.',
    },
    'palermo': {
        seoTitle: 'Palermo Falcone Borsellino Airport Taxi | Book Your Transfer', // 60 chars
        terminalPickup:
            'Palermo Falcone Borsellino Airport (PMO) sits at Punta Raisi on the coast north-west of the city and operates from a single compact passenger terminal, which makes meeting your driver straightforward. Once you have collected your bags and walked through into the arrivals hall, your driver will be waiting with a sign showing your name, near the ground transport exit. From PMO the drive into central Palermo covers about 35 km and takes roughly 35–40 minutes on the A29 coastal motorway. There is a rail alternative, the Trinacria Express, but it terminates at Palermo Centrale and most hotels then need a further connection — which is why travellers with luggage generally prefer a direct door-to-door car. Western Sicily\'s main destinations are all served straight from the terminal: Monreale sits just above the city, Cefalù lies about an hour east along the coast, and Agrigento and the Valley of the Temples are reached across the island\'s interior.',
        travelTimes: [
            { destination: 'Palermo City Centre', duration: '35–40 min', note: 'Via the A29 coastal motorway' },
            { destination: 'Monreale Cathedral', duration: '~40 min' },
            { destination: 'Cefalù', duration: '~1 hour', note: 'East along the Tyrrhenian coast' },
            { destination: 'Agrigento (Valley of the Temples)', duration: '~1 h 50 min' },
        ],
        flightDelayPolicy:
            'Flight tracking is active from departure at your origin airport for every PMO arrival, so a late or early landing is picked up automatically and your driver\'s timing is adjusted before you reach the terminal. The first 60 minutes of waiting after landing are included at no charge. Palermo is a compact single-terminal airport and baggage reclaim is usually quick, so most passengers reach the arrivals hall within about 30 minutes of landing. Any extended wait beyond the included hour is agreed with you in advance rather than added afterwards. We do not cancel a booking because your flight is delayed — if your schedule changes in the air, message us and the pickup is re-planned.',
        relatedRoutes: [
            { href: '/route/palermo-airport-to-palermo-city-taxi', label: 'Palermo Airport to the city centre' },
            { href: '/route/palermo-airport-to-cefalu-taxi', label: 'Transfers to Cefalù' },
            { href: '/route/palermo-airport-to-agrigento-taxi', label: 'Agrigento and the Valley of the Temples' },
            { href: '/route/palermo-airport-to-monreale-taxi', label: 'Monreale cathedral transfer' },
            { href: '/route/cefalu-to-palermo-airport-taxi', label: 'Returning from Cefalù to the airport' },
            { href: '/city/palermo', label: 'Palermo taxi service' },
            { href: '/attraction-transfer/valley-of-the-temples-taxi-transfer', label: 'Valley of the Temples transfer' },
            { href: '/beach-transfer/san-vito-lo-capo-taxi', label: 'San Vito Lo Capo beach transfers' },
        ],
    },
    'verona': {
        seoTitle: 'Verona Airport Taxi to Lake Garda | Book Your Transfer', // 54 chars
        terminalPickup:
            'Verona Villafranca Airport (VRN) sits about 10 km south-west of Verona and works from a single passenger terminal, which keeps arrivals straightforward. Once you have collected your luggage, your driver will be waiting in the arrivals hall holding a sign with your name. VRN is the closest airport to Lake Garda — the southern lake towns of Peschiera, Lazise, Sirmione and Bardolino are all between 25 and 30 km away, roughly half an hour by road, while Verona city centre is about 15 km and 20 to 25 minutes. The public alternative is the airport shuttle bus to Verona Porta Nuova station, from which lake destinations need a further train or bus connection, so travellers with luggage generally prefer the direct door-to-door car.',
        travelTimes: [
            { destination: 'Verona City Centre', duration: '20–25 min', note: '~15 km' },
            { destination: 'Peschiera del Garda', duration: '~30 min', note: '~25 km, southern lake' },
            { destination: 'Sirmione', duration: '~35 min', note: '~30 km' },
            { destination: 'Lazise', duration: '~35 min', note: '~28 km' },
            { destination: 'Desenzano del Garda', duration: '~40 min', note: '~35 km' },
            { destination: 'Malcesine', duration: '~1 h 10', note: '~60 km, northern lake' },
            { destination: 'Riva del Garda', duration: '~1 h 20', note: '~85 km, top of the lake' },
            { destination: 'Trento', duration: '~1 hour', note: '~90 km' },
        ],
        flightDelayPolicy:
            'Flight tracking is active from departure at your origin airport for every VRN arrival, so a late or early landing is picked up automatically and your driver\'s timing adjusts before you reach the terminal. The first 60 minutes of waiting after landing are included at no charge, and Verona is a compact single-terminal airport where most passengers reach the arrivals hall well inside that window. Any longer wait is agreed with you in advance rather than added afterwards, and we do not cancel a booking because your flight is delayed. For departures in high summer, allow extra time on the return leg — the Lake Garda roads are busy in July and August.',
        relatedRoutes: [
            { href: '/route/verona-airport-to-lake-garda-taxi', label: 'Verona Airport to Lake Garda' },
            { href: '/verona-airport-to-sirmione', label: 'Transfers to Sirmione' },
            { href: '/verona-airport-to-peschiera-del-garda', label: 'Peschiera del Garda' },
            { href: '/verona-airport-to-desenzano-del-garda', label: 'Desenzano del Garda' },
            { href: '/verona-airport-to-malcesine', label: 'Malcesine on the northern lake' },
            { href: '/verona-airport-to-riva-del-garda', label: 'Riva del Garda' },
            { href: '/verona-airport-to-verona', label: 'Verona city centre' },
            { href: '/attraction-transfer/arena-di-verona-taxi-transfer', label: 'Arena di Verona transfers' },
        ],
    },
    'treviso': {
        seoTitle: 'Treviso Airport Taxi & Venice Transfers | Get a Quote', // 53 chars
        terminalPickup:
            'Treviso Airport (TSF, Antonio Canova) is Venice\'s low-cost second airport, about 3 km from Treviso city and roughly 40 km from Venice. It operates from a single compact terminal, and your driver waits in the arrivals hall by the exit with a name sign. There is no direct rail link from the airport, so reaching Venice means either the ATVO airport bus to Piazzale Roma or a private transfer straight to your destination. Note that Venice itself is car-free: a road transfer ends at the vehicle terminus at Piazzale Roma or Tronchetto, from where you continue on foot or by water. Mainland destinations such as Mestre, Treviso and Jesolo are reached door to door.',
        travelTimes: [
            { destination: 'Treviso City Centre', duration: '~15 min', note: '~8 km' },
            { destination: 'Venice (Piazzale Roma)', duration: '45–55 min', note: '~40 km, vehicle terminus' },
            { destination: 'Mestre', duration: '~40 min', note: '~35 km, door to door' },
            { destination: 'Jesolo', duration: '~45 min', note: '~40 km' },
            { destination: 'Padua', duration: '50–60 min', note: '~55 km' },
            { destination: 'Cortina d\'Ampezzo', duration: '~1 h 50', note: '~130 km, Dolomites' },
        ],
        flightDelayPolicy:
            'Flight tracking runs from departure at your origin airport for every TSF arrival, so your driver is already adjusting to a delayed or early landing before you reach the terminal. The first 60 minutes of waiting after landing are included at no charge, and any longer wait is agreed with you in advance. We do not cancel a booking because your flight is delayed. One Treviso-specific point: this is a low-cost airport and departure gates close strictly on time, so for the return leg allow about two hours before your flight rather than cutting it fine.',
        relatedRoutes: [
            { href: '/treviso-airport-to-venice-city-centre', label: 'Treviso Airport to Venice' },
            { href: '/treviso-airport-to-piazzale-roma', label: 'Piazzale Roma vehicle terminus' },
            { href: '/treviso-airport-to-mestre', label: 'Transfers to Mestre' },
            { href: '/treviso-airport-to-jesolo', label: 'Transfers to Jesolo' },
            { href: '/treviso-airport-to-cortina-dampezzo', label: 'Cortina d\'Ampezzo and the Dolomites' },
            { href: '/treviso-airport-to-padua', label: 'Padua transfers' },
            { href: '/treviso-airport-to-venice-cruise-port', label: 'Venice cruise port' },
            { href: '/airport/venice', label: 'Venice Marco Polo airport transfers' },
        ],
    },
    'cagliari': {
        seoTitle: 'Cagliari Airport Taxi & Beach Transfers | Get a Quote', // 54 chars
        terminalPickup:
            'Cagliari Elmas Airport (CAG) is southern Sardinia\'s principal gateway and sits only about 7 km from the city, which makes it one of the quickest airport arrivals in Italy — roughly 15 minutes to a Cagliari address. It works from a single passenger terminal, and your driver waits in the arrivals hall with a sign showing your name once you have collected your luggage. CAG is also the practical starting point for the island\'s southern beaches: Villasimius on the south-east coast and Chia on the south-west are both regular onward runs, and the coastal roads to each are slower than the distance suggests, so the journey times below are worth planning around rather than estimating from a map.',
        travelTimes: [
            { destination: 'Cagliari City Centre', duration: '~15 min', note: '~7 km' },
            { destination: 'Villasimius', duration: '~50–55 min', note: '~50 km, south-east coast' },
            { destination: 'Chia', duration: '~55–60 min', note: '~55 km, south-west coast' },
        ],
        flightDelayPolicy:
            'Flight tracking is active from departure at your origin airport for every CAG arrival, so a delayed or early landing is picked up automatically and your driver\'s timing adjusts before you reach the terminal. The first 60 minutes of waiting after landing are included at no charge, and Cagliari is a compact single-terminal airport where most passengers reach the arrivals hall well inside that window. Any longer wait is agreed with you in advance rather than added afterwards, and we do not cancel a booking because your flight is delayed. In July and August the roads to the southern beaches carry far more traffic than the rest of the year, so allow extra time on the return leg to the airport.',
        relatedRoutes: [
            { href: '/route/cagliari-airport-to-villasimius-taxi', label: 'Cagliari Airport to Villasimius' },
            { href: '/route/cagliari-airport-to-chia-taxi', label: 'Cagliari Airport to Chia' },
            { href: '/beach-transfer/sardinia-beach-transfers', label: 'Sardinia beach transfers' },
            { href: '/beach-transfer/costa-smeralda-taxi', label: 'Costa Smeralda transfers' },
            { href: '/airport/olbia', label: 'Olbia Airport, for northern Sardinia' },
            { href: '/services/airport-transfers', label: 'How airport transfers work' },
        ],
    },
    'catania-fontanarossa': {
        seoTitle: 'Catania Fontanarossa Airport Taxi Transfer | Reserve Online', // 59 chars
        terminalPickup:
            'Catania Fontanarossa (CTA) is Sicily\'s primary airport and sits immediately south of the city, which is why the run into central Catania takes only about 10 minutes. Scheduled arrivals are handled at Terminal A; after baggage reclaim, come through into the arrivals hall and your driver will be waiting with a name sign near the exit. CTA — rather than Palermo — is the practical gateway for eastern Sicily, and all of its main destinations are served directly from the terminal: Taormina on the coast to the north, Mount Etna inland, Syracuse to the south, and the baroque towns of the Val di Noto beyond. If Taormina is your destination, allow about an hour: the drive runs north on the coastal motorway and then climbs to the clifftop town, where the historic centre is pedestrianised, so your driver stops at the nearest permitted access point.',
        travelTimes: [
            { destination: 'Catania City Centre', duration: '~10 min' },
            { destination: 'Taormina', duration: '~1 hour', note: '~60 km via the coastal motorway' },
            { destination: 'Mount Etna', duration: '~1 hour', note: '~45 km inland' },
            { destination: 'Syracuse (Siracusa)', duration: '~1 hour', note: '~65 km south' },
        ],
        flightDelayPolicy:
            'Flight tracking runs from departure at your origin airport for every CTA arrival, so your driver is already adjusting to a delayed or early landing before you reach the terminal. The first 60 minutes of waiting after landing are included at no charge, and any longer wait is agreed with you in advance. We do not cancel a booking because your flight is delayed. One Catania-specific point is worth knowing: Fontanarossa occasionally restricts or suspends operations when ash from Mount Etna affects the runway, and flights are then delayed or diverted. Those closures are outside anyone\'s control, but because we track your actual flight rather than your scheduled time, a diversion or long delay does not leave you without the transfer you booked — contact us and we will re-plan the pickup around your revised arrival.',
        relatedRoutes: [
            { href: '/route/catania-airport-to-taormina-taxi', label: 'Catania Airport to Taormina' },
            { href: '/route/catania-airport-to-syracuse-taxi', label: 'Syracuse transfers' },
            { href: '/route/catania-airport-to-mount-etna-taxi', label: 'Mount Etna transfer' },
            { href: '/route/catania-airport-to-ragusa-taxi', label: 'Ragusa and the Val di Noto' },
            { href: '/route/catania-airport-to-noto-taxi', label: 'Noto transfer service' },
            { href: '/route/catania-airport-to-agrigento-taxi', label: 'Crossing to Agrigento' },
            { href: '/city/taormina', label: 'Taormina taxi service' },
            { href: '/attraction-transfer/mount-etna-taxi-transfer', label: 'Mount Etna excursion transfer' },
        ],
    },
};

export async function generateStaticParams() {
    return airports.map((airport) => ({
        slug: airport.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const airport = airports.find((a) => a.slug === slug);
    if (!airport) return {};
    const airportName = airport.name;

    return {
        // An airport that sets seoTitle in airportRichData controls its whole
        // <title>; the rest use "{display name} Transfer & Taxi | Italy Taxi Service".
        title: { absolute: airportRichData[slug]?.seoTitle ?? `${airportDisplayName(airport)} Transfer & Taxi | Italy Taxi Service` },
        // The generated description previously claimed "24/7 service" and
        // "fixed pricing" on every airport page. Both are owner-confirmed
        // FALSE. Airports can override this with seoDescription.
        description:
            airportRichData[slug]?.seoDescription ??
            `Private taxi transfers to and from ${airportName}. NCC-licensed, English-speaking drivers, meet & greet on arrival and flight tracking. Get your price before you book.`,
        alternates: {
            canonical: `/airport/${slug}`,
        }
    };
}

export default async function AirportPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const airport = airports.find((a) => a.slug === slug);
    if (!airport) notFound();

    const rich = airportRichData[slug];

    const airportFaqs = [
      {
        q: `Where do I meet my driver at ${airport.name}?`,
        a: "Your driver will be waiting in the arrivals hall, right after you pass through customs and collect your luggage. They will hold a sign with your name clearly visible."
      },
      {
        q: `Does the price for a transfer from ${airport.name} include parking?`,
        a: "Yes, our prices are all-inclusive. All airport parking fees, fuel, and highway tolls are covered in the fixed price we quote you."
      },
      {
        q: "What if I can't find my driver at the airport?",
        a: "Don't worry. You will receive the driver's phone number via WhatsApp or email before your arrival. You can also contact our 24/7 support line for immediate assistance."
      },
      {
        q: "How early should I book my transfer to the airport?",
        a: "We recommend booking at least 24 hours in advance. However, if you have a last-minute flight, contact us via WhatsApp and we will do our best to accommodate you."
      },
      {
        q: "Can the driver wait if I have a delay at baggage claim?",
        a: "We include 60 minutes of free waiting time from the moment your flight lands. If you encounter significant delays (like lost luggage), please call the driver to let them know."
      },
      {
        q: "Are baby seats and child boosters provided for airport transfers?",
        a: "Yes, we provide high-quality baby seats and child booster seats free of charge upon request. Just mention your requirements and the age of your children when completing your booking."
      },
      {
        q: "What type of vehicles do you use for airport transfers?",
        a: "We operate a premium fleet including standard sedans (Mercedes E-Class or similar) and luxury minivans (Mercedes V-Class) for up to 7 passengers; larger groups use more than one vehicle."
      }
    ];

    const icons = [<Plane key="1" />, <ShieldCheck key="2" />, <UserCheck key="3" />, <Clock key="4" />, <MousePointer2 key="5" />];

    return (
        <main className="font-inter bg-white text-navy-rich">
            <ServiceSchema 
                name={`Private Transfer to ${airport.name}`} 
                description={`Reliable private taxi transfer and meet & greet service to or from ${airport.name}.`} 
                url={`https://www.italytaxiservice.com/airport/${slug}`} 
                image={airport.hero_image}
            />
            <Navbar />

            <PageHero
                titleTop={airportDisplayName(airport)}
                titleBottom="Transfer & Taxi"
                description={`Reliable, luxury transfer service to and from ${airport.name} with professional English-speaking drivers.`}
                backgroundImage={airport.hero_image}
                buttonText="Book Your Airport Transfer"
                breadcrumbs={[
                    { name: "Airport Transfers", item: "/services/airport-transfers" },
                    { name: airport.name, item: `/airport/${slug}` }
                ]}
            />

            {/* Introduction Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="animate-slide-left [animation-delay:0.2s]">
                            <p className="text-sm font-bold uppercase text-gold tracking-[0.4em] mb-4">Introduction</p>
                            <h2 className="text-3xl md:text-5xl font-bold text-navy mb-8 leading-tight">Travel from {airport.name} in Comfort</h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                {airport.description}
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-10">
                                Whether you're traveling for business or leisure, our door-to-door transportation ensures you reach your destination without the stress of navigating public transport or waiting for local cabs.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <div className="px-6 py-3 bg-gray-50 rounded-full border border-gray-100 text-navy font-bold text-sm tracking-wide">
                                    Fixed Pricing
                                </div>
                                <div className="px-6 py-3 bg-gray-50 rounded-full border border-gray-100 text-navy font-bold text-sm tracking-wide">
                                    Airport Meet & Greet
                                </div>
                            </div>
                        </div>
                        <div className="relative h-[450px] rounded-[3rem] overflow-hidden shadow-2xl animate-fade-in [animation-delay:0.4s]">
                            <Image
                                src={airport.hero_image}
                                alt={`Luxury car waiting at ${airport.name}`}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── NEW: Terminal Pickup Instructions ───────────────────────────────────── */}
            {rich && (
                <section className="py-24 bg-gray-50">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mx-auto">
                            <div className="text-center mb-12">
                                <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">Where to Find Us</p>
                                <h2 className="text-3xl md:text-4xl font-bold text-navy">Terminal Pickup Instructions</h2>
                                <div className="w-20 h-1 bg-gold mx-auto mt-5" />
                            </div>
                            <div className="bg-white border border-gray-100 rounded-[2rem] p-10 shadow-sm">
                                <p className="text-gray-600 text-lg leading-relaxed">{rich.terminalPickup}</p>
                                <div className="mt-8 grid sm:grid-cols-3 gap-4">
                                    <div className="bg-navy/5 rounded-xl p-5 text-center">
                                        <p className="text-2xl font-extrabold text-navy mb-1">Name Sign</p>
                                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">In arrivals hall</p>
                                    </div>
                                    <div className="bg-navy/5 rounded-xl p-5 text-center">
                                        <p className="text-2xl font-extrabold text-navy mb-1">60 min</p>
                                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Free waiting</p>
                                    </div>
                                    <div className="bg-navy/5 rounded-xl p-5 text-center">
                                        <p className="text-2xl font-extrabold text-navy mb-1">24/7</p>
                                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Flight tracking</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* ── Starting rates per vehicle (airports with confirmed rates only) ────── */}
            {rich?.pricing && (
                <VehiclePriceTable
                    routeLabel={rich.pricing.routeLabel}
                    heading={rich.pricing.heading}
                    intro={rich.pricing.intro}
                    note={rich.pricing.note}
                    vehicles={rich.pricing.vehicles}
                />
            )}

            {/* ── NEW: Travel Times to Key Destinations ───────────────────────────────── */}
            {rich && rich.travelTimes.length > 0 && (
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-14">
                            <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">Journey Times</p>
                            <h2 className="text-3xl md:text-4xl font-bold text-navy">Estimated Travel Times from {airport.name}</h2>
                            <div className="w-20 h-1 bg-gold mx-auto mt-5" />
                            <p className="text-gray-500 mt-5 max-w-xl mx-auto">All times are estimated under normal traffic conditions. Your driver monitors live traffic and selects the fastest route.</p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
                            {rich.travelTimes.map((item, i) => (
                                <div key={i} className="bg-gray-50 border border-gray-100 rounded-[1.5rem] p-7 flex gap-5 items-start hover:border-gold/40 hover:shadow-md transition-all">
                                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                                        <MapPin className="w-4 h-4 text-gold" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-navy text-base leading-snug mb-1">{item.destination}</p>
                                        <p className="text-gold font-extrabold text-xl">{item.duration}</p>
                                        {item.note && <p className="text-gray-400 text-xs mt-1">{item.note}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── Onward transfers from this airport (opt-in via rich.relatedRoutes) ──── */}
            {rich?.relatedRoutes && rich.relatedRoutes.length > 0 && (
                <section className="py-24 bg-gray-50 border-y border-gray-100">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-14">
                            <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">Where Next</p>
                            <h2 className="text-3xl md:text-4xl font-bold text-navy">Onward Transfers from {airport.name}</h2>
                            <div className="w-20 h-1 bg-gold mx-auto mt-5" />
                            <p className="text-gray-500 mt-5 max-w-xl mx-auto">Pick the transfer that matches your destination for route-specific journey details.</p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                            {rich.relatedRoutes.map((route, i) => (
                                <Link
                                    key={i}
                                    href={route.href}
                                    className="group bg-white border border-gray-100 rounded-[1.25rem] px-6 py-5 flex items-center gap-3 hover:border-gold/50 hover:shadow-md transition-all"
                                >
                                    <ArrowRight className="w-4 h-4 text-gold shrink-0 group-hover:translate-x-1 transition-transform" />
                                    <span className="text-navy font-semibold leading-snug">{route.label}</span>
                                </Link>
                            ))}
                        </div>
                        {/* Contextual enquiry prompt — for destinations not listed above */}
                        <div className="max-w-3xl mx-auto mt-12 bg-white border border-gray-100 rounded-[1.5rem] p-8 text-center shadow-sm">
                            <h3 className="text-xl font-bold text-navy mb-2">Destination not listed?</h3>
                            <p className="text-gray-600 mb-6">Send us your hotel or address and we will confirm a fixed price for the journey before you travel.</p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <a
                                    href={`https://wa.me/923148932631?text=${encodeURIComponent(`Hi, I'd like a quote for a transfer from ${airport.name}.`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-7 rounded-xl hover:bg-[#128C7E] transition-colors"
                                >
                                    <MessageCircle className="w-5 h-5" />
                                    Ask on WhatsApp
                                </a>
                                <Link
                                    href="/book-now"
                                    className="inline-flex items-center justify-center gap-2 bg-navy text-white font-bold py-3 px-7 rounded-xl hover:bg-gold hover:text-navy transition-colors"
                                >
                                    Request a Quote
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Get a Quote CTA Section */}
            <section className="py-24 bg-[#0F1C2E] text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#F4C430 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }} />
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">Custom Quote</p>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">How Much Does a Transfer from {airport.name} Cost?</h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                            Every airport transfer is priced individually based on your destination, vehicle type, and travel date — all fully fixed and confirmed before you land. No meters, no surprises.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-6 mb-12">
                            <div className="bg-white/5 border border-white/10 rounded-[1.5rem] p-6 text-center">
                                <div className="text-3xl mb-3">🚗</div>
                                <h3 className="text-white font-bold mb-1">Standard Sedan</h3>
                                <p className="text-gray-400 text-sm">Up to 3 passengers + 2 bags</p>
                            </div>
                            <div className="bg-gold rounded-[1.5rem] p-6 text-center text-navy relative">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-navy text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Most Booked</div>
                                <div className="text-3xl mb-3">🚐</div>
                                <h3 className="font-bold mb-1">Luxury Minivan</h3>
                                <p className="text-navy/70 text-sm">Up to 7 passengers + 7 bags</p>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href={`https://wa.me/923148932631?text=${encodeURIComponent(`Hi, I'd like a quote for a transfer from ${airport.name}`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-[#25D366] text-white font-bold py-4 px-8 rounded-2xl hover:bg-[#128C7E] transition-colors text-lg"
                            >
                                <MessageCircle className="w-5 h-5" />
                                Get a Free Quote on WhatsApp
                            </a>
                            <a
                                href="/book-now"
                                className="inline-flex items-center gap-3 bg-gold text-navy font-bold py-4 px-8 rounded-2xl hover:bg-white transition-colors text-lg"
                            >
                                Request a Quote Online
                                <ArrowRight className="w-5 h-5" />
                            </a>
                        </div>
                        <p className="text-gray-500 text-sm mt-6">Fixed price confirmed before your journey. No meters. No hidden fees.</p>
                    </div>
                </div>
            </section>

            {/* ── NEW: Flight Delay Policy ─────────────────────────────────────────────── */}
            {rich && (
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mx-auto">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                                    <AlertCircle className="w-6 h-6 text-gold" />
                                </div>
                                <div>
                                    <p className="text-gold text-sm font-bold uppercase tracking-[0.4em]">We Track Every Flight</p>
                                    <h2 className="text-3xl md:text-4xl font-bold text-navy">Flight Delay Policy</h2>
                                </div>
                            </div>
                            <div className="bg-navy/3 border-l-4 border-gold bg-gray-50 rounded-r-[2rem] p-10">
                                <p className="text-gray-600 text-lg leading-relaxed">{rich.flightDelayPolicy}</p>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Why Choose Section */}
            <section className="py-24 bg-gray-50 overflow-hidden text-center">
                <div className="container mx-auto px-6 mb-16">
                    <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">Our Excellence</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-navy">Why Choose This Airport Service</h2>
                    <div className="w-20 h-1 bg-gold mx-auto mt-6" />
                </div>

                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {airport.features.map((feature, index) => (
                            <div
                                key={index}
                                className="uiverse-card p-10 group animate-slide-left min-h-[250px]"
                                style={{ animationDelay: `${index * 0.15}s` }}
                            >
                                <div className="flex flex-col items-center text-center w-full">
                                    <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy transition-all duration-500">
                                        <div className="text-gold group-hover:text-navy transform group-hover:scale-110 transition-transform">
                                            {icons[index % icons.length]}
                                        </div>
                                    </div>
                                    <h3 className="text-white font-bold text-xl mb-4 group-hover:text-gold transition-colors">{feature}</h3>
                                    <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Standard Inclusion</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Customer reviews: the three hardcoded testimonials that used to sit here
                were invented (fictional names and 5-star ratings, identical on all 19
                airport pages) and were removed on request. Real, verified reviews are
                collected on Trustpilot — the floating Trustpilot button in
                FloatingContact links to the live profile. Do not reinstate placeholder
                reviews here; add a Trustpilot TrustBox if an on-page widget is wanted. */}

            <FAQSection faqs={[...airportFaqs, ...(rich?.extraFaqs ?? [])]} title={`${airport.name.split(' ')[0]} Airport FAQ`} />

            {/* Booking & CTA Section */}
            <section className="py-24 bg-[#0F1C2E] relative overflow-hidden">
                {/* Pattern Overlay */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#F4C430 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
                        <div className="w-full lg:w-1/2 animate-slide-left">
                            <p className="text-sm font-bold uppercase text-gold tracking-[0.4em] mb-6">Reservation</p>
                            <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-8">
                                Book your <span className="text-gold">{airport.name}</span> transfer today!
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
                                Send your flight details and receive a fixed, all-inclusive quote, usually within 2–3 hours.
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-white font-bold text-sm">Real-time Flight Tracking</p>
                                        <p className="text-gray-500 text-xs">We wait even if your flight is delayed</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                                        <ShieldCheck className="w-5 h-5" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-white font-bold text-sm">Secure Booking</p>
                                        <p className="text-gray-500 text-xs">SSL Encrypted processing</p>
                                    </div>
                                </div>
                            </div>

                            {/* WhatsApp Direct Contact */}
                            <div className="mt-12 p-6 bg-white/5 rounded-[2rem] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                                <div>
                                    <h4 className="text-white font-bold mb-1">Need help immediately?</h4>
                                    <p className="text-gray-400 text-sm">Chat with our 24/7 dispatch</p>
                                </div>
                                <a href="https://wa.me/923148932631" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#25D366] text-white font-bold py-3 px-6 rounded-xl hover:bg-[#128C7E] transition-colors">
                                    <MessageCircle className="w-6 h-6" />
                                    WhatsApp
                                </a>
                            </div>
                        </div>

                        <div className="w-full lg:w-1/2">
                            <BookingForm sourceName="Airport Transfer Page" />
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}
