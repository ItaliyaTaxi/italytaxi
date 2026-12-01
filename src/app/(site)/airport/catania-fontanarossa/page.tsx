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
    Plane, PlaneLanding, Train, Bus, Car, Mountain, Waves, Landmark,
    ChevronRight, MessageCircle, MapPin, Clock, AlertCircle, Users,
    Construction, ShieldCheck, CreditCard, Luggage, Gauge, FileText,
} from 'lucide-react';

/**
 * /airport/catania-fontanarossa — page-specific override.
 *
 * ## Route ownership
 *
 * Served until now by the shared airport/[slug] template through an
 * `airportRichData['catania-fontanarossa']` block at lines 250–270 of that
 * file. A static segment at this path takes the URL over without creating a
 * new route, as the nine earlier airport rebuilds do; confirmed after build
 * via the prerender manifest's srcRoute and a route count that stays at 1367.
 * The shared template, page-data.ts and cityData.ts are untouched — the stale
 * rich-data block simply stops rendering for this URL.
 *
 * Incidentally this also drops the page-data hero, which was a REMOTE
 * Unsplash hotlink (images.unsplash.com/photo-1564500585726…). This override
 * serves a locally optimised image instead. The page-data entry is left
 * alone, because other pages still read it.
 *
 * ## What the GSC exports say, and why the page is shaped this way
 *
 * (docs/, last 3 months to 2026-11-29.)
 *
 *   /blog/messina-cruise-port-to-taormina-etna  7 clicks  390 impr  pos 16.07
 *   /city/taormina                              5 clicks  721 impr  pos 12.63
 *   /airport/catania-fontanarossa               1 click   289 impr  pos 36.61
 *   /route/catania-airport-to-syracuse-taxi     1 click     4 impr  pos  9.50
 *   /route/catania-airport-to-taormina-taxi     0 clicks  680 impr  pos 56.99
 *   /it/distance/…catania-a-taormina            0 clicks  296 impr  pos  7.33
 *   /distance/catania-airport-to-taormina…      0 clicks  286 impr  pos 13.34
 *   /it/route/trasferimento-aeroporto-catania-siracusa
 *                                               0 clicks  182 impr  pos 21.89
 *   /blog/catania-airport-luggage-sim           0 clicks   68 impr  pos  6.47
 *   /route/catania-airport-to-ragusa-taxi       0 clicks   17 impr  pos  8.94
 *   /blog/meet-driver-catania-airport           0 clicks   13 impr  pos  6.38
 *
 * Queries, same window:
 *
 *   taxi fontanarossa catania                   1 click  2 impr 50.00% pos 4.00
 *   taormina taxi                               1 click 25 impr  4.00% pos 15.00
 *   taxi from catania airport to taormina       0      104 impr        pos 47.09
 *   transfer from catania airport to taormina   0      104 impr        pos 57.36
 *   transfer catania taormina                   0       67 impr        pos 69.36
 *   taormina airport transfers                  0       66 impr        pos 52.80
 *   private transfer from catania airport to taormina
 *                                               0       66 impr        pos 56.44
 *   taxi catania siracusa                       0       52 impr        pos 35.98
 *   taormina taxi service                       0       50 impr        pos 10.90
 *   catania airport to taormina tour            0       45 impr        pos 65.44
 *   catania airport to taormina                 0       43 impr        pos 67.88
 *   catania airport transfer                    0       42 impr        pos 56.55
 *   catania airport taxi                        0       41 impr        pos 41.93
 *   airport transfer catania                    0       40 impr        pos 55.80
 *   taormina transfer                           0       36 impr        pos 47.36
 *   private transfer catania airport to taormina 0      34 impr        pos 64.44
 *   transfer vom flughafen catania nach taormina 0      31 impr        pos 69.71
 *   flughafentransfer catania taormina          0       28 impr        pos 73.43
 *
 * The Catania-to-Taormina variants above total roughly 520 impressions and
 * zero clicks, every one of them between position 47 and 73. Add the route
 * page's own 680 impressions at position 57 and this is far and away the
 * largest piece of unconverted demand in the Sicilian cluster. Two of those
 * query variants are German, which is worth knowing even though this page is
 * written in English.
 *
 * So the airport page is built to feed that cluster rather than to compete
 * with it: Taormina gets a region of the atlas and three links, and the page
 * never tries to answer the Taormina-specific questions the route page and
 * /city/taormina exist to answer.
 *
 * COVERAGE: the 2026-11-30 export lists /airport/catania-fontanarossa/ — with
 * a trailing slash, last crawled 2026-09-11 — as "Crawled, currently not
 * indexed". That is the trailing-slash duplicate, not this URL. It also lists
 * /city/taormina (2026-10-10), which is NOT a trailing-slash case and which
 * earns 721 impressions; that contradiction is worth the owner's attention
 * but is outside this brief and is not touched here.
 *
 * The GSC UI export caps at 1,000 rows, so absence never proves zero. No
 * figure above was estimated.
 *
 * ## Why this page does not look like /airport/palermo
 *
 * Palermo's signature is a coverage ledger, because the striking thing there
 * is what the airport coach network does NOT reach. Catania is the opposite
 * case and the page has to say so honestly: the Etna Trasporti / Interbus /
 * Segesta / Sicilbus network listed in SAC's own charter reaches Taormina,
 * Giardini Naxos, Siracusa, Noto, Avola, Ragusa, Marina di Ragusa, Piazza
 * Armerina, Caltagirone and some twenty other towns directly from the
 * terminal. Catania's public network is genuinely good, and the brief is
 * explicit that it must not be written down.
 *
 * The honest differentiator is therefore geography, not gaps — hence a
 * directional atlas of four regions rendered as alternating full-width image
 * bands rather than a table or a card grid. Within each region the coach
 * list is used as a factual annotation, which does surface the real
 * exceptions: nowhere on Etna, and none of Acireale, the Aci towns,
 * Castelmola, Letojanni, Messina, Modica or Scicli appears on it.
 *
 * ## Claims removed from the previous page
 *
 * From airportRichData['catania-fontanarossa'] and the page-data entry:
 *
 *   "the run into central Catania takes       unverified. No official source
 *     only about 10 minutes" /                  publishes a road journey time
 *     "Catania city centre (10 minutes)"        for CTA.
 *   "Taormina (45 minutes)" and the
 *     travelTimes block: Taormina ~1 hour
 *     / ~60 km, Mount Etna ~1 hour /
 *     ~45 km, Syracuse ~1 hour / ~65 km       all unverified; removed, not
 *                                               rewritten.
 *   "Scheduled arrivals are handled at         NOT what the charter says. It
 *     Terminal A"                                states Terminal A opens 24h
 *                                                and Terminal C opens with the
 *                                                flight schedule, and publishes
 *                                                no airline-to-terminal map.
 *   "your driver will be waiting with a        invented meeting arrangement.
 *     name sign near the exit"
 *   "your driver stops at the nearest          invented access point.
 *     permitted access point and helps
 *     with your luggage from there"           luggage assistance is NOT
 *                                                provided. Removed entirely.
 *   "The first 60 minutes of waiting"          WRONG as a universal claim. Our
 *                                                Terms give 60 minutes for
 *                                                international and 30 for
 *                                                domestic arrivals. Corrected,
 *                                                and it matters at CTA, which
 *                                                carries heavy domestic
 *                                                traffic.
 *   "a diversion or long delay does not        overpromise. Replaced with what
 *     leave you without the transfer you         the Terms actually support,
 *     booked"                                    including the no-show rule.
 *   "destinations where public transport       contradicts the brief and the
 *     is slow or unreliable"                     evidence. Removed.
 *   "professional English-speaking driver"     NOT confirmed by the owner.
 *   "Fixed starting prices" / fleet claims     not published.
 *
 * Owner-confirmed and therefore stated: NCC licensing, meet and greet, flight
 * tracking. Not stated anywhere on this page: 24/7 operation by us, luggage
 * assistance, English-speaking drivers, vehicle brands, seat counts, fares.
 *
 * ## Sources
 *
 * OFFICIAL — "Carta dei Servizi 2026 / Charter of Services 2026", SAC Società
 * Aeroporto Catania, bilingual, 20pp, downloaded from SAC's own CMS at
 * cms.aeroporto.catania.it (CDS-2026-CTA.pdf) and checked 2026-12-01. ENAC
 * publishes the same document. Quotations below are the charter's own English
 * where it provides it.
 *
 *   TERMINALS — "The opening of Catania Fontanarossa Airport Terminal A is 24
 *     hours a day while the opening of Terminal C is linked to the flight
 *     schedule."
 *
 *   TERMINAL B — demolition of the Morandi terminal began 20 December 2025,
 *     "paving the way for the construction of the new Terminal B". Works
 *     continuing include "the upgrading of airport roads, the extension of the
 *     taxiway, the construction of new car parks" and "Renovation of Terminal
 *     C and functional integration between Terminals A and B".
 *
 *   BUS TERMINAL — "A partire da dicembre 2025, tutte le fermate dei servizi
 *     autobus di linea e turistici da e per l'aeroporto sono state trasferite
 *     all'interno del Terminal Bus (ex P2), situato nell'area ovest dello
 *     scalo." (From December 2025 every scheduled and tourist bus stop moved
 *     into the new Bus Terminal, the former P2, in the west of the airport.)
 *     This is the single most out-of-date fact in most online guides.
 *
 *   RAIL — the charter does NOT describe a station inside the terminal. "If
 *     you want to reach the Railway Station - Fontanarossa stop (near the
 *     airport), the shuttle service - Fontanarossa Station (operated by AMTS)
 *     is available from outside the Arrivals hall, on the side with the Office
 *     Tower." Free for users of the "Fontanarossa" car park. Catania Centrale
 *     is reached by the Alibus Shuttle instead.
 *
 *   TAXI — "licensed taxis (white vehicles equipped with taximeters),
 *     available from outside the Arrivals hall… or, with prior telephone call,
 *     from outside the departure ramp area in Terminal A". Radio Taxi is
 *     described as a "(24h service)" with its meeting point "at the departure
 *     ramp - Terminal A, first floor". The charter's published tariff adds a
 *     per-passenger surcharge from the fifth passenger and includes up to four
 *     pieces of baggage, with a surcharge per additional piece. THE AMOUNTS
 *     ARE DELIBERATELY NOT REPRODUCED — see below.
 *
 *   COACHES — "Etna trasporti - Segesta - Interbus - Sicilbus" connect
 *     Fontanarossa to "Aidone, Chiaramonte Gulfi, Agira, Assoro, Avola,
 *     Caltagirone, Catenanuova, Fiumefreddo, Giardini Naxos, Gela, Leonforte,
 *     Licata, Piazza Armerina, Portopalo di Capo Passero, Marina di Ragusa,
 *     Militello in Val di Catania, Nicosia, Noto, Ragusa, Regalbuto, Scordia,
 *     S Croce di Camerina, Taormina, Sigonella, Siracusa, Valguarnera,
 *     Vizzini". The Alibus Shuttle (AMTS) connects the airport to the city
 *     centre and to the Port of Catania.
 *
 *   TRAFFIC — "The airport recorded 12,369,485 passengers and 81,003 aircraft
 *     movements, marking a 0.19% increase compared to the 12,330,654
 *     passengers registered in 2024."
 *
 * OFFICIAL — AMTS (amts.ct.it), the Alibus operator, checked 2026-12-01: an
 * Alibus ticket is also valid on all other AMT urban lines for a combined 90
 * minutes, while ordinary AMT 90-minute tickets, day tickets, FCE tickets and
 * ordinary AMT season passes are NOT valid on the Alibus. The operator
 * publishes its timetable as images and a route map rather than as text, so
 * no departure times or frequency are reproduced here.
 *
 * OFFICIAL — Parco dell'Etna (parcoetna.it, "Ordinanze Sindaci"), checked
 * 2026-12-01. Access to the summit area is restricted by mayoral ordinance:
 * "limitando l'acceso alle quote sommitali del vulcano, vengono emesse delle
 * Ordinanze Sindacali", issued "in riferimento alle condizioni di rischio
 * vulcanico esistenti", regulating free excursions up to set altitudes or
 * permitting them only with guides. The park lists ordinances from twelve
 * comuni: Adrano, Belpasso, Biancavilla, Bronte, Linguaglossa, Maletto, Milo,
 * Nicolosi, Ragalna, Randazzo, Sant'Alfio and Zafferana Etnea. The park's seat
 * is Via del Convento 45, 95030 Nicolosi (CT).
 *
 * OFFICIAL — Funivia dell'Etna (funiviaetna.com), checked 2026-12-01: "the
 * volcano's sole cable car", ascending "from 1,920 meters to 2,500 meters",
 * with a 4x4 bus in summer and a tracked vehicle in winter continuing from
 * 2,500 m to 2,800 m. The operator's own pages do NOT name a town, a road or
 * Rifugio Sapienza, so this page does not put a place name on the base station
 * either.
 *
 * OFFICIAL — INGV Osservatorio Etneo (ct.ingv.it), checked 2026-12-01:
 * publishes "Bollettini Multidisciplinari", "Comunicati attività vulcanica"
 * and "Comunicati VONA".
 *
 * OFFICIAL (OURS) — Terms & Conditions as published at /terms-and-conditions.
 * §3 Pricing & Payment: quotes are "fixed, all-inclusive fares" including "all
 * applicable motorway tolls, road charges, fuel costs, parking, and waiting
 * time within the complimentary grace period"; no additional charges without
 * prior agreement; cash, Visa/Mastercard by secure online link, or bank
 * transfer for pre-approved advance bookings; and a disclosed surcharge may
 * apply on Italian public holidays, for journeys commencing between 22:00 and
 * 06:00, and on 24–26 December, 31 December and 1 January. §5 Waiting Time &
 * Delays: 60 minutes from actual landing for international flights, 30 minutes
 * for domestic, and if the passenger "has not appeared or made contact within
 * the complimentary waiting period, the driver may leave", the booking then
 * being treated as a no-show with the full fare charged.
 *
 * SECONDARY, AND FLAGGED AS SUCH ON THE PAGE — RFI/FS Italiane press release
 * of 13 March 2021 for the inauguration of the Catania Aeroporto-Fontanarossa
 * stop. Reported 2026 ash closures of the airport (Al Jazeera, 14 August 2026;
 * multiple outlets, 26–28 September 2026) are referred to only as "repeatedly
 * during 2026" without a date list, because dated notices go stale.
 *
 * COULD NOT BE READ: aeroporto.catania.it/en/getting-here/ returned 404 and
 * parcoetna.it/come-arrivare/ returned 404. Note also that aeroportocatania.it
 * — one word — is NOT the airport. SAC's charter gives its own site as
 * aeroporto.catania.it, so nothing is taken from the similarly-named domain.
 *
 * DELIBERATELY NOT PUBLISHED: every fare, ours and everyone else's, including
 * the Radio Taxi tariff floors and surcharges and the Alibus fare printed in
 * the charter — the brief forbids third-party fares without separate approval
 * and the owner has ruled that prices are quoted at the time of quotation; any
 * road distance or journey time, none being officially published; Alibus
 * departure times and frequency, which the operator publishes only as images;
 * the dates of individual Etna closures and individual mayoral ordinances,
 * which expire; and any claim that a particular Etna access point is open.
 */

