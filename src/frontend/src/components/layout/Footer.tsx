import { useApp } from "@/context/AppContext";

function formatPaise(paise: number): string {
  return `₹${(paise / 100).toFixed(0)}`;
}

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function Footer() {
  const { getRecentPayouts } = useApp();
  const recentPayouts = getRecentPayouts();
  const currentYear = new Date().getFullYear();

  // Duplicate for seamless loop
  const tickerItems = [...recentPayouts, ...recentPayouts];

  return (
    <footer className="mt-auto">
      {/* Payout Ticker */}
      {recentPayouts.length > 0 && (
        <div
          className="bg-[oklch(var(--emerald-dark))] overflow-hidden py-2.5 border-t border-[oklch(var(--gold)/0.2)]"
          aria-label="Recent payouts"
        >
          <div className="ticker-track">
            {tickerItems.map((payout, idx) => (
              <span
                key={`${payout.id}-${idx}`}
                className="flex items-center gap-2 px-6 text-sm whitespace-nowrap"
                data-ocid="footer.toast"
              >
                <span className="text-[oklch(var(--gold))] font-semibold font-display">
                  🎉 {payout.recipientName}
                </span>
                <span className="text-[oklch(var(--gold)/0.8)]">
                  earned {formatPaise(payout.amountPaise)} from L{payout.level}{" "}
                  commission
                </span>
                <span className="text-[oklch(var(--gold)/0.5)] text-xs">
                  • {timeAgo(payout.timestamp)}
                </span>
                <span className="text-[oklch(var(--gold)/0.3)] mx-4">|</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer content */}
      <div className="bg-[oklch(var(--emerald-dark))] border-t border-[oklch(var(--gold)/0.15)] py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            {/* Brand */}
            <div>
              <h3 className="font-display text-lg font-bold text-[oklch(var(--gold))] mb-2 tracking-wide">
                INDIAN PRIDE
              </h3>
              <p className="text-sm text-[oklch(var(--gold)/0.6)] leading-relaxed">
                Premium Indian luxury fragrance. Empowering 1 million Indian
                youth through the ₹100 perfume revolution.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold text-[oklch(var(--gold)/0.8)] mb-3 text-sm uppercase tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-1.5">
                {["Home", "Shop", "Login", "Become a Distributor"].map(
                  (item) => (
                    <li key={item}>
                      <span className="text-sm text-[oklch(var(--gold)/0.5)] hover:text-[oklch(var(--gold)/0.8)] cursor-pointer transition-colors">
                        {item}
                      </span>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Commission Structure */}
            <div>
              <h4 className="font-semibold text-[oklch(var(--gold)/0.8)] mb-3 text-sm uppercase tracking-wider">
                Commission Plan
              </h4>
              <ul className="space-y-1">
                {[
                  { level: "L1", amount: "₹5 per bottle" },
                  { level: "L2", amount: "₹3 per bottle" },
                  { level: "L3", amount: "₹2 per bottle" },
                  { level: "L4", amount: "₹2 per bottle" },
                  { level: "L5", amount: "₹2 per bottle" },
                ].map((item) => (
                  <li key={item.level} className="flex justify-between text-xs">
                    <span className="text-[oklch(var(--gold)/0.7)] font-semibold">
                      {item.level}
                    </span>
                    <span className="text-[oklch(var(--gold)/0.5)]">
                      {item.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-[oklch(var(--gold)/0.12)] pt-4 flex flex-col sm:flex-row justify-between items-center gap-2">
            <p className="text-xs text-[oklch(var(--gold)/0.4)]">
              © {currentYear} INDIAN PRIDE. Made with ♥ in India.
            </p>
            <p className="text-xs text-[oklch(var(--gold)/0.3)]">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[oklch(var(--gold)/0.5)] hover:text-[oklch(var(--gold)/0.8)] transition-colors underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
