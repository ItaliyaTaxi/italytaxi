import Navbar from '@/components/Navbar';
import PageHero from '@/components/PageHero';
import HowItWorks from '@/components/HowItWorks';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import ServiceSchema from '@/components/ServiceSchema';
import BookingForm from '@/components/BookingForm';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ChevronRight, Car, Users, Luggage, Baby, Dog, Accessibility, Receipt,
  PhoneCall, ShieldCheck, PlaneLanding, MapPin, Ship,
} from 'lucide-react';

/**
 * ## Why this page no longer renders <ServicePageContent>
 *
 * Owner instruction, 2026-12-01: publish the cash rates as "from €85" and
 * explicitly DO NOT describe them as fixed.
 *
 * At the time, the shared component made that impossible. It hardcoded — not
 * as props, so a page could not switch them off — "24/7 Availability" and
 * "Fixed Pricing" in its feature grid and "Fixed prices, professional
 * drivers, and 24/7 customer support." in its closing CTA. Passing the
 * `pricing` prop would therefore have printed "Fixed Pricing" directly beside
 * "from €85".
 *
 * UPDATE 2026-12-07: with the owner's approval the component was corrected
 * sitewide — the badges now read "Flight Tracking" and "Price Agreed
 * Upfront", and the false claims were also removed from the props passed by
 * all 20 pages that render it. ("English-Speaking" stays: the owner has
 * confirmed that one TRUE.)
 *
 * This page keeps its bespoke layout regardless, since it publishes the
 * "from €85" cash rates and needs full control of the pricing copy. Its prose
 * is reproduced below as ordinary sections, unchanged in substance.
 *
 * Nothing else moves: the URL, the canonical, the <title> (this page averages
 * position 20.6 and outperforms both dedicated airport pages, so its ranking
 * signals are left alone), the hotel-district index, HowItWorks, the booking
 * form and its CRM `sourceName` are all as they were.
 */
import { romeAirports, romeHotels, transferSlug } from '@/lib/airport-hotel-data';
import { extraRoutesRome } from '@/lib/extra-routes-rome';

// A curated, geographically diverse subset of the full Rome hotel-transfer
// inventory (35 hotels x 2 airports x 2 directions = 140 pages in
// airport-hotel-data.ts) — not the full list, just enough contextual links
// for a user browsing this page to discover a handful of real hotel-specific
// transfer pages. See docs/ GSC "crawled, not indexed" audit: this cluster
// previously had zero inbound links from any page outside its own template.
// Rome's hotel-transfer pages grouped by the part of the city the hotel sits in,
// so the list reads as a neighbourhood index rather than one long block of links.
// Any hotel added to `romeHotels` but not listed here is picked up by the
// catch-all group below, so a new hotel page cannot end up unlinked.
const ROME_HOTEL_DISTRICTS: { title: string; note: string; slugParts: string[] }[] = [
  {
    title: 'Via Veneto & the Spanish Steps',
    note: 'The hotel district on the Pincian slope, walkable to the Spanish Steps and the Villa Borghese gardens.',
    slugParts: [
      'hotel-eden', 'hotel-hassler-roma', 'hotel-de-la-ville', 'w-rome', 'the-rome-edition',
      'sofitel-roma-villa-borghese', 'hotel-splendide-royal', 'portrait-roma', 'hotel-barberini',
    ],
  },
  {
    title: 'Piazza del Popolo & Via del Corso',
    note: 'The northern end of the centro storico, between the Tridente shopping streets and the Tiber.',
    slugParts: [
      'hotel-de-russie', 'hotel-locarno', 'palazzo-ripetta', 'bvlgari-hotel-rome', 'six-senses-rome',
    ],
  },
  {
    title: 'Pantheon, Trevi & the Historic Centre',
    note: 'The dense lanes of the old city, where drop-offs depend on which streets are open to traffic.',
    slugParts: [
      'hotel-nazionale', 'hotel-fontana', 'hotel-pantheon', 'hotel-indigo-rome-st-george', 'hotel-ponte-sisto',
      'hotel-campo-de-fiori',
    ],
  },
  {
    title: 'Termini, Repubblica & Via Nazionale',
    note: 'Around Rome\'s main station — the quickest side of the centre to reach from either airport.',
    slugParts: [
      'hotel-artemide', 'hotel-quirinale', 'the-st-regis-rome', 'anantara-palazzo-naiadi',
      'nh-collection-roma-palazzo-cinquecento', 'radisson-blu-es-hotel-rome',
    ],
  },
  {
    title: 'Colosseum, Monti & Celio',
    note: 'The archaeological quarter east of the Forum, with narrow approach streets near the monuments.',
    slugParts: [
      'nh-collection-roma-fori-imperiali', 'palazzo-manfredi', 'mercure-roma-centro-colosseo',
      'hotel-capo-d-africa',
    ],
  },
  {
    title: 'Trastevere, Prati & Beyond the Centre',
    note: 'Across the Tiber and out towards Monte Mario and EUR, where a car saves the most time.',
    slugParts: [
      'hotel-santa-maria', 'le-meridien-visconti-rome', 'rome-cavalieri-waldorf-astoria', 'hilton-rome-eur-la-lama',
    ],
  },
];

