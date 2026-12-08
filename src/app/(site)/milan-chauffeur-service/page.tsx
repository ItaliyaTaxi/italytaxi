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
    Briefcase, Shirt, Plane, Mountain, Clock, Users, Luggage, MapPin,
    CalendarClock, Car, FileText, Wallet, CreditCard, ChevronRight,
    MessageCircle, AlertTriangle, Building2, Hourglass,
} from 'lucide-react';

/**
 * /milan-chauffeur-service — rebuilt as a bespoke page.
 *
 * ## Why this page, and why now
 *
 * GSC (docs/, web search, 3 months to ~2026-11-30) makes it the single
 * biggest commercial opportunity on the site:
 *
 *   /milan-chauffeur-service   11 clicks   4,770 impressions   pos 35.23
 *
 * It is INDEXED and crawled — it simply ranks on page four. Behind it sits
 * the strongest untapped query family in the whole export: 27 Milan
 * chauffeur / car-service queries, 2,732 impressions, ONE click, every one
 * at position 36-70.
 *
 *   car service in milan italy   299 impr   pos 46.51   0 clicks
 *   chauffeur service milan      254        pos 46.89   0
 *   car service milan italy      222        pos 58.53   0
 *   private driver milan         221        pos 34.71   1
 *   private chauffeur milan      210        pos 40.85   0
 *   milan chauffeur service      177        pos 37.19   0
 *   car service milan            165        pos 66.36   0
 *   chauffeur service in milan   151        pos 36.19   0
 *
 * The second finding reshaped the page. Milan's conversational queries are
 * CORPORATE, and several already rank on page one while earning nothing:
 *
 *   "can i pre-book multiple taxis for a corporate event at fiera milano?"
 *                                373 impr   pos 4.23    0 clicks
 *   salone del mobile transfer   355        pos 9.23    0
 *   milan fashion week transfer  528        pos 9.33    0
 *   lake como wedding transfer   408        pos 22.51   0
 *   wedding transportation lake como  214   pos 35.01   0
 *
 * Plus unquantified long-tail about corporate onboarding, VAT-compliant
 * invoicing and executive safety. So this page is organised by OCCASION —
 * the job the car is doing — rather than by geography, which is what every
 * other rebuilt page on this site uses. That is deliberate: it matches the
 * demand, and it keeps the layout from reading as another template.
 *
 * Malpensa / Linate / Bergamo queries are large and also failing, but those
 * belong to the airport hubs. This page links to them and does NOT compete.
 *
 * The export caps at 1,000 rows, so absence never proves zero. Nothing above
 * was estimated.
 *
 * ## Shared component dropped
 *
 * The old page rendered through ServicePageContent, whose trust-badge row and
 * closing CTA used to emit "24/7 Availability" and "Fixed Pricing" on all 21
 * pages that use it. Building this page bespoke removed those claims HERE
 * first. UPDATE 2026-12-07: the shared component was corrected sitewide with
 * the owner's approval, along with the props passed by all 20 pages that
 * render it, so the claims no longer appear anywhere.
 *
 * ## Claims dropped
 *
 *   "From EUR 45/65/75/90/110/120"    six price tiers; there is no price
 *                                     list, every journey is quoted
 *   "fixed-price" (x7)                contradicts the quotation model
 *   "24/7" (x6)                       NOT confirmed by the owner
 *   "Mercedes" (x10)                  unverified fleet composition
 *   "English-speaking" (x4)           was unconfirmed when this page was
 *                                     written; owner has since confirmed it
 *                                     TRUE, so it may be used again
 *   Area C "our vehicles are
 *     pre-registered ... so there are
 *     no surcharges to you"           see the sourcing note below
 *   Area C "Monday to Friday
 *     07:30-19:30" and "EUR 5"        could not be verified
 *
 * Owner-confirmed and therefore stated: NCC licensing, individual quotes,
 * accepted quotes fixed and all-inclusive under the Terms, availability
 * subject to availability. Luggage assistance is NOT provided and does not
 * appear.
 *
 * ## Area C and Area B — what could not be verified, and the honest swap
 *
 * comune.milano.it returned HTTP 403 to every request and amat-mi.it refused
 * the connection, so NOTHING about either scheme could be read from an
 * official source. This page therefore publishes no hours, no charge, no
 * emission classes and no NCC exemption for either zone, and says so.
 *
 * What replaces the old claim is better and is actually supported: our own
 * Terms, section 3, state that a quoted fare includes "all applicable
 * motorway tolls, road charges, fuel costs, parking, and waiting time within
 * the complimentary grace period" and that "No additional charges will be
 * applied at the end of the journey without prior agreement". A city access
 * charge is a road charge. So the commercially useful point — you will not
 * be billed for it afterwards — is true and sourced, without asserting
 * anything about how the zones work.
 *
 * ## Sources
 *
 * OWN DOCUMENT — /terms-and-conditions sections 3, 4 and 5: the waiting
 * allowances (15 minutes for a hotel or address pickup, 60 for an
 * international arrival, 30 domestic, 60 at a train station), the no-show
 * rule, what an accepted quote covers, per-journey invoicing, the payment
 * methods, and the cancellation schedule.
 *
 * DELIBERATELY NOT PUBLISHED: any fare; any journey time; any Area C or
 * Area B detail; corporate accounts, consolidated monthly invoicing or
 * employee-onboarding programmes, which appear in the query data but are NOT
 * confirmed as services — the page answers what it can (several vehicles for
 * one event, per-journey invoices) and claims nothing more.
 */

