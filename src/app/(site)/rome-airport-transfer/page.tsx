import Navbar from '@/components/Navbar';
import PageHero from '@/components/PageHero';
import HowItWorks from '@/components/HowItWorks';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import ServiceSchema from '@/components/ServiceSchema';
import ServicePageContent from '@/components/ServicePageContent';
import BookingForm from '@/components/BookingForm';
import type { RouteItem } from '@/components/ServicePageContent';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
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
  description: "Private taxi transfers from Rome Fiumicino (FCO) and Ciampino (CIA) to any Rome address. NCC-licensed drivers, meet & greet, flight tracking. Request a quote.",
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
    a: "There is no price list — each journey is quoted on its own details, because a run to a hotel near Termini and a run out to the coast are not the same job. Send your flight, the address, how many passengers and cases you have, and you get a price for that journey. Once you accept it, our Terms make it fixed and all-inclusive: tolls, motorway charges, fuel, parking and waiting time within the complimentary period are included, and nothing is added at the end without your prior agreement. Where a night, holiday or extra-waiting charge applies it is shown in the quote before you book, never afterwards. You can pay by card, through a secure online payment link, or in cash to the driver on the day."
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
    a: "Licensed Rome taxis run to a fixed fare for some destinations — the city centre inside the Aurelian Walls among them — and on the meter elsewhere, which catches people out, because districts like EUR, Parioli and Ostia fall outside that line. Those fares are set by the municipality and published by the airport, so check them there. Our transfers work differently: you are quoted per journey before you confirm, the price is fixed once you accept it, your flight is tracked and your driver meets you at arrivals rather than you joining a rank."
  },
  {
    q: "Where do I meet my driver at Fiumicino?",
    a: "Transfers include a meet and greet at arrivals. The exact meeting arrangement, and a number to contact once you land, are confirmed with you before the day — the arrangement depends on your terminal and your arrival time, so it is agreed with you rather than described in general terms here."
  },
  {
    q: "Can I pay by card?",
    a: "Yes. You can pay by card, through a secure online payment link, or in cash to the driver on the day of your transfer."
  }
];

/* The `pricing` prop is deliberately NOT passed to ServicePageContent any
   more, which removes the price-card section entirely. It advertised "From
   €45", "From €35", "From €75" and "From €99", and there is no price list
   behind those figures — every journey is quoted on its own details. The
   component gates that section on `pricing && pricing.length > 0`, so omitting
   it is all that is required. The booking form that used to sit under the
   cards is passed via `afterPricing`, which renders unconditionally, so the
   conversion path is unaffected. Do not reintroduce price tiers here. */