const CANONICAL = '/airport/catania-fontanarossa';

/**
 * Images.
 *
 * Four new Pexels photographs plus one already in the repository. Pexels'
 * licence states the photos are "free to use", that "Attribution is not
 * required" and that "You can modify". Each new file was opened and checked to
 * be its captioned subject, cropped by hand where the source was portrait, and
 * re-encoded locally with sharp — WebP and MozJPEG compared per image, smaller
 * kept — because nothing on Cloudflare Workers optimises images at request
 * time:
 *
 *   catania-etna-skyline.webp  1600×900  48KB   (hero, LCP, priority)
 *   catania-dome-street.webp    900×675  46KB
 *   etna-summit-crater.webp     900×600  57KB
 *   noto-baroque.webp           900×506  69KB
 *   ortigia-seafront.jpg        900×675  86KB   (JPEG beat WebP at 90KB)
 *
 * 305KB for all five. taormina-town-coast.jpg is reused unchanged from the
 * repository rather than adding a sixth download.
 *
 * The hero is Mount Etna under snow standing over the rooftops of Catania. It
 * is captioned as exactly that and is NOT described as a photograph of the
 * airport, which the brief rightly forbids.
 */
const HERO_IMAGE = '/images/catania-etna-skyline.webp';
const HERO_ALT =
    'Mount Etna under deep snow rising above the apartment blocks and rooftops of Catania on an overcast morning';