export const metadata: Metadata = {
  // `absolute` skips the layout's "%s | Italy Taxi Service" template; the
  // previous value rendered at 67 characters and was truncated in results.
  // Accuracy pass, 2026-11-30. The TITLE is deliberately unchanged: this page
  // averages position 17.7 and carries far more clicks than either dedicated
  // airport page, so its ranking signals are not worth disturbing. Only the
  // description changed — it previously led with "fixed-price", "24/7 service"
  // and "From €35", none of which is supportable. Do not reinstate them.
  title: { absolute: "Rome Airport Transfer | FCO & Ciampino Taxi" },
  // Description updated 2026-12-01 to lead with the starting rate. Competitor
  // results and the AI Overview for this term are built almost entirely out of
  // prices; this page previously carried none at all.
  description: "Rome airport transfers from €85 — Fiumicino (FCO) and Ciampino (CIA) to any Rome address. NCC-licensed drivers, meet & greet, flight tracking, child seats.",
  alternates: { canonical: "/rome-airport-transfer" },
  openGraph: {
    title: "Rome Airport Transfer | Private Taxi FCO & CIA",
    description: "Private taxi transfers from Rome Fiumicino (FCO) and Ciampino (CIA) to any Rome address. NCC-licensed drivers, meet & greet, flight tracking. Request a quote.",
    url: "https://www.italytaxiservice.com/rome-airport-transfer",
    images: [{ url: '/images/rome airport.webp', width: 1200, height: 630, alt: 'Rome Airport Transfer — Private Taxi Service' }],
  },
};

