import Link from 'next/link';
import { Car, Train, Check, X, ArrowRight } from 'lucide-react';

/**
 * In-article booking box for the /distance and /it/distance pages.
 *
 * Why this exists: the distance pages rank at an average position of 8.9 —
 * better than anything else on the site — and convert at 0.07% CTR against a
 * site average of 0.47%. The rankings are already won; the pages simply never
 * ask for the booking.
 *
 * Two rules drive the design:
 *
 *  1. The PRIMARY call to action links to the matching route page, never to
 *     the booking form. The form will never rank, so linking there spends the
 *     distance page's ranking strength on a page that cannot use it. Linking
 *     to the route page feeds the commercial page we want on page one, with an
 *     anchor that names the journey.
 *
 *  2. The comparison table is the point of the box. Google answers "how far is
 *     X from Y" directly in the results, so a page that only repeats the
 *     number gives nobody a reason to click. A train-versus-car comparison is
 *     the one thing the answer box cannot show.
 *
 * `routeHref` is passed in rather than derived from a slug: the Italian route
 * pages use their own slugs, so building "/it/route/{englishSlug}" would 404.
 *
 * `fromPrice` is optional by design. Only populate it for pairs whose starting
 * rate the owner has confirmed; pages without one still get the comparison and
 * the call to action. Never estimate a fare to fill the slot, and never render
 * it without the "from" prefix — published rates are starting rates, not fixed
 * prices. Do not add 24/7, luggage assistance or a star rating here.
 */
export interface DistanceBookingBoxProps {
    origin: string;
    dest: string;
    /** Full href of the matching route page, e.g. "/route/milan-to-turin-taxi". */
    routeHref: string;
    /** Anchor text. Falls back to a generated "<origin> to <dest>" phrase. */
    routeLabel?: string;
    /** Href of the booking form. */
    quoteHref?: string;
    /** e.g. "2h 40m" — shown in the comparison row. */
    drivingDuration?: string;
    /** e.g. "1h 55m" — the train row is omitted when absent. */
    trainDuration?: string;
    /** e.g. "~230 km" */
    drivingDistance?: string;
    /** Owner-confirmed starting rate only, e.g. "€90". Omit if unconfirmed. */
    fromPrice?: string;
    /** Capacity the price covers, e.g. "up to 3 passengers". */
    fromPriceNote?: string;
    /** Defaults to English. */
    lang?: 'en' | 'it';
}

const COPY = {
    en: {
        badge: 'Travelling this route?',
        heading: (o: string, d: string) => `${o} to ${d} by private car`,
        lead: (dist?: string, dur?: string) =>
            `A private transfer runs door to door${dist ? ` across the ${dist}` : ''}${
                dur ? ` in about ${dur}` : ''
            } — no changes, no luggage limits to work around, and the car leaves when you do.`,
        option: 'Option',
        journeyTime: 'Journey time',
        doorToDoor: 'Door to door',
        transfer: 'Private transfer',
        train: 'Train',
        yes: 'Yes',
        stationToStation: 'Station to station',
        trainNote:
            'Train times are station to station and exclude getting to the departure station, and onward from the arrival station with luggage.',
        from: 'from',
        perVehicle: 'per vehicle',
        secondary: 'Get your price',
        anchor: (o: string, d: string) => `${o} to ${d} private transfer`,
    },
    it: {
        badge: 'Devi fare questo percorso?',
        heading: (o: string, d: string) => `Da ${o} a ${d} con auto privata`,
        lead: (dist?: string, dur?: string) =>
            `Un transfer privato ti porta porta a porta${dist ? ` lungo i ${dist}` : ''}${
                dur ? ` in circa ${dur}` : ''
            }: nessun cambio, nessun limite di bagagli e si parte quando vuoi tu.`,
        option: 'Opzione',
        journeyTime: 'Durata',
        doorToDoor: 'Porta a porta',
        transfer: 'Transfer privato',
        train: 'Treno',
        yes: 'Sì',
        stationToStation: 'Da stazione a stazione',
        trainNote:
            'I tempi del treno sono da stazione a stazione e non includono il tragitto per raggiungere la stazione di partenza, né quello dalla stazione di arrivo con i bagagli.',
        from: 'da',
        perVehicle: 'per veicolo',
        secondary: 'Richiedi il prezzo',
        anchor: (o: string, d: string) => `Transfer privato da ${o} a ${d}`,
    },
} as const;