const CATANIA_IMAGE = '/images/catania-dome-street.webp';
const CATANIA_ALT =
    'A domed church rising at the end of a narrow Catania street, dark volcanic stone set into the masonry beside it';

const ETNA_IMAGE = '/images/etna-summit-crater.webp';
const ETNA_ALT =
    'A snow-filled crater on the upper slopes of Mount Etna, black volcanic rock breaking through the snow and a line of tiny figures walking the rim';

const TAORMINA_IMAGE = '/images/taormina-town-coast.jpg';
const TAORMINA_ALT =
    'The town of Taormina on its terrace high above the Ionian coast, with the sea and the shoreline far below';

const NOTO_IMAGE = '/images/noto-baroque.webp';
const NOTO_ALT =
    'The honey-coloured baroque facade and twin bell towers of Noto Cathedral above its staircase, with the town\'s palaces running along the ridge behind';

const ORTIGIA_IMAGE = '/images/ortigia-seafront.jpg';
const ORTIGIA_ALT =
    'The limestone sea walls of Ortigia dropping straight into clear turquoise water on the edge of Syracuse';

const WHATSAPP =
    'https://wa.me/923148932631?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Catania%20airport%20transfer.';

export const metadata: Metadata = {
    // 63 characters. Absolute, so it bypasses the layout's
    // "%s | Italy Taxi Service" template rather than doubling the brand.
    // "Catania Airport Taxi & Transfers" carries the three head terms that
    // between them hold ~123 impressions ("catania airport transfer",
    // "catania airport taxi", "airport transfer catania"). "Reserve" is the
    // CTA verb, distinct from "Pre-Book" (/airport/palermo), "Book Your Taxi"
    // (/airport/pisa), "Book a Taxi" (/airport/naples, /airport/rome-ciampino),
    // "Book Your Driver" (/airport/venice), "Book a Driver"
    // (/airport/rome-fiumicino) and "Book a Private Driver"
    // (/airport/bologna-marconi).
    title: { absolute: 'Catania Airport Taxi & Transfers — Reserve | Italy Taxi Service' },
    description:
        'Private transfers from Catania Airport (CTA) to Taormina, Mount Etna, Syracuse, Noto and Ragusa. NCC-licensed drivers, met on arrival, quoted per journey.',
    alternates: { canonical: CANONICAL },
    openGraph: {
        title: 'Catania Airport Taxi & Transfers — Reserve | Italy Taxi Service',
        description:
            'Private transfers to and from Catania Fontanarossa Airport (CTA) — Catania, Mount Etna, Taormina, Giardini Naxos, Syracuse, Ortigia, Noto, Modica and Ragusa.',
        url: CANONICAL,
        images: [{ url: HERO_IMAGE, alt: HERO_ALT }],
    },
};

/* ── SIGNATURE DATA: the Eastern Sicily Route Atlas ─────────────────────────
   Four regions, ordered by direction out of the terminal rather than by
   distance, because the brief asks for geography and because no road distance
   is published for any of them.

   `onCoachList` is a fact, not an opinion: it records whether the destination
   appears in the Etna Trasporti / Segesta / Interbus / Sicilbus list printed
   in SAC's Carta dei Servizi 2026. It is annotated honestly in both
   directions — where the coach goes, the page says so.

   Every href was checked against the build manifest and resolves. The brief's
   candidate URLs /city/catania, /city/syracuse, /city/ragusa and /city/noto
   do NOT exist on this site and are not redirects either, so they are named as
   places without being linked. No new URL is created. ──────────────────── */

type Place = {
    name: string;
    note: string;
    onCoachList: boolean;
    href?: string;
};

