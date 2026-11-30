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
    Plane, PlaneLanding, PlaneTakeoff, Bus, Car, Ship, Landmark, Mountain,
    Building2, ChevronRight, MessageCircle, MapPin, Users, Luggage,
    CalendarClock, Moon, AlertTriangle,
} from 'lucide-react';

/**
 * /airport/naples — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared airport/[slug] template. A static segment
 * takes the URL over without adding one, as /airport/bergamo, /airport/turin,
 * /airport/milan-malpensa and /airport/rome-ciampino already do. Confirmed
 * after build via prerender-manifest srcRoute. Neither the template nor
 * page-data.ts is touched.
 *
 * ## Claims dropped
 *
 * The shared airportRichData['naples'] block and the page-data entry carry a
 * large set of claims. None of the following is republished:
 *
 *   "7km from the city centre"            unverified — see distance note
 *   "single-terminal airport"             unverified by the operator
 *   "60 minutes of waiting ... no charge" unverified
 *   "We never cancel for flight delays"   unverified
 *   "select the optimal route"            unsupported superlative
 *   "Fixed price", "no meter surprises"   contradicts the quote model
 *   "24/7 availability"                   NOT confirmed — see below
 *   travel times 15–20 / 35–45 / 45–60 /
 *     75–100 / 90–120 / 100–130 min       none verifiable; none published
 *   sedan 3+2, minivan 7+7                unverified fleet inventory
 *   "faster ... than any public option"   unsupported comparison
 *
 * Owner-confirmed and therefore stated: meet and greet at arrivals, flight
 * tracking, NCC-licensed drivers, and transfer enquiries to Herculaneum.
 *
 * Owner-corrected and therefore absent:
 *   - 24/7. Cover is "subject to availability", so journeys outside normal
 *     hours are described as requestable, never guaranteed.
 *   - Luggage assistance. The owner has confirmed this is NOT provided, so it
 *     must not appear anywhere on this page or be reintroduced later.
 *
 * ## Sources
 *
 * OFFICIAL — GESAC, the airport operator, at aeroportodinapoli.it (/en/home,
 * /en/taxi, /en/by-bus, /en/how-to-arrive):
 *   - operator "GE.S.A.C. S.p.a. NAPOLI", "Aeroporto di Capodichino - 80144 Napoli"
 *   - "Naples International Airport is closed from 10.30pm to 3.30am, except
 *     for exceptional flight delays."
 *   - Alibus is run by ANM and stops at "Piazza Garibaldi (Central Station)"
 *     and "Molo Angioino/Beverello (Stazione Marittima)", plus
 *     "Immacolatella/Porta di Massa"
 *   - "Journey time Airport - Central Station and vice versa: 15 min approx."
 *     and "Journey time Airport - Port and vice versa: approx. 35 min"
 *   - "From 1 November 2026, the Alibus service will operate from 06:00 to
 *     09:00 and from 15:00 to 18:00, with departures every 30 minutes."
 *   - Alibus tickets are sold "at the vending machines, located on the ground
 *     floor of the arrivals area"
 *   - "The taxi lane is located in front of the arrivals."
 *   - "Flat rates are available for both urban and suburban routes (City
 *     Center, Molo Beverello, Mergellina, Pompei, Caserta etc)", which
 *     "include extra charge: to/from airport, night ride, holiday, luggage and
 *     animals", while "Naples motorway toll and radio taxi call are not
 *     included"
 *   - a shared taxi "connects the Airport, the Central Station and the
 *     Port(Molo Beverello)", from a "Pick-up" parking area "located
 *     approximately 100 metres from Arrivals"
 *
 * SECONDARY — Wikipedia, used only where the operator is silent and labelled
 * as approximate: the IATA code NAP, and the airport's position in the
 * Capodichino area of the San Pietro a Patierno district.
 *
 * DELIBERATELY NOT PUBLISHED:
 *   - Any taxi fare amount. The official tariff is a PDF that could not be
 *     read, and its filename says 2024. The page says flat rates exist and
 *     tells readers to check the current figure, the same policy applied to
 *     /airport/rome-ciampino.
 *   - The distance in km. The existing "7 km" claim has no source;
 *     Wikipedia's own text says 5.9 km north-north-east, which contradicts it.
 *     The copy therefore describes the airport as close to the city without a
 *     number.
 *   - The terminal count. No operator page states one.
 *   - Any metro or rail station at the airport. The operator's transport pages
 *     never mention one; a Line 1 station is reported as still under
 *     construction, so claiming it exists would be wrong.
 *   - A temporary runway-closure notice that was on the operator's home page
 *     when this was written. It expires, and a stale notice is worse than none.
 */