const faqs = [
  {
    q: "How much does a private taxi from Rome Fiumicino airport cost?",
    a: "Between a Rome airport and Rome, cash rates start from €85 for a car carrying up to 3 passengers and 3 bags, from €110 for a van carrying up to 7 passengers and up to 10 bags, and from €120 for a van carrying 8 passengers and up to 10 bags. Those are starting rates rather than a tariff — the exact figure depends on your address and your party, and it is confirmed in writing before you book. The quoted figure covers motorway tolls, road charges, fuel and parking, and nothing is added at the end without your prior agreement. Where a night, holiday or extra-waiting charge applies it is shown in the quote beforehand, never afterwards."
  },
  {
    q: "Which terminal will I arrive at, and is there a Terminal 2?",
    a: "The airport operator states that Fiumicino \"operates mainly through two passenger terminals\". Terminal 1 is generally used for domestic and Schengen flights, and Terminal 3 for extra-Schengen and intercontinental routes. No Terminal 2 is listed among them. The operator also warns that terminal assignments can change for operational reasons, so go by your boarding pass and your airline, and send us the terminal with your booking if you have it."
  },
  {
    q: "Can your drivers enter the Rome ZTL (restricted traffic zone)?",
    a: "Often, yes, but it depends on the exact address. All our drivers hold NCC licences, the Italian private-hire category. We check ZTL access for your hotel or apartment when we confirm your booking. Where a car can't enter, the driver stops at the nearest point a car can legally reach. Fully pedestrian streets can't be reached by any vehicle, so the exact address matters more in Rome than almost anywhere else."
  },
  {
    q: "Do you serve Rome Ciampino Airport (CIA) as well?",
    a: "Yes. Rome Ciampino (CIA) is the city's second airport, south-east of the centre, used mainly by low-cost carriers including Ryanair and Wizz Air. The same meet-and-greet service and the same quotation model apply, and it is a different airport from Fiumicino with a different drive into the city — so tell us which one you are landing at when you ask."
  },
  {
    q: "What if my flight to Rome is delayed or cancelled?",
    a: "We track your flight, so the pickup works from the actual landing time rather than the scheduled one. Our Terms include complimentary waiting of 60 minutes from landing on international flights and 30 minutes on domestic ones. Be aware of the other half of that rule: if you have not appeared or made contact within the complimentary period, the driver may leave and the booking is treated as a no-show. Save the driver's number and message them if you are held up. Cancelling more than 24 hours before pickup is free with a full refund; inside that window the schedule in our Terms applies."
  },
  {
    q: "Can I book a transfer from Rome to other cities like Florence or Naples?",
    a: "Yes. In addition to airport transfers, we offer private city-to-city transfers from Rome. Popular routes include Rome to Florence (approx. 3 hours), Rome to Naples (approx. 2.5 hours), Rome to Pompeii (approx. 3 hours), and Rome to the Amalfi Coast. These can be booked as one-way or return journeys."
  },
  {
    q: "How does a pre-booked transfer compare with an official Rome taxi?",
    a: "Licensed Rome taxis run to a fixed fare for some destinations — the city centre inside the Aurelian Walls among them — and on the meter elsewhere, which catches people out, because districts like EUR, Parioli and Ostia fall outside that line. Those fares are set by the municipality and published by the airport, so check them there. Our transfers work differently: rates start from €85 for a car and from €110 for a van, you are quoted for your actual journey before you confirm, the figure you accept is the figure you pay, your flight is tracked and your driver meets you at arrivals rather than you joining a rank. For a group of six or seven with luggage, one van is usually the point at which the comparison stops being close."
  },
  {
    q: "Where do I meet my driver at Fiumicino?",
    a: "Transfers include a meet and greet at arrivals. The exact meeting arrangement, and a number to contact once you land, are confirmed with you before the day — the arrangement depends on your terminal and your arrival time, so it is agreed with you rather than described in general terms here."
  },
  {
    q: "Can I pay by card?",
    a: "Yes. You can pay by card through a secure online payment link, or in cash to the driver on the day of your transfer. The rates shown on this page are the cash rates; if you would rather pay by card, the amount is confirmed to you with your quote before you book."
  },
  {
    q: "What do I do if I land and cannot see my driver?",
    a: "Contact the driver directly. You are given his own number the day before you travel, so you can call or message him and ask exactly where he is instead of waiting and hoping. Save it to your phone before you fly. This matters for a second reason: our Terms include 60 minutes of complimentary waiting from landing on international arrivals and 30 minutes on domestic ones, and if you have not appeared or made contact within that period the booking can be treated as a no-show — so a short message protects your booking as well as your nerves."
  },
  {
    q: "Do you provide child seats?",
    a: "Yes, child seats are provided. Tell us how many you need and the children's ages when you request your quote, so the right seats are fitted before the vehicle leaves for the airport."
  },
  {
    q: "Can I bring my pet?",
    a: "Yes, pets are allowed. Let us know what you are travelling with and whether it will be in a carrier when you ask for the quote, so that the right vehicle is assigned to your booking."
  },
  {
    q: "Can you carry a wheelchair in Rome?",
    a: "A manual wheelchair can be carried in our van in Rome. An electric wheelchair cannot — we do not have a suitable vehicle for one in Rome, and we would rather tell you now than leave you to find out on arrival. This answer applies to Rome; if you need wheelchair transport in another part of Italy, ask us separately."
  },
  {
    q: "Can I get an invoice or a receipt?",
    a: "Yes, both are provided on request. Tell us when you book if the invoice needs to be made out to a company, and it is issued for the individual transfer, which is normally what expense systems require."
  },
  {
    q: "There are more than eight of us — can you still take us?",
    a: "Yes. Eight passengers is the maximum in a single vehicle, so for a larger party we arrange additional vehicles. Send the total number of passengers and the luggage count and the whole group is quoted together rather than being split across separate bookings."
  },
  {
    q: "How much is a transfer to Civitavecchia cruise port?",
    a: "Between Rome, or a Rome airport, and Civitavecchia port, cash rates start from €190 for a car carrying up to 3 passengers and 3 bags, from €210 for a van carrying up to 7 passengers and up to 10 bags, and from €230 for a van carrying 8 passengers and up to 10 bags. It works in either direction — port to city or city to port — and as with every journey the exact figure is confirmed in writing before you book."
  },
  {
    q: "How much is a transfer between two addresses inside Rome?",
    a: "That one is quoted rather than started from a published rate, because a journey across Rome varies a great deal depending on which districts you are travelling between and the ZTL rules in force at each end. Send both addresses and we will price it."
  }
];