const CANONICAL = '/milan-chauffeur-service';

/**
 * Hero image.
 *
 * No Milan city photograph existed in the project — only "milan airport.jpg"
 * and Lake Como files. This one is from Pexels, whose licence states the
 * photos are "free to use", that "Attribution is not required" and that "You
 * can modify". Resized and re-encoded locally.
 *
 * It is verifiably Milan: Piazza del Duomo from above, with the cathedral's
 * marble spires and the gilded Madonnina on the right, the arch of the
 * Galleria Vittorio Emanuele II on the left, and the Alps on the horizon.
 * No recognisable faces at the front of frame.
 */
const HERO_IMAGE = '/images/milan-duomo-piazza.jpg';
const HERO_ALT =
    'Piazza del Duomo in Milan seen from above, with the marble spires of the cathedral and the gilded Madonnina on one side, the arch of the Galleria Vittorio Emanuele II opposite, and the Alps on the horizon';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20chauffeur%20service%20in%20Milan.';

export const metadata: Metadata = {
    // 69 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template. Primary keyword first; the CTA
    // carries "private driver", which is its own query shape (221
    // impressions, position 34.71). "Hire a Private Driver" is distinct from
    // every airport and city page CTA used so far.
    title: { absolute: 'Milan Chauffeur Service — Hire a Private Driver | Italy Taxi Service' },
    description:
        'Private chauffeur and car service in Milan with English-speaking NCC drivers: Fiera Milano, Fashion Week, corporate travel, airports, Lake Como. Quoted per journey.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Milan Chauffeur Service — Hire a Private Driver | Italy Taxi Service',
        description:
            'Private chauffeur and car service in Milan with English-speaking, NCC-licensed drivers: exhibitions at Fiera Milano, Fashion Week, corporate travel, airports and Lake Como.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE: organised by the JOB the car is doing. Milan's demand is
      occasions, not districts — which is also what keeps this page from
      looking like the geography explorers used elsewhere on the site. ──── */

const occasions = [
    {
        key: 'fiera',
        no: '01',
        icon: Briefcase,
        title: 'Exhibitions and corporate days',
        strap: 'Fiera Milano Rho · Allianz MiCo · Salone del Mobile',
        who: 'Exhibitors, delegations and companies moving several people to the same place at the same time.',
        hard: 'The fairgrounds sit outside the centre, the whole city books out in fair weeks, and arrival times are set by the stand build or the session — not by you.',
        need: 'The venue and hall, the date, how many passengers in total, and whether you want them travelling together or in separate vehicles.',
        links: [{ label: 'Business travel', href: '/services/business-taxi' }],
    },
    {
        key: 'fashion',
        no: '02',
        icon: Shirt,
        title: 'Fashion Week and the design weeks',
        strap: 'Quadrilatero della Moda · Brera · Tortona',
        who: 'Buyers, press and brand teams running several appointments a day across scattered showrooms.',
        hard: 'Showrooms are spread between Brera, the Quadrilatero and Tortona, the schedule shifts hourly, and taxis evaporate exactly when every show lets out at once.',
        need: 'Your appointment list if you have one, or simply the window you need covering — this is the classic case for holding a car rather than booking single legs.',
        links: [
            { label: 'Fashion Week transfers', href: '/milan-fashion-week-transfers' },
            { label: 'Fashion Week travel guide', href: '/blog/milan-fashion-week-2026-travel-guide' },
        ],
    },
    {
        key: 'airports',
        no: '03',
        icon: Plane,
        title: 'Airport runs, three different airports',
        strap: 'Malpensa MXP · Linate LIN · Bergamo BGY',
        who: 'Anyone flying in or out of Milan, which in practice means one of three airports at very different distances.',
        hard: 'Linate is close to the city, Malpensa is well outside it to the north-west, and Bergamo is a different city altogether. Booking the wrong one is a costly mistake.',
        need: 'The airport code from your ticket, the flight number and the date. Each airport has its own page with the detail.',
        links: [
            { label: 'Malpensa (MXP)', href: '/airport/milan-malpensa' },
            { label: 'Linate (LIN)', href: '/airport/milan-linate' },
            { label: 'Bergamo (BGY)', href: '/airport/bergamo' },
        ],
    },
    {
        key: 'lakes',
        no: '04',
        icon: Mountain,
        title: 'The lakes, and weddings on them',
        strap: 'Lake Como · Stresa and Maggiore',
        who: 'Guests heading north for a day, a stay, or a wedding on the water.',
        hard: 'Lakeside roads are narrow and slow, villa addresses are often nowhere near a station, and a wedding runs to a timetable that does not move.',
        need: 'The property name and full address, the number of vehicles, and the time you need to be there rather than the time you want to leave.',
        links: [
            { label: 'Milan to Lake Como', href: '/route/milan-to-lake-como-taxi' },
            { label: 'Lake Como weddings', href: '/services/lake-como-wedding-transfers' },
            { label: 'Milan to Stresa', href: '/route/milan-to-stresa-taxi' },
        ],
    },
];

/* ── Terms-backed figures, published in full including the awkward half. ─ */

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
    { icon: MapPin, label: 'Pickup and destination', body: 'The exact addresses, which in central Milan decide where a vehicle may stop.' },
    { icon: CalendarClock, label: 'Date and time', body: 'Fair weeks and fashion weeks change what is available.' },
    { icon: Users, label: 'Passengers', body: 'How many of you, and whether you need more than one vehicle.' },
    { icon: Luggage, label: 'Luggage', body: 'Case count and anything bulky, including samples or exhibition material.' },
    { icon: Hourglass, label: 'Time held', body: 'A car kept for a block of the day is quoted differently from single legs.' },
    { icon: Car, label: 'Stops', body: 'Each additional address changes the journey and the quote.' },
];

