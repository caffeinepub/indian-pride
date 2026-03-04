import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useApp } from "@/context/AppContext";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  CheckCheck,
  ChevronRight,
  Copy,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const REFERRAL_BASE = "https://indianpride.ic0.app/register?ref=";

export default function ProductPage() {
  const { currentUser, purchaseBottle } = useApp();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);
  const [purchasing, setPurchasing] = useState(false);

  const totalPrice = quantity * 100;

  const handleBuyNow = async () => {
    if (!currentUser) {
      navigate({ to: "/login" });
      return;
    }
    setPurchasing(true);
    await new Promise((r) => setTimeout(r, 600));
    purchaseBottle(quantity);
    toast.success(
      `🎉 Successfully purchased ${quantity} bottle${quantity > 1 ? "s" : ""}! Commissions distributed.`,
    );
    setPurchasing(false);
  };

  const handleCopyReferral = () => {
    if (!currentUser) return;
    navigator.clipboard.writeText(REFERRAL_BASE + currentUser.referralCode);
    setCopied(true);
    toast.success("Referral link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const fragranceNotes = [
    "Rose Attar",
    "Sandalwood",
    "Vetiver",
    "Jasmine",
    "Musk",
  ];

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden luxury-card relative group">
            <img
              src="/assets/generated/perfume-product.dim_600x600.jpg"
              alt="INDIAN PRIDE Pocket Perfume 10ml"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4">
              <Badge className="bg-[oklch(var(--gold))] text-[oklch(var(--emerald-dark))] font-bold border-0 shadow-lg">
                60% OFF
              </Badge>
            </div>
            <div className="absolute top-4 right-4">
              <Badge className="bg-[oklch(var(--emerald)/0.9)] text-white border-0 shadow-lg">
                🇮🇳 Made in India
              </Badge>
            </div>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Shield, label: "100% Authentic" },
              { icon: Truck, label: "Fast Delivery" },
              { icon: Sparkles, label: "Luxury Quality" },
            ].map((item) => (
              <div
                key={item.label}
                className="luxury-card rounded-xl p-3 text-center"
              >
                <item.icon className="w-4 h-4 text-emerald mx-auto mb-1" />
                <p className="text-xs text-muted-foreground font-medium">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="w-4 h-4 text-gold fill-[oklch(var(--gold))]"
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                (2,847 reviews)
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
              INDIAN PRIDE Pocket Perfume
              <span className="text-muted-foreground text-xl"> 10ml</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Handcrafted luxury fragrance from the attar capital of India —
              Kannauj, Uttar Pradesh. Fits in your pocket, speaks volumes.
            </p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-emerald font-display">
              ₹100
            </span>
            <span className="text-xl text-muted-foreground line-through">
              ₹250
            </span>
            <Badge className="bg-[oklch(var(--emerald)/0.1)] text-emerald border-[oklch(var(--emerald)/0.3)]">
              Save ₹150
            </Badge>
          </div>

          {/* Fragrance Notes */}
          <div>
            <p className="text-sm font-semibold text-foreground mb-2">
              Fragrance Notes
            </p>
            <div className="flex flex-wrap gap-2">
              {fragranceNotes.map((note) => (
                <Badge
                  key={note}
                  variant="outline"
                  className="border-[oklch(var(--gold)/0.4)] text-foreground text-xs px-3 py-1"
                >
                  {note}
                </Badge>
              ))}
            </div>
          </div>

          {/* Purchase section */}
          <Card className="border-[oklch(var(--emerald)/0.2)] bg-[oklch(var(--emerald)/0.03)]">
            <CardContent className="p-5 space-y-4">
              {currentUser ? (
                <>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-foreground">
                      Select Quantity
                    </p>
                    <span className="text-sm text-muted-foreground">
                      1–10 bottles
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-9 h-9 p-0 border-[oklch(var(--emerald)/0.3)]"
                    >
                      −
                    </Button>
                    <Input
                      type="number"
                      value={quantity}
                      data-ocid="product.quantity_input"
                      min={1}
                      max={10}
                      onChange={(e) =>
                        setQuantity(
                          Math.min(
                            10,
                            Math.max(1, Number.parseInt(e.target.value) || 1),
                          ),
                        )
                      }
                      className="w-16 text-center font-bold text-lg border-[oklch(var(--emerald)/0.3)]"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="w-9 h-9 p-0 border-[oklch(var(--emerald)/0.3)]"
                    >
                      +
                    </Button>
                    <div className="flex-1 text-right">
                      <p className="text-sm text-muted-foreground">Total</p>
                      <p className="font-bold text-lg text-emerald font-display">
                        ₹{totalPrice}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-2">
                  <p className="text-sm text-muted-foreground mb-2">
                    Login to access distributor pricing & earn commissions
                  </p>
                  <div className="flex gap-2 justify-center">
                    <Link to="/login">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-emerald text-emerald"
                      >
                        Login
                      </Button>
                    </Link>
                    <Link to="/register">
                      <Button
                        size="sm"
                        className="bg-emerald text-white hover:bg-[oklch(var(--emerald-dark))]"
                      >
                        Register
                      </Button>
                    </Link>
                  </div>
                </div>
              )}

              <Button
                data-ocid="product.buy_button"
                size="lg"
                onClick={handleBuyNow}
                disabled={purchasing}
                className="w-full bg-[oklch(var(--emerald))] hover:bg-[oklch(var(--emerald-dark))] text-white font-bold text-base py-6 shadow-emerald"
              >
                {purchasing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    {currentUser
                      ? `Buy Now — ₹${totalPrice}`
                      : "Buy Now — ₹100"}
                    <ChevronRight className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Referral section (logged in) */}
          {currentUser && (
            <Card className="border-[oklch(var(--gold)/0.3)] bg-[oklch(var(--gold-muted))]">
              <CardContent className="p-5">
                <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
                  <span className="text-gold">💎</span>
                  Refer & Earn
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Share your link. Earn ₹5 for every bottle sold in your network
                  (5 levels deep)
                </p>
                <div className="flex gap-2">
                  <Input
                    readOnly
                    data-ocid="dashboard.referral_link"
                    value={REFERRAL_BASE + currentUser.referralCode}
                    className="text-xs bg-white border-[oklch(var(--gold)/0.3)] flex-1"
                  />
                  <Button
                    size="sm"
                    onClick={handleCopyReferral}
                    className="bg-gold hover:bg-[oklch(var(--gold-dark))] text-[oklch(var(--emerald-dark))] shrink-0"
                  >
                    {copied ? (
                      <CheckCheck className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Commission breakdown */}
          <div className="luxury-card rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-3 text-sm">
              Commission per ₹100 Sale
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {[
                { level: "L1", amount: "₹5", pct: "5%" },
                { level: "L2", amount: "₹3", pct: "3%" },
                { level: "L3", amount: "₹2", pct: "2%" },
                { level: "L4", amount: "₹2", pct: "2%" },
                { level: "L5", amount: "₹2", pct: "2%" },
              ].map((item) => (
                <div key={item.level} className="text-center">
                  <div className="w-full aspect-square rounded-lg bg-[oklch(var(--emerald)/0.08)] flex items-center justify-center mb-1">
                    <span className="text-emerald font-bold text-sm font-display">
                      {item.amount}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.level}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
