import { notFound } from 'next/navigation';
import { routes, cities } from '@/lib/page-data';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import ServiceSchema from '@/components/ServiceSchema';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import Link from 'next/link';
import { MapPin, Clock, ChevronRight, MessageCircle, CheckCircle, Euro, Car, ShieldCheck } from 'lucide-react';
import { relatedRoutesFor, dayTripsForPlace } from '@/lib/related-routes';

const STANDARD_VEHICLES: { name: string; desc: string }[] = [
    { name: 'Sedan', desc: '1–3 passengers · comfortable saloon car' },
    { name: 'Executive Sedan', desc: 'Business-class comfort (Mercedes E-Class or similar)' },
    { name: 'Minivan', desc: 'up to 7 passengers with luggage' },
    { name: 'Mercedes V-Class', desc: 'Premium van for groups & families' },
];

/** Returns a /city/{slug} href only if that city page exists; else null. */
function cityServiceHref(name: string): string | null {
    const slug = name.toLowerCase().trim().replace(/\s+/g, '-');
    return cities.some((c) => c.slug === slug) ? `/city/${slug}` : null;
}

export async function generateStaticParams() {
    return routes.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const route = routes.find((r) => r.slug === slug);
    if (!route) return {};

    const description = route.metaDescription
        || `Book a private taxi from ${route.from} to ${route.to}. Distance: ${route.distance}, duration: ${route.duration}. Professional English-speaking drivers, door-to-door service. Request a quote today.`;
    const languages: Record<string, string> | undefined = route.itSlug
        ? { 'it-IT': `/it/route/${route.itSlug}`, 'en': `/route/${slug}`, 'x-default': `/route/${slug}` }
        : undefined;
    return {
        // `absolute` skips the layout's "%s | Italy Taxi Service" template, so a
        // route that sets seoTitleAbsolute controls its whole <title>.
        title: route.seoTitleAbsolute
            ? { absolute: route.seoTitleAbsolute }
            : (route.metaTitle || `${route.title} | Private Transfer Italy`),
        description,
        alternates: {
            canonical: `/route/${slug}`,
            ...(languages ? { languages } : {}),
        },
        openGraph: {
            title: `${route.title} | Italy Taxi Service`,
            description,
            images: [{ url: route.hero_image, alt: route.imageAlt || route.title }],
        },
    };
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const route = routes.find((r) => r.slug === slug);

    if (!route) notFound();

    return (
        <main className="font-inter bg-white text-navy-rich">
            <ServiceSchema
                name={route.title}
                description={route.description}
                url={`https://www.italytaxiservice.com/route/${slug}`}
                image={route.hero_image}
            />
            <Navbar />

            <PageHero
                titleTop={`${route.from} to`}
                titleBottom={`${route.to} Transfer`}
                description={`Private door-to-door taxi from ${route.from} to ${route.to}. ${route.distance} · ${route.duration} · Professional drivers`}
                backgroundImage={route.hero_image}
                buttonText={`Book ${route.from} to ${route.to} Taxi`}
                breadcrumbs={[
                    { name: 'Routes', item: '/services/city-to-city' },
                    { name: `${route.from} to ${route.to}`, item: `/route/${slug}` }
                ]}
            />

            {/* Route Overview */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        <div>
                            <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">Private Transfer</p>
                            <h2 className="text-3xl md:text-5xl font-bold text-navy mb-8 leading-tight">
                                {route.from} to {route.to} Taxi
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-10">{route.description}</p>

                            {/* Route Stats */}
                            <div className={`grid ${route.price ? 'grid-cols-3' : 'grid-cols-2'} gap-4 mb-10`}>
                                <div className="bg-[#F8F9FA] p-6 rounded-2xl text-center">
                                    <MapPin className="w-6 h-6 text-gold mx-auto mb-2" />
                                    <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Distance</p>
                                    <p className="text-navy font-extrabold text-lg">{route.distance}</p>
                                </div>
                                <div className="bg-[#F8F9FA] p-6 rounded-2xl text-center">
                                    <Clock className="w-6 h-6 text-gold mx-auto mb-2" />
                                    <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Duration</p>
                                    <p className="text-navy font-extrabold text-lg">{route.duration}</p>
                                </div>
                                {route.price && (
                                    <div className="bg-[#F8F9FA] p-6 rounded-2xl text-center">
                                        <Euro className="w-6 h-6 text-gold mx-auto mb-2" />
                                        <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">From</p>
                                        <p className="text-navy font-extrabold text-lg">{route.price}</p>
                                    </div>
                                )}
                            </div>

                            {/* Highlights */}
                            <h2 className="text-2xl font-bold text-navy mb-6">What&apos;s Included</h2>
                            <ul className="space-y-3 mb-10">
                                {route.highlights.map((highlight, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                                        <span className="text-gray-700 font-medium">{highlight}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Booking Form */}
                        <div className="bg-[#0F1C2E] p-10 rounded-[3rem] shadow-2xl">
                            <h2 className="text-2xl font-bold text-white mb-2">Book This Transfer</h2>
                            <p className="text-gray-400 text-sm mb-8">Fixed quote before you travel · Professional drivers · Free cancellation</p>
                            <BookingForm sourceName="Route Page" />
                            <div className="mt-8 flex flex-col items-center gap-4">
                                <p className="text-gray-400 text-xs text-center">Questions? Message us and we will come back to you</p>
                                <a
                                    href="https://wa.me/923148932631"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-[#25D366] text-white font-bold py-3 px-6 rounded-xl hover:bg-[#128C7E] transition-colors w-full justify-center"
                                >
                                    <MessageCircle className="w-5 h-5" />
                                    WhatsApp Support
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Rich long-form content (only for routes that provide sections) */}
            {route.sections && route.sections.length > 0 && (
                <section className="pb-8 bg-white">
                    <div className="container mx-auto px-6 max-w-4xl">
                        {route.sections.map((sec, i) => (
                            <div key={i} className="mb-8">
                                <h2 className="text-2xl font-bold text-navy mb-4">{sec.h2}</h2>
                                {sec.p.map((para, j) => (
                                    <p key={j} className="text-gray-700 leading-relaxed mb-4">{para}</p>
                                ))}
                            </div>
                        ))}

                        {route.vehicleOptions && (
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-navy mb-4">Vehicle Options</h2>
                                <ul className="grid sm:grid-cols-2 gap-3">
                                    {STANDARD_VEHICLES.map((v, i) => (
                                        <li key={i} className="flex items-start gap-2 text-gray-700">
                                            <Car className="w-4 h-4 text-gold mt-1 shrink-0" />
                                            <span><strong>{v.name}</strong> — {v.desc}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="bg-[#0F1C2E] text-white rounded-2xl p-6 grid sm:grid-cols-2 gap-3 text-sm">
                            {/* Accuracy pass 2026-12-02, applied across all 131 pages on this
                                template. Removed: "Fixed price — agreed before you travel" (the
                                owner publishes starting rates as "from €X" and has asked that they
                                never be called fixed) and "24/7 availability" (confirmed FALSE —
                                availability depends on availability). Retained: English-speaking
                                drivers and the Mercedes models in STANDARD_VEHICLES above, both
                                confirmed TRUE by the owner on 2026-12-01. "Meet & greet with name
                                sign" softened to the arrangement itself, which is what is
                                confirmed. Waiting wording now matches Terms §5. */}
                            {['Price agreed in writing before you travel', 'Real-time flight monitoring', 'Meet & greet at arrivals', 'Professional English-speaking drivers', 'Early and late journeys on request', 'Complimentary waiting after landing', 'Clean, modern vehicles', 'Quote confirmed before you book'].map((s, i) => (
                                <p key={i} className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-gold shrink-0" /> {s}</p>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Curated hub-and-spoke links (airport/city/region/sibling routes) — only for routes that provide them */}
            {route.relatedLinks && route.relatedLinks.length > 0 && (
                <section className="py-16 bg-white border-b border-gray-100">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <h2 className="text-2xl font-bold text-navy mb-6">Related Pages</h2>
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {route.relatedLinks.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.href}
                                    className="flex items-center gap-2 p-4 bg-[#F8F9FA] rounded-xl text-gray-700 hover:text-gold hover:bg-white hover:shadow-md border border-transparent hover:border-gold/30 transition-all font-medium text-sm"
                                >
                                    <ChevronRight className="w-4 h-4 text-gold shrink-0" /> {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <FAQSection faqs={route.faqs} title={`${route.from} to ${route.to} Transfer — FAQ`} />

            {/* Internal linking: related routes (return journey, same origin,
                same destination, onward). The selection rotates per page so
                every route is linked from several siblings, instead of the
                same first six routes appearing on every route page. */}
            <section className="py-16 bg-[#F8F9FA] border-y border-gray-100">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="text-center mb-10">
                        <p className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-3">More Transfers</p>
                        <h2 className="text-3xl font-bold text-navy">Related Transfers from {route.from} and {route.to}</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {relatedRoutesFor(route)
                            .map((r, idx) => (
                                <Link
                                    key={idx}
                                    href={`/route/${r.slug}`}
                                    className="block p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-gold hover:shadow-md transition-all group"
                                >
                                    <p className="font-bold text-navy group-hover:text-gold transition-colors text-sm">{r.from} → {r.to}</p>
                                    <p className="text-xs text-gray-400 mt-1">{r.distance} · {r.duration}</p>
                                </Link>
                            ))}
                    </div>
                    <div className="text-center mt-8">
                        <Link href="/services/city-to-city" className="inline-flex items-center text-gold hover:text-navy font-bold tracking-widest uppercase text-sm border-b-2 border-gold/30 hover:border-navy transition-all pb-1">
                            View All City-to-City Transfers <ChevronRight className="w-4 h-4 ml-1" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Internal Links: City + Service Pages */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-xl font-bold text-navy mb-6">Taxi Services in {route.from}</h3>
                            <ul className="space-y-3">
                                {cityServiceHref(route.from) && (
                                    <li>
                                        <Link href={cityServiceHref(route.from)!} className="flex items-center gap-2 text-gray-700 hover:text-gold transition-colors font-medium">
                                            <ChevronRight className="w-4 h-4 text-gold" /> {route.from} Taxi Service
                                        </Link>
                                    </li>
                                )}
                                {dayTripsForPlace(route.from).slice(0, 2).map((t) => (
                                    <li key={t.slugEn}>
                                        <Link href={`/day-trips/${t.slugEn}`} className="flex items-center gap-2 text-gray-700 hover:text-gold transition-colors font-medium">
                                            <ChevronRight className="w-4 h-4 text-gold" /> {t.from} to {t.to} Day Trip
                                        </Link>
                                    </li>
                                ))}
                                <li>
                                    <Link href="/services/airport-transfers" className="flex items-center gap-2 text-gray-700 hover:text-gold transition-colors font-medium">
                                        <ChevronRight className="w-4 h-4 text-gold" /> Airport Transfers in Italy
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/city-to-city" className="flex items-center gap-2 text-gray-700 hover:text-gold transition-colors font-medium">
                                        <ChevronRight className="w-4 h-4 text-gold" /> City-to-City Transfers
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/private-tours" className="flex items-center gap-2 text-gray-700 hover:text-gold transition-colors font-medium">
                                        <ChevronRight className="w-4 h-4 text-gold" /> Private Sightseeing Tours
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-navy mb-6">Taxi Services in {route.to}</h3>
                            <ul className="space-y-3">
                                {cityServiceHref(route.to) && (
                                    <li>
                                        <Link href={cityServiceHref(route.to)!} className="flex items-center gap-2 text-gray-700 hover:text-gold transition-colors font-medium">
                                            <ChevronRight className="w-4 h-4 text-gold" /> {route.to} Taxi Service
                                        </Link>
                                    </li>
                                )}
                                {dayTripsForPlace(route.to).filter((t) => !dayTripsForPlace(route.from).slice(0, 2).includes(t)).slice(0, 2).map((t) => (
                                    <li key={t.slugEn}>
                                        <Link href={`/day-trips/${t.slugEn}`} className="flex items-center gap-2 text-gray-700 hover:text-gold transition-colors font-medium">
                                            <ChevronRight className="w-4 h-4 text-gold" /> {t.from} to {t.to} Day Trip
                                        </Link>
                                    </li>
                                ))}
                                <li>
                                    <Link href="/services/hotel-transfers" className="flex items-center gap-2 text-gray-700 hover:text-gold transition-colors font-medium">
                                        <ChevronRight className="w-4 h-4 text-gold" /> Hotel Transfer Service
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/services/hourly-taxi" className="flex items-center gap-2 text-gray-700 hover:text-gold transition-colors font-medium">
                                        <ChevronRight className="w-4 h-4 text-gold" /> Hourly Taxi Service
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/book-now" className="flex items-center gap-2 text-gold hover:text-navy transition-colors font-bold">
                                        <ChevronRight className="w-4 h-4" /> Book Your Transfer Now
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