/* ── FAQs. FAQSection renders these and builds the FAQPage schema from the
      same array, so visible text and structured data cannot drift. Several
      answer conversational queries that already rank on page one. ──────── */

const faqs = [
    {
        q: 'Can I pre-book several cars for a corporate event at Fiera Milano?',
        a: 'Yes. Tell us the total number of passengers, the venue and hall, the date and the time they need to be there, and whether you want people travelling together or separately. Each vehicle is quoted on its own details and confirmed before the day. Fair weeks are the busiest period in Milan’s calendar, so the earlier the request the better — availability is never assumed.',
        link: { text: 'business travel arrangements', href: '/services/business-taxi' },
    },
    {
        q: 'How does invoicing work for business travel?',
        a: 'Each journey is quoted and invoiced on its own, which is normally what expense systems require. We do not advertise consolidated monthly billing or a corporate account programme, because those are not services we currently publish — if you need a particular invoicing arrangement, ask when you request the quote and we will tell you plainly whether it can be done.',
    },
    {
        q: 'What is a chauffeur service, and how is it different from a taxi?',
        a: 'A taxi is hailed or taken from a rank and runs on the meter. A chauffeur service is arranged in advance for a named passenger: a specific vehicle, a specific pickup address and time, and a price agreed before you travel rather than counted up afterwards. In Italy this is the NCC category — noleggio con conducente, hire with driver — and all our drivers hold NCC licences.',
    },
    {
        q: 'Can I hire a private driver in Milan by the hour?',
        a: 'Hourly arrangements can be requested — a car and driver held for a block of time rather than a single point-to-point run. It is the sensible format for a day of showroom appointments or meetings. We publish no hourly rate, minimum period or included distance, because those are settled when the journey is quoted.',
        link: { text: 'hourly private transport', href: '/services/hourly-taxi' },
    },
    {
        q: 'What about Milan’s Area C and Area B restrictions?',
        a: 'Milan operates two schemes: Area C, a charge for the central zone, and Area B, a low-emission zone covering a much larger part of the city. We publish no hours, charges or exemption details for either, because the Comune di Milano’s website could not be read when this page was written and we will not reprint figures we cannot verify — check them with the Comune directly. What we can tell you is the part that affects your bill: our Terms state that a quoted fare includes applicable road charges, and that nothing is added at the end without your prior agreement.',
        link: { text: 'our full Terms', href: '/terms-and-conditions' },
    },
    {
        q: 'Which Milan airport should I book a transfer from?',
        a: 'Whichever one is on your ticket — and check, because they are far apart. Linate (LIN) is the closest to the city, Malpensa (MXP) lies well outside it to the north-west, and Bergamo Orio al Serio (BGY) is in a different city despite being marketed as Milan. Each has its own page with the terminal and arrivals detail.',
        link: { text: 'Malpensa transfers', href: '/airport/milan-malpensa' },
    },
    {
        q: 'Can you take me from Milan to Lake Como?',
        a: 'Yes, and it is one of the most requested journeys from the city. Lakeside roads are slow and many villas and hotels sit well away from a station, so send the property name and its full address rather than just the town.',
        link: { text: 'Milan to Lake Como', href: '/route/milan-to-lake-como-taxi' },
    },
    {
        q: 'Can you arrange wedding transport on Lake Como?',
        a: 'Wedding transport can be requested, including several vehicles for one party. Give the venue, the number of guests, the number of vehicles and the time everyone must be in place — a wedding runs to a fixed schedule, so the booking is built backwards from that. Availability on peak summer dates is limited and confirmed rather than assumed.',
        link: { text: 'Lake Como wedding transfers', href: '/services/lake-como-wedding-transfers' },
    },
    {
        q: 'What waiting time is included if you collect me from a Milan hotel?',
        a: 'Fifteen minutes from the scheduled pickup time under our Terms — much shorter than the airport allowance, because there is no flight to track. Airport arrivals get 60 minutes from actual landing on international flights and 30 on domestic ones. If you have not appeared or made contact within the allowance, the driver may leave and the booking is treated as a no-show, so be ready and save the driver’s number.',
    },
    {
        q: 'How is the price calculated?',
        a: 'There is no price list — a run to Linate and a day held across the showrooms are not the same job. Each journey is quoted from its own details. Once you accept that quotation it is binding and all-inclusive under our Terms: tolls, road charges, fuel, parking and waiting within the complimentary period are inside it, and nothing is added at the end without your prior agreement. Changing the booking details can revise the price, which is agreed with you first.',
    },
    {
        q: 'How do I pay, and can I cancel?',
        a: 'Cash to the driver on the day is the standard default; card by secure online payment link and bank transfer for pre-approved advance bookings are also accepted. Cancelling more than 24 hours before pickup is free with a full refund; inside that window the schedule in our Terms applies.',
        link: { text: 'cancellation schedule', href: '/terms-and-conditions' },
    },
];

