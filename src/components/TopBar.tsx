import Link from 'next/link';
import { Mail, ShieldCheck, Clock } from 'lucide-react';

/**
 * TopBar — the dark strip above the navbar.
 *
 * Positioning note: NavbarContent is `fixed w-full z-50` with no explicit
 * `top`, so it sits at the very top of the viewport. This bar is fixed at
 * top-0 above it, and the nav is given a matching `top-8 md:top-9` so the two
 * stack instead of overlapping. If the bar's height changes, the nav's `top`
 * must change with it — they are deliberately the same two values.
 *
 * Height is kept small (32px mobile / 36px desktop) because the hero sits
 * directly beneath it and vertical space above the fold is what converts.
 *
 * Background is the brand navy at full opacity rather than the nav's
 * transparent-until-scrolled treatment, so the text stays legible over the
 * hero image at every scroll position — which is the point of the bar.
 *
 * No phone number appears here: none is published anywhere in the codebase,
 * and inventing one would be worse than omitting it.
 */
export default function TopBar() {
    return (
        <div className="fixed top-0 left-0 w-full z-[55] bg-[#0B1626] border-b border-white/10">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="h-8 md:h-9 flex items-center justify-between gap-4 text-[0.68rem] sm:text-xs">
                    {/* Left — trust line. The first item is hidden on the
                        narrowest screens so the email never gets squeezed out. */}
                    <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-white/70 whitespace-nowrap">
                            <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
                            NCC-licensed drivers
                        </span>
                        <span className="hidden md:inline-flex items-center gap-1.5 text-white/70 whitespace-nowrap">
                            <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
                            Flight tracking &amp; meet and greet
                        </span>
                        <span className="sm:hidden text-white/70 whitespace-nowrap">
                            Private transfers across Italy
                        </span>
                    </div>

                    {/* Right — the email, which is the one thing that must
                        survive at every breakpoint. */}
                    <Link
                        href="mailto:booking@italytaxiservice.com"
                        className="inline-flex items-center gap-1.5 text-white hover:text-gold transition-colors whitespace-nowrap shrink-0"
                    >
                        <Mail className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span className="hidden xs:inline sm:inline">booking@italytaxiservice.com</span>
                        <span className="xs:hidden sm:hidden">Email us</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
