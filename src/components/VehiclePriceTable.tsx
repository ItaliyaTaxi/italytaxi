import Image from 'next/image';
import { Car, Users, Briefcase, Check } from 'lucide-react';
import TaxiButton from '@/components/TaxiButton';

/**
 * Starting rates per vehicle, shown above the fold on a booking page.
 *
 * Built because every competitor ranking above us for airport-transfer
 * searches (Welcome Pickups, Transfeero, Kiwitaxi, Suntransfers, Blue Keys)
 * puts a number on the page and we did not. A searcher comparing four tabs
 * clicks the one showing a price.
 *
 * CLAIM RULES — these are owner-confirmed and must not be relaxed:
 *   - Always "from €X", never a bare "€X" and never "fixed".
 *     Published rates are STARTING rates, not a tariff.
 *   - Do not add "24/7", "round-the-clock" or luggage assistance.
 *   - Do not state a review score or star rating here. Real reviews live on
 *     Trustpilot and are not transcribed into page code.
 *
 * `image` is optional by design. Until real photographs of the fleet exist,
 * tiers render a clean icon treatment; supplying `image` later swaps in the
 * photo with no other change. Do not point it at a stock or search-engine
 * image: those are third-party copyright and misrepresent the fleet.
 */
export interface VehicleTier {
    /** e.g. "Sedan" */
    tier: string;
    /** e.g. "Mercedes E-Class, BMW 5 Series or similar" — fleet brands are owner-confirmed */
    examples?: string;
    passengers: string;
    bags: string;
    /** Starting rate WITHOUT the "from" prefix, e.g. "€90" */
    from: string;
    /** Optional real photograph of the vehicle. Omit until one exists. */
    image?: string;
    imageAlt?: string;
    popular?: boolean;
}

export interface VehiclePriceTableProps {
    /** e.g. "Malpensa Airport to central Milan" */
    routeLabel: string;
    vehicles: VehicleTier[];
    /** Sentence under the heading. Keep it factual. */
    intro?: string;
    /** Small print under the table. */
    note?: string;
    heading?: string;
}

export default function VehiclePriceTable({
    routeLabel,
    vehicles,
    intro,
    note,
    heading,
}: VehiclePriceTableProps) {
    return (
        <section className="py-20 bg-white font-inter" id="prices">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-4">
                    <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">
                        Prices
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-navy">
                        {heading ?? `${routeLabel} — starting rates`}
                    </h2>
                </div>

                {intro && (
                    <p className="text-gray-600 text-lg leading-relaxed text-center max-w-3xl mx-auto mb-12">
                        {intro}
                    </p>
                )}

                <div className="grid md:grid-cols-3 gap-6">
                    {vehicles.map((v, i) => (
                        <div
                            key={i}
                            className={`rounded-[2rem] border bg-white shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col ${
                                v.popular ? 'border-gold shadow-gold/10' : 'border-gray-100'
                            }`}
                        >
                            {v.image ? (
                                <div className="relative w-full h-44 bg-gray-50">
                                    <Image
                                        src={v.image}
                                        alt={v.imageAlt ?? v.tier}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="w-full h-44 bg-navy/5 flex items-center justify-center border-b border-gray-100">
                                    <Car className="w-16 h-16 text-gold/70" strokeWidth={1.25} />
                                </div>
                            )}

                            <div className="p-8 flex flex-col flex-1">
                                {v.popular && (
                                    <span className="self-start mb-3 text-[10px] font-bold uppercase tracking-widest bg-gold text-navy px-3 py-1 rounded-full">
                                        Most booked
                                    </span>
                                )}

                                <h3 className="text-xl font-bold text-navy">{v.tier}</h3>
                                {v.examples && (
                                    <p className="text-gray-500 text-sm mt-1">{v.examples}</p>
                                )}

                                <div className="mt-6 mb-6">
                                    <span className="text-sm font-semibold text-gray-500 align-top">
                                        from{' '}
                                    </span>
                                    <span className="text-4xl font-extrabold text-navy">
                                        {v.from}
                                    </span>
                                    <p className="text-gray-500 text-xs mt-1 font-semibold uppercase tracking-wider">
                                        per vehicle, not per person
                                    </p>
                                </div>

                                <ul className="space-y-3 text-sm text-gray-600 mb-8">
                                    <li className="flex items-center gap-3">
                                        <Users className="w-4 h-4 text-gold shrink-0" />
                                        {v.passengers}
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <Briefcase className="w-4 h-4 text-gold shrink-0" />
                                        {v.bags}
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <Check className="w-4 h-4 text-gold shrink-0" />
                                        Tolls, fuel and parking included
                                    </li>
                                </ul>

                                <div className="mt-auto">
                                    <TaxiButton href="/book-now" className="w-full justify-center">
                                        Get your price
                                    </TaxiButton>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {note && (
                    <p className="text-gray-500 text-sm leading-relaxed text-center max-w-3xl mx-auto mt-10">
                        {note}
                    </p>
                )}
            </div>
        </section>
    );
}