const relatedLinks = [
    { href: '/city/milan', label: 'Milan transfers', note: 'The city page' },
    { href: '/airport/milan-malpensa', label: 'Malpensa Airport (MXP)', note: 'The long-haul gateway' },
    { href: '/airport/milan-linate', label: 'Linate Airport (LIN)', note: 'Closest to the city' },
    { href: '/airport/bergamo', label: 'Bergamo Airport (BGY)', note: 'Low-cost carriers' },
    { href: '/services/business-taxi', label: 'Business travel', note: 'Corporate journeys' },
    { href: '/services/hourly-taxi', label: 'Hourly private transport', note: 'A car held by time' },
    { href: '/milan-fashion-week-transfers', label: 'Fashion Week transfers', note: 'The showroom circuit' },
    { href: '/services/lake-como-wedding-transfers', label: 'Lake Como weddings', note: 'Guests and parties' },
    { href: '/route/milan-to-lake-como-taxi', label: 'Milan to Lake Como', note: 'North to the lake' },
    { href: '/route/milan-to-stresa-taxi', label: 'Milan to Stresa', note: 'Lake Maggiore' },
    { href: '/route/milan-to-turin-taxi', label: 'Milan to Turin', note: 'West along the A4' },
    { href: '/route/milan-to-venice-taxi', label: 'Milan to Venice', note: 'Across the north' },
    { href: '/attraction-transfer/lake-como-taxi-transfer', label: 'Lake Como transfers', note: 'The lake itself' },
    { href: '/blog/how-to-get-from-malpensa-to-milan-centre', label: 'Malpensa to the centre', note: 'All the options compared' },
    { href: '/blog/milan-layover-guide', label: 'Milan on a layover', note: 'If time is short' },
];