const atlas: {
    key: string;
    region: string;
    bearing: string;
    image: string;
    alt: string;
    /** Optional second image, used only where one picture cannot carry the
     *  region. The Val di Noto needs two, because the baroque towns and the
     *  Ortigia seafront are the two halves of the same region and the page
     *  draws a distinction between Syracuse and Ortigia that a single
     *  photograph of Noto would not support. */
    image2?: string;
    alt2?: string;
    icon: typeof Waves;
    lede: string;
    places: Place[];
}[] = [
        {
            key: 'catania',
            region: 'Catania and the Ionian coast',
            bearing: 'The city on the doorstep',
            image: CATANIA_IMAGE,
            alt: CATANIA_ALT,
            icon: Landmark,
            lede:
                'Catania is built out of its own volcano — black lava stone cut into baroque facades after the 1693 earthquake. The airport sits on the coast just outside it, which makes this the one region where the public options are genuinely strong and worth weighing properly.',
            places: [
                { name: 'Catania city centre', note: 'The Alibus Shuttle runs here from the Bus Terminal, and the charter names it as the airport–city link.', onCoachList: false },
                { name: 'Catania Centrale station', note: 'Also reached by the Alibus. Worth distinguishing from the Fontanarossa railway stop near the airport, which is a different place.', onCoachList: false },
                { name: 'Aci Castello and Aci Trezza', note: 'The lava-rock coast immediately north of the city. Neither appears on the airport coach list.', onCoachList: false },
                { name: 'Acireale', note: 'Baroque churches above the coast. Not on the airport coach list either, despite its size.', onCoachList: false },
            ],
        },
        {
            key: 'etna',
            region: 'Mount Etna',
            bearing: 'Inland and upward',
            image: ETNA_IMAGE,
            alt: ETNA_ALT,
            icon: Mountain,
            lede:
                'The one region where the airport network offers nothing at all. Not a single Etna destination appears on the scheduled coach list in the airport\'s own charter — and Etna is not one place, which is why naming your exact destination matters more here than anywhere else in Sicily.',
            places: [
                { name: 'The cable car base station', note: 'The operator describes the volcano\'s sole cable car as ascending from 1,920 m to 2,500 m, with a 4x4 bus in summer and a tracked vehicle in winter going higher.', onCoachList: false, href: '/attraction-transfer/mount-etna-taxi-transfer' },
                { name: 'Nicolosi', note: 'Seat of the Parco dell\'Etna, on the southern side of the mountain. A common base for accommodation.', onCoachList: false },
                { name: 'The summit area', note: 'Access is restricted by mayoral ordinance, not by the park alone. See the section below.', onCoachList: false, href: '/route/catania-airport-to-mount-etna-taxi' },
            ],
        },
        {
            key: 'north',
            region: 'Taormina and the northern coast',
            bearing: 'North along the Ionian',
            image: TAORMINA_IMAGE,
            alt: TAORMINA_ALT,
            icon: Waves,
            lede:
                'By a wide margin the most-requested direction out of this airport. The coach does run to Taormina and to Giardini Naxos, and that is worth knowing before you book anything — the case for a car here is about where you are actually staying, not about whether a bus exists.',
            places: [
                { name: 'Taormina', note: 'On the airport coach list. The town itself sits high above the coast road, and the historic centre is pedestrianised.', onCoachList: true, href: '/route/catania-airport-to-taormina-taxi' },
                { name: 'Giardini Naxos', note: 'On the airport coach list. The beach town below Taormina, and a different destination from Taormina itself.', onCoachList: true },
                { name: 'Letojanni', note: 'Along the coast north of Giardini Naxos. Not on the airport coach list.', onCoachList: false },
                { name: 'Castelmola', note: 'The village above Taormina, higher again. Not on the airport coach list.', onCoachList: false },
                { name: 'Messina', note: 'The strait and the cruise port. Not on the airport coach list, though Fiumefreddo on the same coast is.', onCoachList: false, href: '/blog/messina-cruise-port-to-taormina-etna' },
            ],
        },
        {
            key: 'southeast',
            region: 'Baroque southeastern Sicily',
            bearing: 'South through the Val di Noto',
            image: NOTO_IMAGE,
            alt: NOTO_ALT,
            image2: ORTIGIA_IMAGE,
            alt2: ORTIGIA_ALT,
            icon: Landmark,
            lede:
                'Eight towns rebuilt in golden limestone after the same 1693 earthquake that remade Catania. The coach reaches the larger ones directly from the terminal; the smaller ones it does not, and those are the journeys people most often ask us about.',
            places: [
                { name: 'Syracuse (Siracusa)', note: 'On the airport coach list. The Greek city and the archaeological park.', onCoachList: true, href: '/route/catania-airport-to-syracuse-taxi' },
                { name: 'Ortigia', note: 'The island old town of Syracuse, reached over its bridges. The coach serves Siracusa; Ortigia itself is a short distance beyond the modern city.', onCoachList: false },
                { name: 'Noto', note: 'On the airport coach list. The set piece of Sicilian baroque.', onCoachList: true, href: '/route/catania-airport-to-noto-taxi' },
                { name: 'Avola', note: 'On the airport coach list, between Syracuse and Noto.', onCoachList: true },
                { name: 'Ragusa', note: 'On the airport coach list, along with Marina di Ragusa on the coast below it.', onCoachList: true, href: '/route/catania-airport-to-ragusa-taxi' },
                { name: 'Modica and Scicli', note: 'Neither appears on the airport coach list, although nearby Chiaramonte Gulfi and Santa Croce Camerina do.', onCoachList: false },
            ],
        },
    ];

/* ── Arrivals facts, all from SAC's 2026 charter ────────────────────────── */

const arrivals = [
    {
        icon: Plane,
        title: 'Terminal A runs around the clock; Terminal C does not',
        body:
            'The charter is precise: Terminal A opens 24 hours a day, while Terminal C opens according to the flight schedule. It does not publish which airline uses which terminal, so this page will not guess — your airline and your boarding pass are the authority on that, and it is worth checking before you travel.',
    },
    {
        icon: Bus,
        title: 'Every bus now leaves from a different place',
        body:
            'Since December 2025 all scheduled and tourist coach stops have been moved into a new Bus Terminal, built in the former P2 area to the west of the airport. Guides written before that date send you to the old kerbside stops. If you are planning to use a coach, this is the change to know about.',
    },
    {
        icon: Train,
        title: 'The railway stop is near the airport, not inside it',
        body:
            'This catches people out. The charter directs you to an AMTS shuttle from outside the Arrivals hall, on the Office Tower side, to reach the Fontanarossa railway stop — it is not a walk through the building. Catania Centrale, in the city, is reached by the Alibus instead. The stop itself opened in March 2021.',
    },
    {
        icon: Car,
        title: 'The taxi rank is outside arrivals and runs 24 hours',
        body:
            'Licensed white metered taxis wait outside the Arrivals hall. The charter describes Radio Taxi as a 24-hour service, with a separate meeting point at the Terminal A departures ramp on the first floor if you call ahead. Unlike some Italian airports, Catania does not leave a late arrival without a rank.',
    },
    {
        icon: Construction,
        title: 'The airport is mid-rebuild',
        body:
            'Demolition of the old Morandi terminal began in December 2025 to make room for a new Terminal B. The charter also lists ongoing upgrading of airport roads, an extension of the taxiway and construction of new car parks, plus renovation of Terminal C. Layouts and walking routes can change during the year.',
    },
    {
        icon: MapPin,
        title: 'Your meeting point is confirmed per booking',
        body:
            'We arrange a meet and greet and confirm the arrangement to you in writing before you travel, rather than printing a fixed spot here. With a terminal under reconstruction and bus stops that moved last December, a meeting point published on a web page is exactly the kind of detail that goes quietly out of date.',
    },
];

/* ── Public transport vs private transfer: balanced, per the brief ──────── */

const comparison = [
    {
        icon: Bus,
        mode: 'Alibus Shuttle',
        good: 'The airport\'s own link to the city centre and to the Port of Catania, run by AMTS. An Alibus ticket is also valid on other AMT urban lines for a combined 90 minutes, which makes it good value if you are continuing across the city.',
        limit: 'Ordinary AMT 90-minute tickets, day tickets, FCE tickets and ordinary AMT season passes are not valid on it. AMTS publishes its timetable as a route map and images rather than as text, so check the current times directly.',
    },
    {
        icon: Train,
        mode: 'Train',
        good: 'The Fontanarossa stop connects to the Sicilian network, and the charter notes the airport is linked to the rest of Sicily and the mainland by Trenitalia. Genuinely useful for longer onward journeys.',
        limit: 'It needs the AMTS shuttle from outside Arrivals first, so it is two legs rather than one, and your destination still has to be near a station.',
    },
    {
        icon: Car,
        mode: 'Metered taxi',
        good: 'Available outside Arrivals around the clock, with no booking needed, and often the simplest answer for a short hop into Catania.',
        limit: 'The published tariff adds a per-passenger surcharge from the fifth passenger onward and includes up to four pieces of baggage, charging for each extra piece. For a family with luggage, those two rules are worth reading before you join the queue.',
    },
    {
        icon: ShieldCheck,
        mode: 'Private transfer',
        good: 'One vehicle, door to door, with the price agreed before you travel and a driver who is already tracking your flight. It earns its place most clearly for the destinations the coach list does not reach, for groups, and for arrivals at hours when changing between services is awkward.',
        limit: 'It has to be arranged in advance, and for a single traveller going to central Catania it is rarely the cheapest option. We would rather say that than pretend otherwise.',
    },
];