/* ── FARES ──────────────────────────────────────────────────────────────────
   Owner-supplied cash rates, 2026-12-01. Two deliberate framings, both his:

   1. "from €85", never "€85" and never "fixed". These are starting rates for
      the stated vehicle and party size, not a tariff — the exact figure is
      confirmed in the written quote. The word "fixed" must not appear beside
      them.
   2. Cash is the published figure. Card payment is accepted and its amount is
      confirmed at the time of quotation; no card percentage is published here,
      so the page states no payment surcharge.

   Intra-Rome journeys (a Rome address to another Rome address) are NOT listed
   with a starting rate, on the owner's instruction, because they vary too much
   by district — those are quote-only and the page says so.

   Vehicle capacities are owner-confirmed and may be stated: car 3 passengers /
   3 bags; van 7 passengers / 10 bags; van 8 passengers / 10 bags. Larger
   parties and additional vehicles can be arranged on request. No vehicle brand
   or model is named, because none is confirmed. */

type Fare = { vehicle: string; capacity: string; luggage: string; from: string };

const AIRPORT_FARES: Fare[] = [
  { vehicle: 'Car', capacity: 'Up to 3 passengers', luggage: '3 bags', from: 'from €85' },
  { vehicle: 'Van', capacity: 'Up to 7 passengers', luggage: 'Up to 10 bags', from: 'from €110' },
  { vehicle: 'Van', capacity: '8 passengers', luggage: 'Up to 10 bags', from: 'from €120' },
];

const CIVITAVECCHIA_FARES: Fare[] = [
  { vehicle: 'Car', capacity: 'Up to 3 passengers', luggage: '3 bags', from: 'from €190' },
  { vehicle: 'Van', capacity: 'Up to 7 passengers', luggage: 'Up to 10 bags', from: 'from €210' },
  { vehicle: 'Van', capacity: '8 passengers', luggage: 'Up to 10 bags', from: 'from €230' },
];

/* ── PRACTICAL ANSWERS ──────────────────────────────────────────────────────
   Added after a traveller-perspective audit of the four Rome commercial pages
   found that none of them answered the questions an arriving passenger
   actually has. "I cannot see my driver" was absent from all four, which is
   the single most common moment of panic at an airport pickup.

   Every answer below is owner-confirmed (2026-12-01) or taken from the
   published Terms. Nothing here is inferred.

   NOTE the wheelchair answer is scoped to ROME ONLY, exactly as the owner
   stated it. It must not be generalised to other cities. */

const practical = [
  {
    icon: PhoneCall,
    title: 'You land and cannot see your driver',
    body:
      'You will have the driver\'s own number the day before you travel, so you can contact him directly and ask where he is rather than standing in arrivals hoping. Save it to your phone before you fly — it is the one thing that turns a stressful ten minutes into a short message.',
  },
  {
    icon: Baby,
    title: 'Travelling with children',
    body:
      'Child seats are provided. Tell us the children\'s ages and how many seats you need when you ask for the quote, so the right seats are fitted before the vehicle leaves for the airport.',
  },
  {
    icon: Dog,
    title: 'Travelling with a pet',
    body:
      'Pets are allowed. Let us know what you are bringing and whether it travels in a carrier when you request the quote, so the right vehicle is assigned.',
  },
  {
    icon: Accessibility,
    title: 'Travelling with a wheelchair, in Rome',
    body:
      'A manual wheelchair can be carried in our van in Rome. An electric wheelchair cannot — we do not have a suitable vehicle for one here, and we would rather tell you that now than on the day. This answer covers Rome; ask us separately for any other area.',
  },
  {
    icon: Receipt,
    title: 'You need an invoice or a receipt',
    body:
      'Both are provided on request. Ask when you book if you need the invoice made out to a company, and it will be issued for the individual transfer, which is normally what expense systems require.',
  },
  {
    icon: Users,
    title: 'There are more than eight of you',
    body:
      'The largest single vehicle seats eight. Beyond that we arrange additional vehicles — tell us the total party and the luggage count and the whole group is quoted together rather than split across separate bookings.',
  },
];

