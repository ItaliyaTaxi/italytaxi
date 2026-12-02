"use client";

// Live Trustpilot profile — the same business URL the TrustBox widget on the
// site points at.
const TRUSTPILOT_LINK = "https://www.trustpilot.com/review/italytaxiservice.com";

/**
 * FloatingContact — now the floating Trustpilot mark only.
 *
 * It used to be a WhatsApp toggle that opened a small menu (WhatsApp + Email),
 * with the Trustpilot button stacked above it. The owner has replaced WhatsApp
 * with live chat, so the toggle and its menu are gone and the chat launcher in
 * LiveChat.tsx now occupies that bottom-right slot.
 *
 * Trustpilot deliberately survives and stays exactly where it has always been:
 * it is the site's real review proof, and it was only ever sharing this
 * component with WhatsApp by accident of layout.
 *
 * Positioned above the chat launcher in the same corner — launcher at
 * bottom-5/md:bottom-8, this at bottom-24/md:bottom-28, so the two never
 * overlap. Change one and check the other.
 *
 * Email is not lost with the old menu: it is in the top bar on every page, in
 * the footer, and on /contact.
 */
export default function FloatingContact() {
    return (
        <div
            suppressHydrationWarning
            className="itx-trustpilot fixed bottom-24 right-5 md:bottom-28 md:right-8 z-[80] flex flex-col items-end gap-3"
        >
            <a
                href={TRUSTPILOT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Read our verified customer reviews on Trustpilot"
                title="Read our reviews on Trustpilot"
                className="group w-14 h-14 rounded-full bg-white shadow-2xl border border-gray-200 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 hover:border-[#00B67A]"
            >
                <TrustpilotStarIcon className="w-7 h-7" />
            </a>
        </div>
    );
}

// Trustpilot's star mark: the green rounded square with the white star.
function TrustpilotStarIcon({ className = "" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <rect width="24" height="24" rx="4" fill="#00B67A" />
            <path
                d="M12 4.6l1.86 3.77 4.16.6-3.01 2.94.71 4.15L12 14.1l-3.72 1.96.71-4.15L5.98 8.97l4.16-.6L12 4.6z"
                fill="#FFFFFF"
            />
        </svg>
    );
}
