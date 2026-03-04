import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { Link } from "@tanstack/react-router";
import {
  Award,
  ChevronRight,
  Crown,
  Leaf,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";

function formatPaise(paise: number): string {
  const rupees = paise / 100;
  if (rupees >= 100000) return `₹${(rupees / 100000).toFixed(1)}L`;
  if (rupees >= 1000) return `₹${(rupees / 1000).toFixed(1)}K`;
  return `₹${rupees.toFixed(0)}`;
}

export default function HomePage() {
  const {
    getTopEarners,
    getTotalBottlesSold,
    getTotalPayoutsAmount,
    getTotalDistributors,
  } = useApp();
  const topEarners = getTopEarners();
  const totalBottles = getTotalBottlesSold();
  const totalPayouts = getTotalPayoutsAmount();
  const totalDistributors = getTotalDistributors();

  return (
    <main className="min-h-screen">
      {/* ── HERO ── */}
      <section
        data-ocid="home.hero_section"
        className="relative overflow-hidden min-h-[70vh] flex items-center"
        style={{
          backgroundImage: `url('/assets/generated/hero-bg.dim_1400x600.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[oklch(var(--emerald-dark)/0.75)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center w-full">
          <div className="animate-fade-in-up">
            <Badge className="mb-6 bg-[oklch(var(--gold)/0.15)] text-[oklch(var(--gold))] border-[oklch(var(--gold)/0.4)] px-4 py-1.5 text-xs tracking-widest uppercase">
              🇮🇳 Made in India • For India
            </Badge>
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-bold text-[oklch(var(--gold))] mb-4 tracking-tight leading-none">
              INDIAN
              <br />
              <span className="text-white">PRIDE</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-[oklch(var(--gold)/0.85)] mb-4 font-light italic font-display">
              The ₹100 Revolution.
            </p>
            <p className="text-sm sm:text-base text-white/70 mb-10 max-w-xl mx-auto">
              Handcrafted luxury fragrance. Fits in your pocket, speaks volumes.
              Build your empire one bottle at a time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/product">
                <Button
                  data-ocid="home.shop_button"
                  size="lg"
                  className="bg-gold hover:bg-[oklch(var(--gold-dark))] text-[oklch(var(--emerald-dark))] font-bold text-lg px-8 py-6 shadow-gold w-full sm:w-auto"
                >
                  Shop Now — ₹100 <ChevronRight className="ml-1 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  data-ocid="home.distributor_button"
                  size="lg"
                  variant="outline"
                  className="border-[oklch(var(--gold)/0.6)] text-[oklch(var(--gold))] hover:bg-[oklch(var(--gold)/0.1)] bg-transparent text-lg px-8 py-6 w-full sm:w-auto"
                >
                  Become a Distributor
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-3 gap-4 mt-14 max-w-2xl mx-auto">
            {[
              {
                label: "Distributors",
                value: `${totalDistributors.toLocaleString("en-IN")}+`,
              },
              {
                label: "Bottles Sold",
                value: `${totalBottles.toLocaleString("en-IN")}+`,
              },
              { label: "Total Payouts", value: formatPaise(totalPayouts) },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-[oklch(var(--gold))] font-display">
                  {stat.value}
                </p>
                <p className="text-xs text-white/60 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENTO GRID ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="bento-grid">
          {/* Made in India — md: col-span-5 */}
          <div className="md:col-span-5 luxury-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[oklch(var(--gold)/0.05)] rounded-bl-full" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-full bg-[oklch(var(--emerald)/0.1)] flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-emerald" />
                </div>
                <Badge className="bg-[oklch(var(--emerald)/0.1)] text-emerald border-[oklch(var(--emerald)/0.2)] text-xs">
                  Made in India
                </Badge>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-3">
                Rooted in India's
                <br />
                <span className="text-emerald">Fragrant Heritage</span>
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                Every drop of INDIAN PRIDE is crafted by master perfumers in
                Kannauj — India's fragrance capital. We blend ancient attar
                traditions with modern luxury, supporting thousands of Indian
                artisans.
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-gold fill-[oklch(var(--gold))]" />{" "}
                  Kannauj Attar
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-gold fill-[oklch(var(--gold))]" />{" "}
                  100% Natural
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-gold fill-[oklch(var(--gold))]" />{" "}
                  Long-lasting
                </span>
              </div>
            </div>
          </div>

          {/* Product Preview — md: col-span-3 */}
          <div className="md:col-span-3 luxury-card rounded-2xl overflow-hidden relative group cursor-pointer">
            <Link to="/product">
              <div className="relative h-48 md:h-full min-h-[200px]">
                <img
                  src="/assets/generated/perfume-product.dim_600x600.jpg"
                  alt="INDIAN PRIDE Pocket Perfume 10ml"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(var(--emerald-dark)/0.8)] to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[oklch(var(--gold))] font-display font-bold text-lg leading-tight">
                    10ml Pocket Perfume
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white font-bold text-xl">₹100</span>
                    <span className="text-white/40 line-through text-sm">
                      ₹250
                    </span>
                    <Badge className="bg-[oklch(var(--gold))] text-[oklch(var(--emerald-dark))] text-xs font-bold border-0">
                      60% OFF
                    </Badge>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* ₹100 Revolution — md: col-span-4 */}
          <div className="md:col-span-4 bg-[oklch(var(--emerald))] rounded-2xl p-6 sm:p-8 text-white">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[oklch(var(--gold))]" />
              <span className="text-[oklch(var(--gold))] font-semibold text-sm tracking-wider uppercase">
                The Revolution
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4 text-white">
              One bottle.
              <br />
              Five incomes.
            </h2>
            <div className="space-y-2">
              {[
                { level: "L1", label: "Direct Referral", amount: "₹5" },
                { level: "L2", label: "2nd Level", amount: "₹3" },
                { level: "L3", label: "3rd Level", amount: "₹2" },
                { level: "L4", label: "4th Level", amount: "₹2" },
                { level: "L5", label: "5th Level", amount: "₹2" },
              ].map((item, i) => (
                <div
                  key={item.level}
                  className="flex items-center justify-between py-1.5 border-b border-white/10 last:border-0"
                  style={{ opacity: 1 - i * 0.12 }}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-5 rounded bg-[oklch(var(--gold)/0.25)] text-[oklch(var(--gold))] text-xs font-bold flex items-center justify-center">
                      {item.level}
                    </span>
                    <span className="text-sm text-white/80">{item.label}</span>
                  </div>
                  <span className="font-bold text-[oklch(var(--gold))] font-display">
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/50 mt-3">Per ₹100 bottle sold</p>
          </div>

          {/* Top Earners — md: col-span-5 */}
          <div className="md:col-span-5 luxury-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-5">
              <Award className="w-5 h-5 text-gold" />
              <h2 className="font-display text-xl font-bold text-foreground">
                Top Earners
              </h2>
              <Badge className="ml-auto bg-[oklch(var(--gold)/0.1)] text-gold border-[oklch(var(--gold)/0.25)] text-xs">
                This Month
              </Badge>
            </div>
            <div className="space-y-3">
              {topEarners.map((user, idx) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3"
                  data-ocid={`home.item.${idx + 1}`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      idx === 0
                        ? "bg-[oklch(var(--gold))] text-[oklch(var(--emerald-dark))]"
                        : idx === 1
                          ? "bg-[oklch(var(--gold)/0.6)] text-white"
                          : "bg-[oklch(var(--muted))] text-muted-foreground"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {user.bottlesSold} bottles
                    </p>
                  </div>
                  <span className="font-bold text-emerald text-sm font-display shrink-0">
                    {formatPaise(user.totalEarnings)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Join CTA — md: col-span-7 */}
          <div className="md:col-span-7 relative overflow-hidden rounded-2xl bg-[oklch(var(--emerald-dark))] p-6 sm:p-8">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-4 w-40 h-40 rounded-full border-4 border-[oklch(var(--gold))]" />
              <div className="absolute bottom-4 left-4 w-24 h-24 rounded-full border-2 border-[oklch(var(--gold))]" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-[oklch(var(--gold))]" />
                <span className="text-[oklch(var(--gold)/0.8)] text-sm font-semibold tracking-wider uppercase">
                  Join the Movement
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                Join {totalDistributors.toLocaleString("en-IN")}+ Distributors
              </h2>
              <p className="text-white/60 text-sm mb-6 max-w-lg">
                Start with ₹0 investment. Earn from 5 levels of your network.
                Target the Bike Fund — top achievers win a Royal Enfield Bullet!
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/register">
                  <Button className="bg-gold hover:bg-[oklch(var(--gold-dark))] text-[oklch(var(--emerald-dark))] font-bold shadow-gold">
                    Start Earning Today
                  </Button>
                </Link>
                <Link to="/product">
                  <Button
                    variant="outline"
                    className="border-[oklch(var(--gold)/0.4)] text-[oklch(var(--gold)/0.8)] hover:bg-[oklch(var(--gold)/0.1)] bg-transparent"
                  >
                    Buy First Bottle
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Stats card — md: col-span-5 */}
          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            {[
              {
                icon: "🧴",
                label: "Bottles Sold",
                value: `${totalBottles.toLocaleString("en-IN")}+`,
              },
              {
                icon: "💰",
                label: "Total Commissions",
                value: formatPaise(totalPayouts),
              },
              {
                icon: "👥",
                label: "Active Distributors",
                value: `${totalDistributors}+`,
              },
              {
                icon: "🏆",
                label: "Bike Fund Target",
                value: "15,000 bottles",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="luxury-card rounded-xl p-4 text-center"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <p className="text-lg font-bold text-emerald font-display">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