/* ── FAQs. FAQSection builds the FAQPage schema from this same array, so the
      visible text and the structured data cannot drift apart. ──────────── */

const faqs = [
    {
        q: 'Where is Catania Fontanarossa Airport located?',
        a: 'Catania Fontanarossa (CTA) sits on the coast just outside Catania, in eastern Sicily, with Mount Etna behind the city. It is Sicily\'s busiest airport: the operator SAC recorded 12,369,485 passengers and 81,003 aircraft movements in 2025, a 0.19% increase on 2024. It is the usual arrival point for Taormina, Etna, Syracuse and the baroque towns of the Val di Noto.',
    },
    {
        q: 'Where do I meet my driver at Catania Airport?',
        a: 'We arrange a meet and greet and confirm the exact arrangement to you in writing before you travel. We do not publish a fixed meeting spot on this page, because the airport is in the middle of a rebuild — the old Morandi terminal came down in December 2025 for a new Terminal B, and all coach stops moved to a new Bus Terminal in the same month — so internal layouts and walking routes change.',
        link: { text: 'meet and greet', href: '/blog/meet-driver-catania-airport' },
    },
    {
        q: 'How far is Catania Airport from the city centre?',
        a: 'The airport is on the city\'s southern edge, and the operator names the AMTS Alibus Shuttle as the direct link to the centre and to Catania Centrale station. We do not publish a distance or a driving time, because no official source states one and we would rather leave the figure out than invent it. Ask us and we will quote the journey itself.',
    },
    {
        q: 'Is there a train station at Catania Airport?',
        a: 'Not inside the terminal. There is a railway stop called Catania Aeroporto-Fontanarossa near the airport, opened in March 2021, but the airport\'s own charter directs you to an AMTS shuttle from outside the Arrivals hall on the Office Tower side in order to reach it. That shuttle is free for users of the Fontanarossa car park. For Catania Centrale in the city centre, the Alibus is the link.',
    },
    {
        q: 'Can I book a private transfer from Catania Airport to Taormina?',
        a: 'Yes, and it is the journey we are asked for most often from this airport. It is worth knowing that a scheduled coach does serve Taormina and Giardini Naxos directly from the terminal, so the real question is usually where you are staying: Taormina\'s historic centre is pedestrianised and the town sits well above the coast road, which is what tends to decide it.',
        link: { text: 'private transfer from Catania Airport to Taormina', href: '/route/catania-airport-to-taormina-taxi' },
    },
    {
        q: 'Can I arrange a transfer from CTA to Mount Etna?',
        a: 'Yes, but the destination has to be named precisely, because Etna is not a single place. No Etna destination appears on the airport\'s scheduled coach list at all. Access to the summit area is restricted by mayoral ordinances issued in response to current volcanic risk, and twelve different comuni around the mountain issue them — so a transfer takes you to an access point, and what is open above that point on the day is not ours to promise.',
        link: { text: 'transfer from CTA to Mount Etna', href: '/route/catania-airport-to-mount-etna-taxi' },
    },
    {
        q: 'Can I travel directly from Catania Airport to Syracuse or Ortigia?',
        a: 'Yes. Syracuse is on the airport\'s scheduled coach list, so there is a public option as well; Ortigia, the island old town, lies beyond the modern city and is the part most visitors are actually heading for. A private transfer makes the most sense when you are going to a specific address on the island or travelling with luggage.',
        link: { text: 'directly from Catania Airport to Syracuse', href: '/route/catania-airport-to-syracuse-taxi' },
    },
    {
        q: 'Can I request a transfer to Noto, Modica or Ragusa?',
        a: 'Yes to all three. Noto and Ragusa both appear on the airport\'s scheduled coach list, along with Avola and Marina di Ragusa. Modica and Scicli do not, which is why those two come up most often as private transfers even though they sit in the same group of baroque towns.',
        link: { text: 'Noto', href: '/route/catania-airport-to-noto-taxi' },
    },
    {
        q: 'How does complimentary waiting work if my flight is delayed?',
        a: 'Our terms include 60 minutes of complimentary waiting from the actual landing time for international flights and 30 minutes for domestic flights — the two are not the same, and Catania carries a lot of domestic traffic. Flights are tracked and the pickup time adjusts at no charge. If you have not appeared or made contact within the applicable period the driver may leave, and the booking is then treated as a no-show with the full fare charged, so save the driver\'s number and message us if you are held up.',
        link: { text: 'Our terms', href: '/terms-and-conditions' },
    },
    {
        q: 'What happens if Mount Etna closes the airport?',
        a: 'Ash from Etna disrupted Catania repeatedly during 2026, with flights suspended or diverted on several occasions. Those decisions are not ours and not the airport\'s alone: INGV\'s Osservatorio Etneo publishes the volcanic activity bulletins and VONA notices, and operational restrictions follow from where the ash actually goes. We can track your flight and re-plan around a revised arrival, but we cannot prevent a closure, and a diversion needs you to contact us so a new arrangement can be agreed and confirmed. Check your flight status with your airline before travelling to the airport.',
    },
    {
        q: 'What information do I need to request a quotation?',
        a: 'Your flight number, the arrival or departure date and time, the pickup address, the destination address, how many passengers, how much luggage, and any additional stops you want on the way. That is enough for a written quote. Once you accept it the price is fixed and all-inclusive for that journey, covering tolls, road charges, fuel, parking and waiting within the complimentary period.',
    },
];

const relatedLinks = [
    { href: '/route/catania-airport-to-taormina-taxi', label: 'CTA to Taormina', note: 'The most requested journey out of this airport.' },
    { href: '/route/taormina-to-catania-airport-taxi', label: 'Taormina to CTA', note: 'The return leg, for departure mornings.' },
    { href: '/city/taormina', label: 'Taormina transfers', note: 'Moving around the town itself rather than to and from the airport.' },
    { href: '/route/catania-airport-to-mount-etna-taxi', label: 'CTA to Mount Etna', note: 'Where the airport coach network reaches nothing at all.' },
    { href: '/attraction-transfer/mount-etna-taxi-transfer', label: 'Mount Etna transfers', note: 'The volcano as a destination in its own right.' },
    { href: '/route/catania-airport-to-syracuse-taxi', label: 'CTA to Syracuse', note: 'The Greek city and the island of Ortigia.' },
    { href: '/route/catania-airport-to-noto-taxi', label: 'CTA to Noto', note: 'The set piece of the Val di Noto baroque.' },
    { href: '/route/catania-airport-to-ragusa-taxi', label: 'CTA to Ragusa', note: 'Ragusa Ibla and the southern corner of the island.' },
    { href: '/route/catania-airport-to-agrigento-taxi', label: 'CTA to Agrigento', note: 'Across the island to the Valley of the Temples.' },
    { href: '/distance/catania-airport-to-taormina-distance', label: 'CTA to Taormina distance', note: 'How far the Taormina journey actually is.' },
    { href: '/blog/catania-airport-luggage-sim', label: 'Luggage storage and SIM cards at CTA', note: 'What the terminal itself offers on arrival.' },
    { href: '/airport/palermo', label: 'Palermo Airport', note: 'The western Sicilian gateway, for the other half of the island.' },
];