export default function DistanceBookingBox({
    origin,
    dest,
    routeHref,
    routeLabel,
    quoteHref = '/book-now',
    drivingDuration,
    trainDuration,
    drivingDistance,
    fromPrice,
    fromPriceNote,
    lang = 'en',
}: DistanceBookingBoxProps) {
    const t = COPY[lang];
    const anchor = routeLabel ?? t.anchor(origin, dest);

    return (
        <aside className="my-12 rounded-[2rem] border border-gray-200 bg-[#F8F9FB] overflow-hidden font-inter not-prose">
            <div className="p-7 md:p-9">
                <p className="text-gold text-xs font-bold uppercase tracking-[0.3em] mb-3">
                    {t.badge}
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-navy leading-tight mb-2">
                    {t.heading(origin, dest)}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                    {t.lead(drivingDistance, drivingDuration)}
                </p>

                {/* ── Comparison: the content Google's answer box cannot show ── */}
                <div className="mt-7 rounded-2xl border border-gray-200 bg-white overflow-hidden">
                    <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2 px-5 py-3 bg-navy/5 text-[11px] font-bold uppercase tracking-wider text-navy/70">
                        <span>{t.option}</span>
                        <span>{t.journeyTime}</span>
                        <span>{t.doorToDoor}</span>
                    </div>

                    <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2 px-5 py-4 items-center border-t border-gray-100">
                        <span className="flex items-center gap-2.5 font-semibold text-navy text-sm">
                            <Car className="w-4 h-4 text-gold shrink-0" />
                            {t.transfer}
                        </span>
                        <span className="text-gray-700 text-sm">{drivingDuration ?? '—'}</span>
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-green-700">
                            <Check className="w-4 h-4 shrink-0" />
                            {t.yes}
                        </span>
                    </div>

                    {trainDuration && (
                        <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2 px-5 py-4 items-center border-t border-gray-100">
                            <span className="flex items-center gap-2.5 font-semibold text-navy text-sm">
                                <Train className="w-4 h-4 text-gray-400 shrink-0" />
                                {t.train}
                            </span>
                            <span className="text-gray-700 text-sm">{trainDuration}</span>
                            <span className="flex items-center gap-1.5 text-sm font-semibold text-gray-500">
                                <X className="w-4 h-4 shrink-0" />
                                {t.stationToStation}
                            </span>
                        </div>
                    )}
                </div>

                {trainDuration && (
                    <p className="text-gray-500 text-xs leading-relaxed mt-3">{t.trainNote}</p>
                )}

                {/* ── Price, only where the starting rate is confirmed ── */}
                {fromPrice && (
                    <div className="mt-6 flex items-baseline gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-gray-500">{t.transfer}</span>
                        <span className="text-sm font-semibold text-gray-500">{t.from}</span>
                        <span className="text-3xl font-extrabold text-navy">{fromPrice}</span>
                        <span className="text-sm text-gray-500">
                            {t.perVehicle}
                            {fromPriceNote ? `, ${fromPriceNote}` : ''}
                        </span>
                    </div>
                )}

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                    {/* PRIMARY — the route page, not the booking form. See above. */}
                    <Link
                        href={routeHref}
                        className="inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold px-7 py-4 rounded-full hover:bg-navy hover:text-white transition-all text-sm"
                    >
                        {anchor}
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                        href={quoteHref}
                        className="inline-flex items-center justify-center gap-2 bg-white border border-gray-300 text-navy font-bold px-7 py-4 rounded-full hover:border-navy transition-all text-sm"
                    >
                        {t.secondary}
                    </Link>
                </div>
            </div>
        </aside>
    );
}