export default function RomeAirportTransferPage() {
  const url = "https://www.italytaxiservice.com/rome-airport-transfer";
  const fiumicino = romeAirports.find((a) => a.slugPart === 'rome-fiumicino-airport');
  const grouped = ROME_HOTEL_DISTRICTS.map((g) => ({
    ...g,
    hotels: g.slugParts
      .map((slugPart) => romeHotels.find((h) => h.slugPart === slugPart))
      .filter((h): h is NonNullable<typeof h> => Boolean(h)),
  })).filter((g) => g.hotels.length > 0);

  // Anything in the data but not assigned to a district above still gets linked.
  const assigned = new Set(ROME_HOTEL_DISTRICTS.flatMap((g) => g.slugParts));
  const ungrouped = romeHotels.filter((h) => !assigned.has(h.slugPart));
  const hotelGroups = ungrouped.length > 0
    ? [...grouped, { title: 'Elsewhere in Rome', note: 'Further hotels we transfer to across the city.', slugParts: [], hotels: ungrouped }]
    : grouped;

  return (
    <main className="min-h-screen text-navy-rich font-inter">
      <ServiceSchema
        name="Rome Airport Transfer — Private Taxi FCO & CIA"
        description="Private taxi and transfer service from Rome Fiumicino (FCO) and Rome Ciampino (CIA) airports to destinations across Rome and Lazio, and between Rome and Civitavecchia cruise port. Cash rates start from €85 for a car carrying up to 3 passengers and from €110 for a van carrying up to 7. NCC-licensed drivers, meet and greet at arrivals, flight tracking, child seats and pets. Each journey is quoted on its own details and the figure you accept covers tolls, road charges, fuel and parking."
        url={url}
      />
      <Navbar />

      <PageHero
        titleTop="Rome Airport Transfer"
        titleBottom="Private Taxi FCO & CIA"
        description="Private transfers from Fiumicino and Ciampino to any Rome address, from €85 for a car and €110 for a van. NCC-licensed drivers, meet and greet at arrivals, flight tracking, and 60 minutes of complimentary waiting on international arrivals."
        backgroundImage="/images/rome airport.webp"
        buttonText="Book Rome Transfer Now"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Rome Airport Transfer", item: "/rome-airport-transfer" }
        ]}
      />

      {/* ── Intro ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white font-inter">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F1C2E] mb-8">
            Private Airport Transfers from Fiumicino and Ciampino
          </h2>
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              Arriving at Rome Fiumicino International Airport &mdash; Leonardo da Vinci &mdash; you have a choice: join the taxi queue, risk an unlicensed tout, take the train to Termini and work out the rest from there, or step into a pre-arranged private vehicle with a driver waiting at arrivals holding your name. This page is about the last of those. Transfers are pre-booked, quoted per journey, and handled by NCC-licensed drivers; and if your accommodation sits inside Rome&apos;s ZTL restricted centre, we check access for your exact address when we confirm the booking.
            </p>
            <p>
              The taxi rank at Fiumicino runs to an official tariff set by the municipality, with a fixed fare to some destinations and the meter elsewhere &mdash; worth knowing, because the fixed fare covers the centre inside the Aurelian Walls and a great many Rome hotels are outside it. What it does not protect you from are the unlicensed touts who approach passengers inside the terminal quoting flat fares; they are unregulated. A pre-booked transfer removes that uncertainty: a named driver, an insured vehicle, and a price agreed before you travel rather than discovered afterwards.
            </p>
            <p>
              Rome Ciampino Airport (CIA) is the city&apos;s second airport, used mainly by Ryanair, Wizz Air and other low-cost carriers. It has no direct rail link into the city centre and a limited licensed taxi supply, so queues build quickly when several flights land together &mdash; which they tend to do on Friday and Sunday evenings. Transfers from Ciampino are arranged exactly as they are from Fiumicino, and journeys outside normal hours can be requested subject to availability.
            </p>
          </div>
        </div>
      </section>

      {/* ── Fares ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-navy font-inter" aria-labelledby="rome-fares">
        <div className="container mx-auto px-6 max-w-5xl">
          <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">Starting rates</p>
          <h2 id="rome-fares" className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-5">
            What a Rome airport transfer starts from
          </h2>
          <p className="text-gray-400 max-w-3xl leading-relaxed mb-12">
            Cash rates, shown as a starting point for each vehicle rather than a tariff. Your exact
            figure is confirmed in writing when we quote your journey, and it covers motorway tolls,
            road charges, fuel and parking. Card payment is accepted &mdash; the amount is confirmed
            with your quote.
          </p>

          <div className="mb-12">
            <div className="flex items-center gap-2.5 mb-5">
              <PlaneLanding className="w-5 h-5 text-gold" />
              <h3 className="text-white font-bold text-xl">Rome Airport to Rome, or Rome to the airport</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {AIRPORT_FARES.map((f) => (
                <div key={f.from} className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:border-gold transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    {f.vehicle === 'Car' ? <Car className="w-4 h-4 text-gold" /> : <Users className="w-4 h-4 text-gold" />}
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">{f.vehicle}</p>
                  </div>
                  <p className="text-4xl font-extrabold text-white mb-4">{f.from}</p>
                  <ul className="space-y-1.5 text-gray-400 text-sm">
                    <li className="flex items-center gap-2"><Users className="w-3.5 h-3.5 text-gold/70" />{f.capacity}</li>
                    <li className="flex items-center gap-2"><Luggage className="w-3.5 h-3.5 text-gold/70" />{f.luggage}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <div className="flex items-center gap-2.5 mb-5">
              <Ship className="w-5 h-5 text-gold" />
              <h3 className="text-white font-bold text-xl">Rome or Rome Airport to Civitavecchia cruise port</h3>
            </div>
            <p className="text-gray-400 text-sm mb-5 max-w-3xl">In either direction, port to city or city to port.</p>
            <div className="grid md:grid-cols-3 gap-5">
              {CIVITAVECCHIA_FARES.map((f) => (
                <div key={f.from} className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:border-gold transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    {f.vehicle === 'Car' ? <Car className="w-4 h-4 text-gold" /> : <Users className="w-4 h-4 text-gold" />}
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">{f.vehicle}</p>
                  </div>
                  <p className="text-4xl font-extrabold text-white mb-4">{f.from}</p>
                  <ul className="space-y-1.5 text-gray-400 text-sm">
                    <li className="flex items-center gap-2"><Users className="w-3.5 h-3.5 text-gold/70" />{f.capacity}</li>
                    <li className="flex items-center gap-2"><Luggage className="w-3.5 h-3.5 text-gold/70" />{f.luggage}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-6 flex gap-4">
              <Users className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <p className="text-gray-400 text-[0.93rem] leading-relaxed">
                <strong className="text-white">A larger party?</strong> Eight is the most in one
                vehicle. Beyond that we arrange additional vehicles and quote the group together.
              </p>
            </div>
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-6 flex gap-4">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <p className="text-gray-400 text-[0.93rem] leading-relaxed">
                <strong className="text-white">Travelling within Rome?</strong> A journey from one
                Rome address to another varies too much by district for a starting rate &mdash; ask
                us and we will quote it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────────── */}
      <section className="py-20 bg-[#F8F9FB] font-inter">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F1C2E] mb-8">
            How Your Rome Airport Transfer Works
          </h2>
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              Send your request through the booking form or WhatsApp with your flight number, airport (FCO or CIA), address, passengers and luggage. We reply with a quote for that journey, and it is confirmed in writing once you accept it. Nothing is booked until you do, and your confirmation carries the meeting instructions.
            </p>
            <p>
              On the day of travel, our system tracks your flight in real time. Your driver departs for the airport timed to your actual landing &mdash; not just your scheduled arrival. After landing, clear immigration and customs at your own pace. Your driver is waiting in the arrivals hall with a personalised name board.
            </p>
            <p>
              Once you reach your driver you depart directly for your destination. For hotels and apartments inside Rome&apos;s ZTL &mdash; the limited-traffic zone covering most of the historic centre &mdash; we check access for your exact address when we confirm the booking, and where a car cannot legally enter, the drop-off is the nearest permitted point instead.
            </p>
            <p>
              Journey times are not published on this page. Rome traffic makes them unreliable enough that a number here could have you planning a flight around it, and the approach into the centre is a congestion point at the worst possible hours. A realistic time for your journey comes with your quotation.
            </p>
            <p>
              Where you are going shapes the job more than the distance does. EUR and Ostia are straightforward road runs; Trastevere and the lanes of the centro storico are not, and the Vatican and Prati sit on the Fiumicino side of the river, which often surprises people. Give the full address and the route is planned around what a vehicle can actually do there.
            </p>
          </div>
        </div>
      </section>

      {/* ── Practical answers for travellers ──────────────────────────── */}
      <section className="py-20 bg-white font-inter" aria-labelledby="rome-practical">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="max-w-3xl mb-12">
            <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">Before you fly</p>
            <h2 id="rome-practical" className="text-3xl md:text-4xl font-extrabold text-[#0F1C2E] leading-tight mb-5">
              The things people actually ask us
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Not the marketing points &mdash; the practical ones that decide whether an arrival goes
              smoothly or badly.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {practical.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
                  <div className="w-11 h-11 rounded-lg bg-gold/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-[#0F1C2E] font-bold text-[1.05rem] leading-snug mb-3">{p.title}</h3>
                  <p className="text-gray-600 text-[0.93rem] leading-relaxed">{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── What is included ──────────────────────────────────────────── */}
      <section className="py-20 bg-[#F8F9FB] font-inter">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F1C2E] mb-10">
            Everything You Need, Included
          </h2>
          <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-4 list-none p-0">
            {[
              ['Both Rome airports covered', 'Fiumicino (FCO) and Ciampino (CIA).'],
              ['Tolls, road charges, fuel and parking', 'All inside the figure you confirm.'],
              ['ZTL access checked for your exact address', 'Before the day, not on the pavement.'],
              ['Meet and greet at arrivals', 'With a name board, and the arrangement confirmed beforehand.'],
              ['Flight tracking', 'The pickup works from your actual landing time.'],
              ['Complimentary waiting', '60 minutes on international arrivals, 30 on domestic, per our Terms.'],
              ['NCC-licensed drivers', 'The Italian private-hire category.'],
              ['Vehicles matched to your party', 'Passenger and luggage count decide what is sent.'],
              ['Child seats and pets', 'Both arranged — tell us when you request the quote.'],
              ['Invoices and receipts', 'Provided on request, issued per transfer.'],
              ['Free cancellation over 24 hours ahead', 'With a full refund, as set out in our Terms.'],
              ['Onward journeys', 'Florence, Naples and other Italian cities on request.'],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-1" />
                <span className="text-gray-700 leading-relaxed">
                  <strong className="text-[#0F1C2E]">{t}</strong> &mdash; {d}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Quote ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white" aria-labelledby="rome-quote">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 id="rome-quote" className="text-3xl md:text-4xl font-bold text-navy mb-4 text-center">
            Get your exact Rome transfer quote
          </h2>
          <p className="text-gray-600 text-center mb-8 leading-relaxed">
            Flight number, airport, full address, passengers and luggage &mdash; plus child seats, a
            pet or an invoice if you need them. You get the exact figure back in writing.
          </p>
          <BookingForm sourceName="Rome Airport Transfer Page" />
        </div>
      </section>

      {/* Deep-dive editorial section */}
      <section className="py-20 bg-white font-inter">
        <div className="container mx-auto px-6 max-w-4xl space-y-10 text-gray-700 text-lg leading-relaxed">
          <div>
            <h2 className="text-3xl font-extrabold text-[#0F1C2E] mb-4">
              Rome Fiumicino Airport (FCO) — Everything You Need to Know
            </h2>
            <p>
              Leonardo da Vinci International Airport — universally known as Fiumicino — is Italy&apos;s largest
              airport, on the coast west of Rome. The airport operator states that it &ldquo;operates mainly through
              two passenger terminals&rdquo;: Terminal 1, generally used for domestic and Schengen flights, and
              Terminal 3 for extra-Schengen and intercontinental routes. No Terminal 2 is listed among them, and the
              operator warns that terminal assignments can change for operational reasons — so trust your boarding
              pass over any website, this one included. Our{' '}
              <strong>private taxi from Rome Fiumicino</strong> covers arrivals at both terminals, and we serve
              destinations across Rome and the surrounding Lazio region.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#0F1C2E] mb-3">
              Rome Ciampino Airport (CIA) — Private Transfer Guide
            </h3>
            <p>
              Rome Ciampino Airport is the city&apos;s second airport, south-east of the city centre and primarily
              serving low-cost airlines. Despite its smaller size, Ciampino often has long taxi
              queues — particularly on Friday evenings and Sunday
              nights when Ryanair and Wizz Air flights arrive in clusters. A pre-booked{' '}
              <strong>private taxi from Ciampino to Rome centre</strong> means there is no queue to join: your
              driver meets you at arrivals and the vehicle is already arranged for your group.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#0F1C2E] mb-3">Rome ZTL — Why You Need an NCC Driver</h3>
            <p>
              Rome&apos;s ZTL system covers almost the entire historic city centre — including Piazza Navona,
              Campo de&apos; Fiori, the Colosseum area, Trastevere, and large parts of the centro storico. Private
              cars and unauthorised vehicles cannot enter these zones during restricted hours. Tourists who attempt to use
              rideshare apps or standard rental cars to reach hotels in the historic centre frequently receive
              large fines or find that their accommodation sits on a street closed to traffic. We check ZTL access
              for your exact address when we confirm your booking, and where a car cannot legally enter, the drop-off
              is the nearest permitted point instead — which is something worth knowing before you arrive rather than
              on the pavement with your cases. This is one of
              the most significant practical advantages of booking a professional{' '}
              <strong>private transfer in Rome</strong>.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#0F1C2E] mb-3">Fiumicino to Rome&apos;s Districts and Landmarks</h3>
            <p className="mb-6">
              Most of central Rome sits inside the ZTL, so where you are dropped off depends on the district. Each page
              below covers one destination: the drive from Fiumicino, the usual journey time, and how close a car can
              get.
            </p>
            <ul className="grid sm:grid-cols-2 gap-3 list-none p-0">
              {extraRoutesRome.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/route/${r.slug}`}
                    className="flex items-center justify-between gap-3 px-5 py-3 rounded-xl border border-gray-200 bg-white hover:border-gold hover:shadow-md transition-all"
                  >
                    <span className="font-semibold text-navy text-base">Fiumicino to {r.to}</span>
                    <span className="text-sm text-gray-500 whitespace-nowrap">{r.duration}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {fiumicino && hotelGroups.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-[#0F1C2E] mb-3">Rome Hotel Transfers by Neighbourhood</h3>
              <p className="mb-8">
                Alongside general airport-to-centre transfers, we run direct routes between Fiumicino and
                individual Rome hotels. They are grouped below by the part of the city each hotel sits in, since that is
                what actually decides the drive — the approach to a hotel in the lanes behind the Pantheon is nothing like
                the run out to EUR. Each page covers the route in both directions, so the return transfer to the airport
                for your departure is on the same page.
              </p>
              <div className="space-y-8">
                {hotelGroups.map((group) => (
                  <div key={group.title}>
                    <h4 className="text-lg font-bold text-[#0F1C2E] mb-1">{group.title}</h4>
                    <p className="text-base text-gray-600 mb-4">{group.note}</p>
                    <div className="flex flex-wrap gap-3">
                      {group.hotels.map((hotel) => (
                        <Link
                          key={hotel.slugPart}
                          href={`/${transferSlug(fiumicino, hotel)}`}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-gray-200 text-navy font-semibold text-sm bg-white hover:border-gold hover:text-gold hover:shadow-md transition-all"
                        >
                          <ChevronRight className="w-4 h-4" />
                          {hotel.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="text-center pt-6">
            <Link
              href="/book-now"
              className="inline-block bg-[#F4C430] text-[#0F1C2E] font-bold px-10 py-4 rounded-full hover:bg-yellow-400 transition-colors text-sm uppercase tracking-widest"
            >
              Book Your Rome Airport Transfer
            </Link>
          </div>
        </div>
      </section>

      <HowItWorks />
      <FAQSection faqs={faqs} title="Rome Airport Transfer FAQs" badge="Your Questions Answered" />
      <Footer />
    </main>
  );
}