export default function CataniaAirportPage() {
    return (
        <>
            <Navbar />

            <ServiceSchema
                name="Catania Airport Transfers and Private Taxi Service"
                description="Private transfer and taxi service to and from Catania Fontanarossa Airport (CTA) in eastern Sicily, for journeys to Catania, Mount Etna, Taormina, Giardini Naxos, Messina, Syracuse, Ortigia, Noto, Avola, Modica, Ragusa and the baroque towns of the Val di Noto. Drivers are NCC-licensed, arrivals are met at the terminal and flights are tracked. Each journey is quoted individually and the fare is fixed and all-inclusive once accepted."
                url={CANONICAL}
                image={HERO_IMAGE}
            />

            {/* ── A. Hero ──────────────────────────────────────────────────── */}
            <section className="relative bg-navy overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src={HERO_IMAGE}
                        alt={HERO_ALT}
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C2E] via-[#0F1C2E]/92 to-[#0F1C2E]/40" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-20 md:pt-36 md:pb-28">
                    <Breadcrumb
                        items={[
                            { name: 'Home', item: '/' },
                            { name: 'Airports', item: '/airport' },
                            { name: 'Catania', item: CANONICAL },
                        ]}
                        variant="light"
                    />
                    <div className="max-w-3xl mt-6">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-5">
                            Fontanarossa · CTA · Eastern Sicily
                        </p>
                        <h1 className="text-white font-montserrat text-4xl md:text-5xl lg:text-[3.3rem] font-semibold leading-[1.12] mb-6">
                            Catania Airport Transfers and Private Taxi Service
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-4 max-w-2xl">
                            A pre-booked car from CTA to Taormina, Mount Etna, Syracuse, Noto or
                            Ragusa &mdash; met at the terminal, with your flight tracked and the
                            fare agreed before you travel.
                        </p>
                        <p className="text-white/55 leading-relaxed mb-9 max-w-2xl">
                            Catania&rsquo;s public network is better than most arrival guides admit,
                            and this page says where it goes before it says anything about us.
                            Then it covers the places it does not reach.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="#catania-quote"
                                className="bg-gold text-navy font-bold px-7 py-4 rounded-lg hover:brightness-95 transition inline-flex items-center gap-2"
                            >
                                Get a Quote for Your Catania Transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-white/25 text-white font-bold px-7 py-4 rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Ask About Your Destination
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── B. Introduction ──────────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                The gateway to eastern Sicily
                            </p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Sicily&rsquo;s busiest airport, with a volcano behind it
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                Catania Fontanarossa sits on the coast at the southern edge of the
                                city, with Mount Etna filling the skyline inland. Its operator, SAC,
                                recorded <strong className="text-navy">12,369,485 passengers</strong> and
                                81,003 aircraft movements in 2025 &mdash; a 0.19% increase on the
                                year before, and comfortably the largest traffic of any airport on
                                the island.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                Almost nobody flies here to stay in Catania. CTA is the practical
                                arrival point for four quite different parts of Sicily: the city and
                                its lava-rock coast, the volcano itself, the Ionian coast running
                                north to Taormina and Messina, and the golden baroque towns of the
                                Val di Noto to the south.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                A private transfer is worth arranging when your destination is an
                                address rather than a bus stop, when you are a group, when you are
                                carrying luggage up to a hill town, or when you are heading somewhere
                                the scheduled network does not go &mdash; which, as the atlas below
                                shows, is a shorter list here than at most Italian airports.
                            </p>
                        </div>

                        <div className="bg-[#F8F9FB] rounded-2xl p-8 border border-gray-100">
                            <div className="flex items-center gap-2.5 mb-6">
                                <Gauge className="w-5 h-5 text-gold" />
                                <p className="text-navy font-bold">Catania Fontanarossa at a glance</p>
                            </div>
                            <dl className="space-y-4 text-[0.93rem]">
                                {[
                                    ['Airport code', 'CTA'],
                                    ['Operator', 'SAC — Società Aeroporto Catania'],
                                    ['Passengers (2025)', '12,369,485'],
                                    ['Aircraft movements (2025)', '81,003'],
                                    ['Terminal A', 'Open 24 hours'],
                                    ['Terminal C', 'Opens with the flight schedule'],
                                    ['Terminal B', 'Under reconstruction since December 2025'],
                                ].map(([k, v]) => (
                                    <div key={k} className="flex justify-between gap-6 pb-3 border-b border-gray-200/70 last:border-0 last:pb-0">
                                        <dt className="text-gray-500">{k}</dt>
                                        <dd className="text-navy font-semibold text-right">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="text-gray-400 text-xs leading-relaxed mt-6">
                                Figures from SAC&rsquo;s Carta dei Servizi 2026, the airport
                                operator&rsquo;s own published service charter.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── C. Arrivals and pickup ───────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-3xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            Landing at CTA
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Six things that changed, or that guides still get wrong
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            All of this comes from the airport operator&rsquo;s own 2026 service
                            charter rather than from a travel guide &mdash; which matters here more
                            than usual, because two of the six changed in December 2025.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {arrivals.map((a) => {
                            const Icon = a.icon;
                            return (
                                <div key={a.title} className="bg-white rounded-xl p-7 border border-gray-100">
                                    <div className="w-11 h-11 rounded-lg bg-navy/5 flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5 text-navy" />
                                    </div>
                                    <h3 className="text-navy font-bold text-[1.05rem] leading-snug mb-3">{a.title}</h3>
                                    <p className="text-gray-600 text-[0.93rem] leading-relaxed">{a.body}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── D. SIGNATURE: the Eastern Sicily Route Atlas ─────────────── */}
            <section className="bg-navy">
                <div className="max-w-7xl mx-auto px-5 pt-20 md:pt-28 pb-10">
                    <div className="max-w-3xl">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            The eastern Sicily route atlas
                        </p>
                        <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four directions out of one terminal
                        </h2>
                        <p className="text-white/60 leading-relaxed">
                            Each region below notes which destinations appear on the scheduled
                            coach list printed in the airport&rsquo;s own charter. Where the coach
                            goes, this page says so &mdash; the point is to help you choose, not to
                            talk you out of the bus.
                        </p>
                    </div>
                </div>

                {atlas.map((region, i) => {
                    const Icon = region.icon;
                    const flip = i % 2 === 1;
                    return (
                        <div key={region.key} className={`${i % 2 === 0 ? 'bg-white/[0.03]' : ''} border-t border-white/[0.07]`}>
                            <div className="max-w-7xl mx-auto px-5 py-14 md:py-20">
                                <div className={`grid lg:grid-cols-2 gap-10 lg:gap-14 items-center ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                                    <div className={region.image2 ? 'grid grid-cols-5 gap-3' : ''}>
                                        <div className={`relative aspect-[4/3] lg:aspect-[3/2] rounded-2xl overflow-hidden ${region.image2 ? 'col-span-3' : ''}`}>
                                            <Image
                                                src={region.image}
                                                alt={region.alt}
                                                fill
                                                loading="lazy"
                                                className="object-cover"
                                                sizes="(max-width: 1024px) 100vw, 50vw"
                                            />
                                        </div>
                                        {region.image2 && (
                                            <div className="relative col-span-2 aspect-[4/3] lg:aspect-[3/2] rounded-2xl overflow-hidden">
                                                <Image
                                                    src={region.image2}
                                                    alt={region.alt2 ?? ''}
                                                    fill
                                                    loading="lazy"
                                                    className="object-cover"
                                                    sizes="(max-width: 1024px) 40vw, 20vw"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2.5 mb-3">
                                            <Icon className="w-4 h-4 text-gold" />
                                            <p className="text-gold text-xs font-bold uppercase tracking-[0.25em]">{region.bearing}</p>
                                        </div>
                                        <h3 className="text-white font-montserrat text-2xl md:text-3xl font-semibold mb-4">{region.region}</h3>
                                        <p className="text-white/60 leading-relaxed mb-8">{region.lede}</p>

                                        <ul className="space-y-4">
                                            {region.places.map((p) => (
                                                <li key={p.name} className="border-l-2 border-white/10 pl-5">
                                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-1.5">
                                                        {p.href ? (
                                                            <Link href={p.href} className="text-white font-semibold hover:text-gold transition inline-flex items-center gap-1">
                                                                {p.name}
                                                                <ChevronRight className="w-3.5 h-3.5 text-gold" />
                                                            </Link>
                                                        ) : (
                                                            <span className="text-white font-semibold">{p.name}</span>
                                                        )}
                                                        {p.onCoachList && (
                                                            <span className="inline-flex items-center gap-1 text-[0.65rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border bg-emerald-500/15 text-emerald-300 border-emerald-400/30">
                                                                <Bus className="w-2.5 h-2.5" />
                                                                On the coach list
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-white/50 text-[0.9rem] leading-relaxed">{p.note}</p>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                <div className="max-w-7xl mx-auto px-5 pb-20 md:pb-24 pt-10">
                    <p className="text-white/35 text-sm max-w-3xl leading-relaxed">
                        The coach list is reproduced from SAC&rsquo;s &ldquo;Carta dei Servizi
                        2026&rdquo;, which names Etna Trasporti, Segesta, Interbus and Sicilbus as
                        the operators connecting Fontanarossa to some twenty-seven towns. Timetables
                        and fares belong to those operators and are not reproduced here. No road
                        distance or journey time is published on this page, because no official
                        source states one.
                    </p>
                </div>
            </section>

            {/* ── E. Mount Etna ────────────────────────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-14 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                A transfer to Etna is not one journey
                            </p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Twelve different mayors control access to this mountain
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                This is the fact that makes Etna different from every other
                                destination on this page. The Parco dell&rsquo;Etna publishes the
                                ordinances that limit access to the summit area, and they are issued
                                not by the park but by the mayors of the comuni ringing the volcano
                                &mdash; <span className="text-navy font-medium">Adrano, Belpasso,
                                    Biancavilla, Bronte, Linguaglossa, Maletto, Milo, Nicolosi, Ragalna,
                                    Randazzo, Sant&rsquo;Alfio and Zafferana Etnea</span>.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                Each is issued in response to the volcanic risk conditions in force,
                                and each regulates free excursions up to a set altitude or permits
                                them only with a guide. Which means there is no single answer to
                                &ldquo;can I go up Etna&rdquo; &mdash; it depends on which side of
                                the mountain you approach from and what is in force that week.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                So: tell us the access point or the address, not just
                                &ldquo;Etna&rdquo;. We will take you there. What is open above it on
                                the day is decided by the ordinances and the mountain, and we will
                                not pretend otherwise.
                            </p>
                        </div>

                        <div className="space-y-5">
                            <div className="relative aspect-[3/2] rounded-2xl overflow-hidden">
                                <Image
                                    src={ETNA_IMAGE}
                                    alt={ETNA_ALT}
                                    fill
                                    loading="lazy"
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>

                            <div className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
                                <div className="flex items-center gap-2.5 mb-4">
                                    <Mountain className="w-4 h-4 text-gold" />
                                    <h3 className="text-navy font-bold">What the operators actually publish</h3>
                                </div>
                                <ul className="space-y-3 text-gray-600 text-[0.93rem] leading-relaxed">
                                    <li><strong className="text-navy">The cable car.</strong> Its operator describes it as the volcano&rsquo;s sole cable car, ascending from 1,920 m to 2,500 m, with a 4x4 bus in summer and a tracked vehicle in winter continuing higher.</li>
                                    <li><strong className="text-navy">Nicolosi.</strong> The seat of the Parco dell&rsquo;Etna, on the southern side, and a common base for accommodation on the mountain.</li>
                                    <li><strong className="text-navy">No airport coach.</strong> Not one Etna destination appears on the scheduled coach list in the airport&rsquo;s charter.</li>
                                </ul>
                                <p className="text-gray-400 text-xs leading-relaxed mt-5">
                                    A transfer takes you to a place. It is not a guided excursion, and
                                    it does not include entry to anything above the road.
                                </p>
                            </div>

                            <Link
                                href="/route/catania-airport-to-mount-etna-taxi"
                                className="inline-flex items-center gap-2 text-navy font-bold hover:text-gold transition"
                            >
                                See the Catania Airport to Mount Etna transfer
                                <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── F. Public transport vs private transfer ──────────────────── */}
            <section className="bg-[#F8F9FB] py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-3xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            An honest comparison
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Four ways out of the airport, and what each is good for
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            We sell one of these. That is not a reason to misrepresent the other
                            three, so each gets its strengths and its limits. No fares appear here
                            &mdash; ours are quoted per journey, and the others belong to their
                            operators.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                        {comparison.map((c) => {
                            const Icon = c.icon;
                            return (
                                <div key={c.mode} className="bg-white rounded-xl p-7 border border-gray-100">
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                                            <Icon className="w-5 h-5 text-gold" />
                                        </div>
                                        <h3 className="text-navy font-bold text-lg">{c.mode}</h3>
                                    </div>
                                    <p className="text-gray-600 text-[0.93rem] leading-relaxed mb-4">{c.good}</p>
                                    <div className="flex gap-2.5 pt-4 border-t border-gray-100">
                                        <AlertCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                                        <p className="text-gray-500 text-[0.88rem] leading-relaxed">{c.limit}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── G. Waiting, delays, disruption ───────────────────────────── */}
            <section className="bg-navy py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="grid lg:grid-cols-2 gap-14">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                Delays and waiting
                            </p>
                            <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                Sixty minutes, or thirty &mdash; it depends on your flight
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-6">
                                Most transfer pages round this to &ldquo;60 minutes&rdquo;. Our
                                published terms do not, and the distinction matters at Catania,
                                which carries a great deal of domestic traffic from Rome and Milan.
                            </p>

                            <div className="rounded-xl border border-white/10 overflow-hidden mb-6">
                                {[
                                    ['International flight arrivals', '60 minutes from actual landing'],
                                    ['Domestic flight arrivals', '30 minutes from actual landing'],
                                    ['Train station pickups', '60 minutes from train arrival'],
                                    ['Hotel or address pickups', '15 minutes from scheduled time'],
                                ].map(([k, v], i) => (
                                    <div key={k} className={`flex flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-4 ${i % 2 === 0 ? 'bg-white/[0.04]' : ''} ${i > 0 ? 'border-t border-white/[0.07]' : ''}`}>
                                        <span className="text-white/70 text-[0.93rem]">{k}</span>
                                        <span className="text-white font-semibold text-[0.93rem]">{v}</span>
                                    </div>
                                ))}
                            </div>

                            <p className="text-white/60 leading-relaxed mb-4">
                                Flights are tracked and the pickup time adjusts to the actual landing
                                at no charge. Additional waiting beyond the complimentary period is
                                set out in your quotation and agreed in advance &mdash; it is never
                                charged without your agreement.
                            </p>
                            <div className="bg-amber-500/10 border border-amber-400/25 rounded-xl p-5">
                                <div className="flex gap-3">
                                    <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                                    <p className="text-white/70 text-[0.92rem] leading-relaxed">
                                        <strong className="text-amber-200">The no-show rule.</strong> If
                                        you have not appeared or made contact within the applicable
                                        waiting period, the driver may leave, and the booking is treated
                                        as a no-show with the full fare charged. Save your
                                        driver&rsquo;s number and message us if you are held up.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                When the volcano closes the airport
                            </p>
                            <h2 className="text-white font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-6">
                                What we can do, and what we cannot
                            </h2>
                            <p className="text-white/60 leading-relaxed mb-5">
                                Ash from Etna disrupted Catania repeatedly during 2026, with flights
                                suspended or diverted on several separate occasions. This is a real
                                operational risk at this airport in a way it is not anywhere else in
                                Italy, and it is worth planning around rather than being surprised by.
                            </p>
                            <p className="text-white/60 leading-relaxed mb-8">
                                The decisions are not ours, and they are not the airport&rsquo;s
                                alone. INGV&rsquo;s Osservatorio Etneo in Catania publishes the
                                volcanic activity bulletins and the VONA notices that describe the
                                hazard; what actually happens to flights depends on where the ash
                                goes and on the restrictions that follow.
                            </p>

                            <div className="space-y-4">
                                {[
                                    { icon: PlaneLanding, t: 'We track your flight', b: 'If your arrival moves, the pickup is re-timed against the actual landing rather than the schedule on your ticket.' },
                                    { icon: MessageCircle, t: 'A diversion needs a conversation', b: 'If you are put down at another airport, contact us. A revised arrangement has to be agreed and confirmed — we cannot promise it will simply happen.' },
                                    { icon: AlertCircle, t: 'We cannot prevent a closure', b: 'Nor monitor the volcano, nor resolve a cancelled flight. Check your flight status with your airline before travelling to the airport.' },
                                ].map((x) => {
                                    const Icon = x.icon;
                                    return (
                                        <div key={x.t} className="bg-white/[0.04] border border-white/10 rounded-xl p-5 flex gap-4">
                                            <Icon className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                            <div>
                                                <h3 className="text-white font-bold text-[0.98rem] mb-1.5">{x.t}</h3>
                                                <p className="text-white/55 text-[0.9rem] leading-relaxed">{x.b}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── H. Quotation, payment, vehicles ──────────────────────────── */}
            <section className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5">
                    <div className="max-w-3xl mb-14">
                        <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                            How a quote works
                        </p>
                        <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                            Quoted per journey, fixed on acceptance
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            There is no price list on this page and no starting fare, because the
                            cost depends on the route, the party and the hour. What follows is what
                            our published terms actually commit to.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
                        {[
                            { icon: FileText, t: 'You send the details', b: 'Flight number, date and time, pickup and destination addresses, passengers, luggage and any extra stops. An enquiry is not yet a booking.' },
                            { icon: CreditCard, t: 'We quote the journey', b: 'Individually, in writing. Accepting the quote fixes the price for that journey — tolls, road charges, fuel, parking and complimentary waiting all included.' },
                            { icon: ShieldCheck, t: 'Nothing is added later', b: 'No additional charge is applied at the end of the journey without prior agreement. Holiday and 22:00–06:00 surcharges, where they apply, are disclosed when you are quoted.' },
                            { icon: Users, t: 'You pay how you prefer', b: 'Cash to the driver on the day is the standard default. Visa and Mastercard are taken by secure online payment link, and bank transfer is available for pre-approved advance bookings.' },
                        ].map((x) => {
                            const Icon = x.icon;
                            return (
                                <div key={x.t} className="bg-[#F8F9FB] rounded-xl p-7 border border-gray-100">
                                    <Icon className="w-5 h-5 text-gold mb-4" />
                                    <h3 className="text-navy font-bold text-[1rem] mb-2.5">{x.t}</h3>
                                    <p className="text-gray-600 text-[0.9rem] leading-relaxed">{x.b}</p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="bg-navy rounded-2xl p-8 md:p-10">
                        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
                            <div>
                                <div className="flex items-center gap-2.5 mb-4">
                                    <Luggage className="w-4 h-4 text-gold" />
                                    <p className="text-gold text-xs font-bold uppercase tracking-[0.25em]">Choosing a vehicle</p>
                                </div>
                                <h3 className="text-white font-montserrat text-2xl font-semibold mb-4">
                                    Tell us the party, not the car
                                </h3>
                                <p className="text-white/60 leading-relaxed">
                                    We do not publish a fleet list, seat counts or vehicle brands on
                                    this page. What determines the right vehicle is your side of it.
                                </p>
                            </div>
                            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-white/70 text-[0.93rem]">
                                {[
                                    'How many passengers are travelling',
                                    'How many bags, and how large',
                                    'Whether you are one group or several',
                                    'Child seats or accessibility needs',
                                    'Comfort level you want for a long run',
                                    'What is available for your date and time',
                                ].map((x) => (
                                    <li key={x} className="flex gap-2.5">
                                        <ChevronRight className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                                        {x}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── I. Quote ─────────────────────────────────────────────────── */}
            <section id="catania-quote" className="bg-[#F8F9FB] py-20 md:py-28 scroll-mt-24">
                <div className="max-w-6xl mx-auto px-5">
                    <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
                        <div>
                            <p className="text-gold text-xs font-bold uppercase tracking-[0.35em] mb-4">
                                Request a quote
                            </p>
                            <h2 className="text-navy font-montserrat text-3xl md:text-4xl font-semibold leading-tight mb-5">
                                Name the destination precisely
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                &ldquo;Taormina&rdquo; and &ldquo;Giardini Naxos&rdquo; are different
                                places. So are &ldquo;Syracuse&rdquo; and &ldquo;Ortigia&rdquo;. And
                                &ldquo;Etna&rdquo; on its own is not a destination at all. The more
                                exact the address, the more useful the quote.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                Send the flight number too &mdash; it is what lets us track the
                                arrival and re-time the pickup if the landing moves.
                            </p>
                            <div className="bg-white rounded-xl p-6 border border-gray-100">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <Clock className="w-4 h-4 text-gold" />
                                    <p className="text-navy font-bold text-[0.95rem]">What to include</p>
                                </div>
                                <p className="text-gray-600 text-[0.9rem] leading-relaxed">
                                    Flight number · arrival or departure date and time · pickup
                                    address · destination address · number of passengers · how much
                                    luggage · any additional stops.
                                </p>
                            </div>
                        </div>
                        <BookingForm sourceName="Catania Fontanarossa Airport Page" />
                    </div>
                </div>
            </section>

            {/* ── J. FAQs ──────────────────────────────────────────────────── */}
            <FAQSection
                faqs={faqs}
                title="Catania Airport Transfers — Frequently Asked Questions"
                badge="Catania Airport questions"
            />

            {/* ── Related ──────────────────────────────────────────────────── */}
            <section className="bg-[#F8F9FB] py-20">
                <div className="max-w-6xl mx-auto px-5">
                    <h2 className="text-navy font-montserrat text-2xl md:text-3xl font-semibold mb-3">Related pages</h2>
                    <p className="text-gray-600 mb-10 max-w-2xl">
                        The individual journeys, the destinations themselves, and the guides that
                        answer the questions an airport page should not try to settle on its own.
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