const routes: RouteItem[] = [
  { from: "Rome Fiumicino (FCO)", to: "Rome Historic Centre", duration: "Quoted on your details", price: "Request a quote" },
  { from: "Rome Ciampino (CIA)", to: "Rome Historic Centre", duration: "Quoted on your details", price: "Request a quote" },
  { from: "Rome Fiumicino (FCO)", to: "Trastevere / Parioli", duration: "Quoted on your details", price: "Request a quote" },
  { from: "Rome Fiumicino (FCO)", to: "Vatican / Prati District", duration: "Quoted on your details", price: "Request a quote" },
  { from: "Rome Fiumicino (FCO)", to: "EUR Business District", duration: "Quoted on your details", price: "Request a quote" },
  { from: "Rome City Centre", to: "Florence (city-to-city)", duration: "Quoted on your details", price: "Request a quote" },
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
        description="Private taxi and transfer service from Rome Fiumicino (FCO) and Rome Ciampino (CIA) airports to destinations across Rome and Lazio. NCC-licensed drivers, meet and greet at arrivals, and flight tracking. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
        url={url}
      />
      <Navbar />

      <PageHero
        titleTop="Rome Airport Transfer"
        titleBottom="Private Taxi FCO & CIA"
        description="Private transfers from Fiumicino and Ciampino airports to any Rome address. NCC-licensed drivers, meet and greet at arrivals, flight tracking, and 60 minutes of complimentary waiting on international arrivals."
        backgroundImage="/images/rome airport.webp"
        buttonText="Book Rome Transfer Now"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Rome Airport Transfer", item: "/rome-airport-transfer" }
        ]}
      />

      <ServicePageContent
        introTitle="Private Airport Transfers from Fiumicino and Ciampino"
        introParagraphs={[
          "Arriving at Rome Fiumicino International Airport — Leonardo da Vinci — you have a choice: join the taxi queue, risk an unlicensed tout, take the train to Termini and work out the rest from there, or step into a pre-arranged private vehicle with a driver waiting at arrivals holding your name. This page is about the last of those. Transfers are pre-booked, quoted per journey, and handled by NCC-licensed drivers; and if your accommodation sits inside Rome's ZTL restricted centre, we check access for your exact address when we confirm the booking.",
          "The taxi rank at Fiumicino runs to an official tariff set by the municipality, with a fixed fare to some destinations and the meter elsewhere — worth knowing, because the fixed fare covers the centre inside the Aurelian Walls and a great many Rome hotels are outside it. What it does not protect you from are the unlicensed touts who approach passengers inside the terminal quoting flat fares; they are unregulated. A pre-booked transfer removes that uncertainty: a named driver, an insured vehicle, and a price agreed before you travel rather than discovered afterwards.",
          "Rome Ciampino Airport (CIA) is the city's second airport, used mainly by Ryanair, Wizz Air and other low-cost carriers. It has no direct rail link into the city centre and a limited licensed taxi supply, so queues build quickly when several flights land together — which they tend to do on Friday and Sunday evenings. Transfers from Ciampino are arranged exactly as they are from Fiumicino, and journeys outside normal hours can be requested subject to availability.",
        ]}
        detailTitle="How Your Rome Airport Transfer Works"
        detailParagraphs={[
          "Send your request through the booking form or WhatsApp with your flight number, airport (FCO or CIA), address, passengers and luggage. We reply with a quote for that journey — fixed and all-inclusive once you accept it. Nothing is confirmed until you do, and you receive a written confirmation with meeting instructions.",
          "On the day of travel, our system tracks your flight in real-time. Your driver departs for the airport timed to your actual landing — not just your scheduled arrival. After landing, clear immigration and customs at your own pace. Your driver is waiting in the arrivals hall with a personalised name board, positioned at the standard meet-and-greet point outside the baggage claim exit.",
          "Once you reach your driver you depart directly for your destination. For hotels and apartments inside Rome's ZTL — the limited-traffic zone covering most of the historic centre — we check access for your exact address when we confirm the booking, and where a car cannot legally enter, the drop-off is the nearest permitted point instead.",
          "Journey times are not published on this page. Rome traffic makes them unreliable enough that a number here could have you planning a flight around it, and the approach into the centre is a congestion point at the worst possible hours. A realistic time for your journey comes with your quotation. What is certain is the fare: motorway tolls and parking are inside the quoted price, so there is nothing to settle on arrival beyond what you agreed.",
          "Where you are going shapes the job more than the distance does. EUR and Ostia are straightforward road runs; Trastevere and the lanes of the centro storico are not, and the Vatican and Prati sit on the Fiumicino side of the river, which often surprises people. Give the full address and the route is planned around what a vehicle can actually do there.",
          "Vehicles are matched to the booking — a sedan for one or two passengers, a larger car where there is luggage to match, and a minivan for families and groups of up to seven. Tell us the passenger and case count when you ask, including anything oversized, because that is what decides which vehicle is sent.",
        ]}
        benefits={[
          "Quoted per journey, then fixed — once you accept the quote, tolls, parking and fuel are inside it and the figure you confirm is the figure you pay.",
          "Both Rome airports covered — Fiumicino (FCO) and Ciampino (CIA)",
          "ZTL access checked for your exact address when you book",
          "Meet and greet at arrivals, with the arrangement confirmed before the day",
          "Flight tracking — the pickup works from your actual landing time",
          "60 minutes of complimentary waiting on international arrivals, 30 on domestic, as set out in our Terms",
          "Early and late journeys can be requested, subject to availability",
          "NCC-licensed drivers — the Italian private-hire category",
          "Vehicles matched to your passenger and luggage count",
          "Onward transfers available to Florence, Naples, and other Italian cities",
          "Free cancellation more than 24 hours before pickup, with a full refund",
          "Written confirmation once you accept your quote",
        ]}
        routesTitle="Popular Rome Airport Transfer Routes"
        routes={routes}
        reviews={[]}
        afterPricing={
          <section className="py-20 bg-white" aria-labelledby="rome-quote">
            <div className="container mx-auto px-6 max-w-3xl">
              <h2 id="rome-quote" className="text-3xl md:text-4xl font-bold text-navy mb-8 text-center">
                Get your exact Rome transfer quote
              </h2>
              <BookingForm sourceName="Rome Airport Transfer Page" />
            </div>
          </section>
        }
        relatedLinks={[
          { label: "Milan Chauffeur Service", href: "/milan-chauffeur-service" },
          { label: "Florence Private Taxi", href: "/florence-private-taxi" },
          { label: "All Airport Transfers", href: "/services/airport-transfers" },
          { label: "Rome City Taxi", href: "/city/rome" },
          { label: "Rome to Florence Transfer", href: "/route/rome-to-florence-taxi" },
          { label: "Book Now", href: "/book-now" },
        ]}
      />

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