export default function MilanChauffeurServicePage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Milan Chauffeur and Private Car Service"
                description="Private chauffeur and car service in Milan (Milano) with NCC-licensed drivers — noleggio con conducente. Covers exhibitions at Fiera Milano Rho, Milan Fashion Week and Salone del Mobile, corporate and executive travel, transfers to and from Malpensa (MXP), Linate (LIN) and Bergamo Orio al Serio (BGY), and journeys to Lake Como and Lake Maggiore. Hourly arrangements available on request. Each journey is quoted individually and the fare is binding and all-inclusive once accepted."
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
                            { name: 'Milan Chauffeur Service', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Milano · NCC
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Milan Chauffeur and Private Car Service
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            A car and an English-speaking, NCC-licensed driver arranged in advance — for exhibition
                            days at Fiera Milano, the showroom circuit in fashion week, airport
                            runs to Malpensa, Linate or Bergamo, and journeys up to the lakes.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Milan runs on appointments. So this page is organised by the job the
                            car is doing rather than by where you are going — find the one that
                            matches your day.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#milan-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Milan Chauffeur
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Discuss a Multi-Vehicle Booking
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
                        What is a chauffeur service in Milan, and how is it different from a taxi?
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        A taxi is hailed or taken from a rank and runs on the meter. A chauffeur
                        service is arranged in advance for a named passenger: a specific vehicle,
                        a specific address and time, and a price agreed before you travel instead
                        of counted up afterwards. In Italy that is the NCC category — <em>noleggio
                        con conducente</em>, hire with driver — and every driver working through
                        Italy Taxi Service holds an NCC licence.
                    </p>
                </div>
            </section>

            {/* ── C. SIGNATURE: four jobs, as briefs rather than cards ─────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-16">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">What is the car for?</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four jobs this city asks a driver to do
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Each one wants something different from you at the booking stage. Find
                            yours, and send what it asks for — that is the whole difference between
                            a quote that fits and one that has to be redone.
                        </p>
                    </div>

                    <div className="space-y-px bg-gray-200">
                        {occasions.map((o) => (
                            <div key={o.key} className="bg-white py-10 first:pt-0 last:pb-0">
                                <div className="grid lg:grid-cols-[auto_1fr] gap-6 lg:gap-12">
                                    {/* Left rail: number + icon + title */}
                                    <div className="lg:w-72 shrink-0">
                                        <div className="flex items-start gap-4">
                                            <span className="text-gray-200 font-montserrat text-5xl font-bold leading-none select-none">
                                                {o.no}
                                            </span>
                                            <div>
                                                <o.icon className="w-6 h-6 text-gold mb-3" aria-hidden="true" />
                                                <h3 className="text-navy font-bold text-xl leading-tight mb-2">{o.title}</h3>
                                                <p className="text-gray-400 text-xs leading-relaxed">{o.strap}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right: the brief */}
                                    <div className="border-l-2 border-gold/40 pl-6 lg:pl-10">
                                        <dl className="grid sm:grid-cols-3 gap-6 mb-5">
                                            <div>
                                                <dt className="text-gold text-[0.65rem] font-bold uppercase tracking-[0.22em] mb-2">Who it suits</dt>
                                                <dd className="text-gray-600 text-sm leading-relaxed">{o.who}</dd>
                                            </div>
                                            <div>
                                                <dt className="text-gold text-[0.65rem] font-bold uppercase tracking-[0.22em] mb-2">What makes it awkward</dt>
                                                <dd className="text-gray-600 text-sm leading-relaxed">{o.hard}</dd>
                                            </div>
                                            <div>
                                                <dt className="text-gold text-[0.65rem] font-bold uppercase tracking-[0.22em] mb-2">What we need</dt>
                                                <dd className="text-gray-600 text-sm leading-relaxed">{o.need}</dd>
                                            </div>
                                        </dl>

                                        <div className="flex flex-wrap gap-2">
                                            {o.links.map((l) => (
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
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── D. Several vehicles, one event ───────────────────────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Groups and events</p>
                            <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Moving a group, not a passenger
                            </h2>
                            <div className="space-y-5 text-white/70 leading-relaxed">
                                <p>
                                    Exhibition days, conference delegations and weddings all share
                                    the same shape: a number of people who must be in one place by
                                    one time, often arriving from several different directions.
                                    That is a scheduling job before it is a driving job.
                                </p>
                                <p>
                                    Several vehicles can be requested for a single event. Send the
                                    total headcount, the venue, the time everyone needs to be in
                                    place, and where people are starting from. Each vehicle is
                                    quoted on its own details and confirmed before the day.
                                </p>
                                <p className="text-white/45 text-sm">
                                    One honest limitation: we do not advertise corporate accounts,
                                    consolidated monthly billing or employee onboarding
                                    programmes, because they are not services we publish. Each
                                    journey is quoted and invoiced individually, which is normally
                                    what expense systems need. If you require a specific invoicing
                                    arrangement, ask and you will get a straight answer.
                                </p>
                            </div>
                        </div>

                        <div className="bg-white/[0.05] border border-gold/30 rounded-2xl p-7 md:p-8">
                            <div className="flex items-center gap-3 mb-5">
                                <FileText className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-white font-bold">Send this and the quote comes back right first time</h3>
                            </div>
                            <ul className="space-y-3">
                                {[
                                    'Total number of passengers, and how you want them split',
                                    'The venue, and the hall or entrance if there is one',
                                    'The date, and the time everyone must be in place',
                                    'Where each group is starting from',
                                    'Luggage, samples or exhibition material',
                                    'Any return journey, and whether it is the same split',
                                ].map((x) => (
                                    <li key={x} className="flex gap-3 text-white/75 text-sm leading-relaxed">
                                        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2" aria-hidden="true" />
                                        {x}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-white/40 text-xs leading-relaxed mt-6 pt-5 border-t border-white/10">
                                Fair and fashion weeks are the tightest dates in Milan&apos;s
                                calendar. Availability is confirmed when the booking is, never
                                assumed in advance.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── E. Access, charges and what is in the fare ───────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-12">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Driving in Milan</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Area C, Area B, and what any of it costs you
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Milan runs two separate schemes — Area C, a charge for the central
                            zone, and Area B, a low-emission zone covering a much larger part of
                            the city. They catch out visitors driving themselves constantly.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white border border-gray-200 rounded-2xl p-7">
                            <div className="flex items-center gap-3 mb-3">
                                <AlertTriangle className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="text-navy font-bold">What we are not telling you</h3>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                No hours, no charge, no emission classes and no exemption claims
                                appear on this page for either zone. The Comune di Milano&apos;s
                                website refused every request while this was written, and we will
                                not reprint rules we cannot verify — particularly not rules that
                                carry fines.
                            </p>
                            <p className="text-gray-500 text-xs leading-relaxed">
                                The previous version of this page stated Area C hours, a charge
                                and an exemption. None of it could be checked, so none of it
                                survived. Check the current position with the Comune di Milano.
                            </p>
                        </div>

                        <div className="bg-navy rounded-2xl p-7 text-white">
                            <div className="flex items-center gap-3 mb-3">
                                <Wallet className="w-5 h-5 text-gold" aria-hidden="true" />
                                <h3 className="font-bold">What we can tell you</h3>
                            </div>
                            <p className="text-white/75 text-sm leading-relaxed mb-4">
                                The part that affects your bill. Our Terms state that a quoted
                                fare includes applicable motorway tolls, <strong className="text-white">road charges</strong>,
                                fuel and parking, and that no additional charge is applied at the
                                end of the journey without your prior agreement.
                            </p>
                            <p className="text-white/50 text-xs leading-relaxed">
                                So whatever a city access charge turns out to be on your route, it
                                is not something that appears on top of the figure you accepted.
                                That is the useful half of the question, and it is the half we can
                                actually stand behind.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── F. Quotation and Terms ───────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="max-w-2xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Your quotation</p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            What the price is worked out from
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no price list. A run out to Linate and a car held all day
                            across the showrooms are not the same job, and quoting them from a
                            table would serve neither.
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

                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
                        <div className="bg-navy rounded-2xl p-7 md:p-8 text-white">
                            <div className="flex items-center gap-3 mb-2">
                                <Clock className="w-6 h-6 text-gold" aria-hidden="true" />
                                <h3 className="font-bold text-xl">Complimentary waiting time</h3>
                            </div>
                            <p className="text-white/50 text-sm mb-6">
                                From our published Terms. Four allowances, not one — and for a city
                                pickup it is the first row.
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
                            <div className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
                                <div className="flex items-center gap-3 mb-4">
                                    <Building2 className="w-5 h-5 text-gold" aria-hidden="true" />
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

                            <div className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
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

            {/* ── G. Booking ───────────────────────────────────────────────── */}
            <section id="milan-quote" className="bg-navy py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-start">
                    <div>
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">Request a quote</p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                            Get a Quote for Your Milan Chauffeur
                        </h2>
                        <p className="text-white/70 leading-relaxed mb-8">
                            Send the journey — or the day — and we reply with a price for it.
                            Asking costs nothing and commits you to nothing.
                        </p>
                        <ol className="space-y-4 mb-10">
                            {[
                                'Enter the pickup location, with the full address.',
                                'Enter the destination, or say you want the car held by time.',
                                'Add the date and the time you need to be there.',
                                'Tell us how many passengers, and how many vehicles.',
                                'Add luggage, samples or exhibition material.',
                                'Add your flight number if you are arriving by air.',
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
                        <BookingForm sourceName="Milan Chauffeur Page" />
                    </div>
                </div>
            </section>

            {/* ── H. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Milan Chauffeur Service — Frequently Asked Questions"
                badge="Milan chauffeur questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The three airports, the city page, the event services and the journeys
                        most often booked out of Milan.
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