const CANONICAL = '/airport/naples';

/**
 * The existing image. It genuinely shows an airport apron — aircraft, ground
 * vehicles, a control tower and mountains behind — unlike the Rome hero, which
 * turned out to be the Tyrrhenian coast. It is plausibly Capodichino but
 * nothing in the project records where it was taken, so the alt text describes
 * what is visible and does not assert that it is Naples.
 */
const HERO_IMAGE = '/images/naples airport.jpeg';
const HERO_ALT =
    'An airport apron with parked aircraft, ground vehicles and a control tower, with mountains on the horizon';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Naples%20airport%20transfer.';

export const metadata: Metadata = {
    // 59 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    // Keyword first, call to action second, brand last — the structure agreed
    // for /airport/rome-ciampino.
    title: { absolute: 'Naples Airport Transfers — Book a Taxi | Italy Taxi Service' },
    description:
        'Arrange a private transfer from Naples Airport to Naples, Pompeii, Sorrento and the Amalfi Coast. Share your journey details and request a quotation.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Naples Airport Transfers — Book a Taxi | Italy Taxi Service',
        description:
            'Private transfers to and from Naples Airport (NAP) — Naples, Pompeii, Sorrento, Positano, Amalfi and Ravello.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── Destinations, grouped by the kind of journey rather than as one flat
      list. Every href was confirmed to return 200. ───────────────────────── */

const destinationGroups = [
    {
        icon: Building2,
        heading: 'Naples itself',
        blurb: 'The airport sits on the edge of the city, so these are short journeys.',
        items: [
            { name: 'The historic centre', note: 'Narrow streets and restricted areas mean the drop-off may be the nearest point a vehicle can legally stop.' },
            { name: 'Napoli Centrale and Piazza Garibaldi', note: 'For onward rail. Note this is the station, not the airport and not the port — three separate places that get confused.' },
            { name: 'Chiaia and Vomero', note: 'The residential and hotel districts west and above the centre.' },
            { name: 'Naples more widely', note: 'Including the ports and the suburbs.', href: '/city/naples', label: 'Naples city transfers' },
        ],
    },
    {
        icon: Landmark,
        heading: 'The archaeological sites',
        blurb: 'Reachable directly from the airport, and often added as a stop on the way south.',
        items: [
            { name: 'Pompeii', href: '/route/naples-airport-to-pompeii-taxi', label: 'Naples Airport to Pompeii transfer' },
            { name: 'Pompeii transfer service', note: 'How visits to the site are usually arranged.', href: '/attraction-transfer/pompeii-taxi-transfer', label: 'Pompeii transfer service' },
            { name: 'Herculaneum', note: 'Transfer enquiries are accepted here too, subject to availability like any other journey. There is no dedicated route page, so send it with your request.' },
        ],
    },
    {
        icon: Mountain,
        heading: 'The Sorrento peninsula and Amalfi Coast',
        blurb: 'The longer journeys, and the ones where the exact address matters most.',
        items: [
            { name: 'Sorrento', href: '/route/naples-airport-to-sorrento-taxi', label: 'Naples Airport to Sorrento transfer' },
            { name: 'Positano', href: '/route/naples-airport-to-positano-taxi', label: 'Naples Airport to Positano transfer' },
            { name: 'Amalfi', href: '/route/naples-airport-to-amalfi-taxi', label: 'Naples Airport to Amalfi transfer' },
            { name: 'Ravello', href: '/route/naples-airport-to-ravello-taxi', label: 'Naples Airport to Ravello transfer' },
            { name: 'Praiano', href: '/route/naples-airport-to-praiano-taxi', label: 'Naples Airport to Praiano transfer' },
        ],
    },
];

/* ── Transport options. Operator-sourced detail only. ───────────────────── */

const transportOptions = [
    {
        icon: Bus,
        name: 'Alibus airport shuttle',
        detail:
            'Run by ANM, stopping at Piazza Garibaldi for Napoli Centrale and at Molo Angioino/Beverello for the port. The airport gives journey times of about 15 minutes to Central Station and about 35 minutes to the port, and sells tickets from vending machines on the ground floor of arrivals.',
        warn: 'The operator states that from 1 November 2026 Alibus runs only 06:00–09:00 and 15:00–18:00, every 30 minutes. Outside those windows it is not an option — check before you rely on it.',
        suits: 'Daytime arrivals heading to the station or the port, travelling light.',
        source: 'Airport website',
    },
    {
        icon: Car,
        name: 'Official airport taxi',
        detail:
            'The airport states that the taxi lane is in front of arrivals, and that flat rates exist for both urban and suburban routes including the city centre, Molo Beverello, Mergellina, Pompei and Caserta. Those flat rates include airport, night, holiday and luggage supplements, but not motorway tolls or the radio-taxi call charge.',
        suits: 'Arriving without a booking and willing to queue at the rank.',
        source: 'Airport website',
    },
    {
        icon: Users,
        name: 'Shared taxi',
        detail:
            'The airport describes a shared service connecting the airport, Central Station and the port at Molo Beverello, departing from a pick-up parking area roughly 100 metres from arrivals.',
        suits: 'Solo travellers on one of those three fixed legs who do not mind sharing.',
        source: 'Airport website',
    },
    {
        icon: Plane,
        name: 'Pre-booked private transfer',
        detail:
            'Arranged in advance for a named passenger to a specific address, with the vehicle matched to your group and luggage, a meet and greet at arrivals, and the meeting arrangement agreed before you travel.',
        suits: 'Groups, families, heavy luggage, coastal destinations, and any arrival outside the shuttle’s hours.',
        source: 'What this page offers',
    },
];

const arrivalInfo = [
    'Your flight number and arrival date',
    'How many passengers are travelling',
    'How many cases, and anything oversized',
    'The full destination address',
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
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses. On the coast this decides where a vehicle can stop at all.' },
    { icon: CalendarClock, label: 'Date and time', body: 'When you land, or when you need collecting.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, which sets the vehicle size.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, so it actually fits.' },
    { icon: Plane, label: 'Flight details', body: 'Your flight number, so the journey is planned around it.' },
    { icon: Car, label: 'Extra stops', body: 'A stop at Pompeii on the way south, for instance, changes the quote.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. ───────── */

const faqs = [
    {
        q: 'Where is Naples Airport?',
        a: 'Naples International Airport, also called Naples Capodichino and shown as NAP on tickets, sits in the Capodichino area on the northern edge of Naples. It is close enough to the city that the run into the centre is a short one, which is unusual for a major Italian airport.',
    },
    {
        q: 'How do I arrange a private transfer from Naples Airport?',
        a: 'Send your flight number, arrival date, how many passengers and cases you have, and the destination address. We come back with a quotation for that journey, and nothing is confirmed until you accept it.',
    },
    {
        q: 'Will someone meet me at arrivals, and what if my flight is late?',
        a: 'Yes, transfers include a meet and greet at arrivals, and we track your flight, so send the flight number when you book. The meeting arrangement is confirmed with you before the day along with a contact number to use once you land. If you already know of a delay, tell us as early as you can; the waiting arrangement is agreed with you as part of the booking rather than being a standard allowance.',
    },
    {
        q: 'Can I book a transfer from Naples Airport to Pompeii?',
        a: 'Yes, and it is also a common stop on the way to the coast rather than a separate trip. If you want to stop at Pompeii en route to Sorrento or the Amalfi Coast, say so when you ask and the quotation will include the stop.',
        link: { text: 'Naples Airport to Pompeii', href: '/route/naples-airport-to-pompeii-taxi' },
    },
    {
        q: 'Can I travel from Naples Airport to Sorrento, Positano, Amalfi or Ravello?',
        a: 'Yes, all four are regular journeys and each has its own route page. They are separate destinations rather than interchangeable ones, and the roads to each differ, so tell us the exact town and the full address of where you are staying.',
        link: { text: 'each has its own route page', href: '/city/amalfi-coast' },
    },
    {
        q: 'How do I get from Naples Airport to Capri?',
        a: 'Capri is an island, so no road transfer can reach it. The journey is two legs: a private transfer from the airport to the ferry port in Naples, then a separate ferry or hydrofoil crossing that you book yourself. We can arrange and time the road leg to your sailing; we do not sell the sea crossing.',
        link: { text: 'two legs', href: '/route/naples-airport-to-capri-taxi' },
    },
    {
        q: 'Is the Alibus shuttle a good alternative?',
        a: 'It can be, for the station or the port in daytime. The airport states that from 1 November 2026 Alibus runs only between 06:00 and 09:00 and between 15:00 and 18:00, so outside those hours it is not available. Check the current timetable with the operator before planning around it.',
    },
    {
        q: 'Can you collect me for a very early or very late flight?',
        a: 'Journeys outside normal hours can be requested and are subject to availability, so ask as far ahead as you can. Note too that the airport itself states it is closed from 10.30pm to 3.30am except for exceptional flight delays, so there are no scheduled arrivals to meet in that window.',
    },
    {
        q: 'Can I arrange a transfer from my hotel back to the airport?',
        a: 'Yes, departures are arranged the same way as arrivals. Send the pickup address, your flight time and the pickup time you would like.',
    },
    {
        q: 'What information do you need for a quotation?',
        a: 'Pickup location, destination, travel date and time, passenger count, luggage, your flight number where relevant, and any child seat, accessibility or extra-stop requirements.',
    },
    {
        q: 'Can you take a group with a lot of luggage?',
        a: 'Tell us the number of passengers and cases when you request the quote and the vehicle is matched to them. Mention anything oversized, because it changes what will fit.',
    },
];

const relatedLinks = [
    { href: '/city/naples', label: 'Naples transfers', note: 'Journeys within the city' },
    { href: '/city/amalfi-coast', label: 'Amalfi Coast transfers', note: 'The whole coast' },
    { href: '/city/amalfi', label: 'Amalfi', note: 'The town itself' },
    { href: '/city/positano', label: 'Positano', note: 'West along the SS163' },
    { href: '/city/ravello', label: 'Ravello', note: 'In the hills above Amalfi' },
    { href: '/city/sorrento', label: 'Sorrento', note: 'Across the peninsula' },
    { href: '/attraction-transfer/capri-island-taxi-transfer', label: 'Capri transfers', note: 'Road leg to the ferry port' },
    { href: '/route/naples-to-amalfi-coast-taxi', label: 'Naples to the Amalfi Coast', note: 'From the city rather than the airport' },
    { href: '/services/airport-transfers', label: 'Airport transfers in Italy', note: 'How airport bookings work' },
];

export default function NaplesAirportPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Naples Airport Transfers and Taxi Service"
                description="Private transfer and taxi service to and from Naples International Airport (Capodichino, NAP), for journeys to Naples, Pompeii, Sorrento, Positano, Amalfi, Ravello and other destinations in Campania."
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
                            { name: 'Naples', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Naples Capodichino · NAP
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Private Transfers and Taxi Service from Naples Airport
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            Naples Airport is the arrival point for Campania. Request a private
                            transfer to the city, Pompeii, Sorrento or the Amalfi Coast, with a meet
                            and greet at arrivals.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Journeys are subject to availability and each is quoted on its own
                            details rather than from a price list. Send what you need and you will
                            have a price before anything is booked.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#naples-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Naples Airport Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Request Your Naples Airport Taxi Quote
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. Understanding the airport ─────────────────────────────── */}
            <section className="bg-white py-16 md:py-20 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                        {[
                            { k: 'Code on your ticket', v: 'NAP' },
                            { k: 'Also called', v: 'Naples Capodichino' },
                            { k: 'Where', v: 'Capodichino, on the city’s northern edge' },
                            { k: 'Operator', v: 'GESAC' },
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
                                An airport inside the city, serving a region mostly outside it
                            </h2>
                            <div className="space-y-5 text-gray-600 leading-relaxed">
                                <p>
                                    Capodichino is unusually close to the city it serves — close
                                    enough that the run into central Naples is a short one. That is
                                    the easy half of the picture.
                                </p>
                                <p>
                                    The other half is that most people landing here are not staying
                                    in Naples. They are going to Pompeii, to Sorrento, or over the
                                    peninsula to Positano, Amalfi and Ravello. Those are real road
                                    journeys on roads that get slow, and they are the reason an
                                    airport transfer from NAP is worth arranging rather than
                                    improvising.
                                </p>
                                <p>
                                    One distinction worth making before you book: the airport, Napoli
                                    Centrale railway station and the passenger port at Molo Beverello
                                    are three different places in three different parts of the city.
                                    A transfer to one is not a transfer to another, so say which you
                                    mean.
                                </p>
                            </div>
                        </div>

                        <div className="bg-navy rounded-2xl p-7 text-white">
                            <div className="flex items-center gap-3 mb-4">
                                <Moon className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="font-bold">The airport has a curfew</h3>
                            </div>
                            <p className="text-white/70 text-sm leading-relaxed mb-4">
                                The operator states that Naples International Airport is closed from
                                10.30pm to 3.30am, except for exceptional flight delays.
                            </p>
                            <p className="text-white/50 text-xs leading-relaxed">
                                Worth knowing if you are planning around a late arrival: in that
                                window there are no scheduled flights to meet. Journeys either side
                                of it can be requested and are subject to availability.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── C. Destinations ──────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Destinations</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Where Naples Airport transfers go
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
                                            {it.href ? (
                                                <Link href={it.href} className="text-navy font-semibold text-[0.95rem] hover:text-gold transition inline-flex items-center gap-1">
                                                    {it.name}
                                                    <ChevronRight className="w-3.5 h-3.5" />
                                                    <span className="sr-only">{it.label}</span>
                                                </Link>
                                            ) : (
                                                <p className="text-navy font-semibold text-[0.95rem]">{it.name}</p>
                                            )}
                                            {it.note && <p className="text-gray-500 text-sm leading-relaxed mt-1">{it.note}</p>}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <p className="text-gray-500 text-sm mt-12 leading-relaxed max-w-3xl">
                        Road journey times are not listed here. They vary enormously with the season
                        and the hour on the coastal roads, and we would rather confirm a realistic
                        one with your quotation than publish a number you might plan a flight
                        around.
                    </p>
                </div>
            </section>

            {/* ── Capri — its own block, because it is not a road journey ───── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-5xl mx-auto px-5">
                    <div className="bg-navy rounded-2xl p-8 md:p-10 text-white">
                        <div className="flex items-center gap-3 mb-5">
                            <Ship className="w-6 h-6 text-gold" aria-hidden="true" />
                            <h2 className="font-montserrat text-2xl md:text-3xl font-semibold">
                                Capri is an island, so this one works differently
                            </h2>
                        </div>
                        <p className="text-white/75 leading-relaxed mb-5">
                            No road reaches Capri. Getting there from the airport is two separate
                            legs, and only the first is something we provide.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-5 mb-6">
                            <div className="bg-white/[0.05] border border-white/10 rounded-xl p-6">
                                <p className="text-gold text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">Leg one — we can arrange this</p>
                                <p className="text-white/70 text-sm leading-relaxed">
                                    A private transfer from the airport to the passenger port in
                                    Naples, timed around your sailing.
                                </p>
                            </div>
                            <div className="bg-white/[0.05] border border-white/10 rounded-xl p-6">
                                <p className="text-white/40 text-[0.7rem] font-bold uppercase tracking-[0.2em] mb-2">Leg two — you book this</p>
                                <p className="text-white/70 text-sm leading-relaxed">
                                    The ferry or hydrofoil crossing to Capri, bought from the
                                    operator. We do not sell sea crossings and do not publish their
                                    schedules or fares.
                                </p>
                            </div>
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed">
                            Tell us your intended sailing when you request the road leg and we will
                            plan the pickup around it.{' '}
                            <Link href="/route/naples-airport-to-capri-taxi" className="text-gold font-semibold hover:underline">
                                Our Naples Airport to Capri page
                            </Link>{' '}
                            sets out both legs in more detail.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── E. Transport comparison ──────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Getting out of the airport</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four ways out, and when each one works
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            A private transfer is not automatically the best choice and it is not the
                            cheapest. The shuttle, taxi and shared-taxi details below come from the
                            airport operator&apos;s own website; no fares are reprinted, because
                            those change and a stale figure here would be worse than none.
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

                    <p className="text-gray-500 text-sm leading-relaxed max-w-3xl">
                        Official taxi flat rates and shuttle fares are set by others and change
                        without much warning, so check the current figure with the airport or the
                        operator. Our own transfers are not covered by any of those tariffs: each is
                        quoted individually.
                    </p>
                </div>
            </section>

            {/* ── F/G. Arrivals and departures ─────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Two different journeys</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight">
                            Arriving at NAP and leaving from it need different details
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        {[
                            { icon: PlaneLanding, title: 'Arriving at NAP', intro: 'You are landing and need collecting.', list: arrivalInfo },
                            { icon: PlaneTakeoff, title: 'Departing from NAP', intro: 'You are being collected and taken to the airport.', list: departureInfo },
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
                            <h3 className="text-navy font-bold text-sm mb-2">Departures to the coast</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Leaving the Amalfi Coast for a flight is the leg people most often
                                underestimate. Tell us the pickup time you want rather than expecting
                                one to be chosen for you, and send it early in high season.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── H. Quote factors ─────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Your quotation</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no published price list. The same airport pickup can be a ten
                            minute run into Naples or a long haul over the peninsula to Ravello, and
                            those are not the same job. Each quotation is prepared individually.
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
                </div>
            </section>

            {/* ── I/K. Booking ─────────────────────────────────────────────── */}
            <section id="naples-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Naples Airport Transfer
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey and we reply with a price for it. Asking costs nothing
                            and commits you to nothing.
                        </p>
                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location — the airport, or your address.',
                                'Enter the destination.',
                                'Add the travel date and time.',
                                'Tell us how many passengers and how much luggage.',
                                'Add your flight number where relevant.',
                                'Mention any extra stop, such as Pompeii on the way south.',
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
                        <BookingForm sourceName="Naples Airport Page" />
                    </div>
                </div>
            </section>

            {/* ── J. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Naples Airport Transfers — Frequently Asked Questions"
                badge="Naples Airport questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The city, the coast, and the destinations most often paired with a Naples
                        arrival.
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
