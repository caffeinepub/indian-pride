import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/context/AppContext";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Crown, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function RegisterPage() {
  const { register } = useApp();
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { ref?: string };

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [referralCode, setReferralCode] = useState(
    (search?.ref as string) ?? "",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const result = register(name, email, password, referralCode || undefined);
    setLoading(false);
    if (result.success) {
      toast.success("Welcome to INDIAN PRIDE! 🎉 Your referral code is ready.");
      navigate({ to: "/dashboard" });
    } else {
      setError(result.error ?? "Registration failed.");
    }
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[oklch(var(--emerald))] flex items-center justify-center mx-auto mb-4 shadow-emerald">
            <Crown className="w-8 h-8 text-[oklch(var(--gold))]" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Join INDIAN PRIDE
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Start your luxury fragrance business today
          </p>
        </div>

        {referralCode && (
          <div className="mb-4 p-3 bg-[oklch(var(--emerald)/0.06)] border border-[oklch(var(--emerald)/0.2)] rounded-xl text-center">
            <p className="text-sm text-foreground">
              🎁 You were invited with referral code{" "}
              <Badge className="bg-[oklch(var(--emerald)/0.1)] text-emerald border-[oklch(var(--emerald)/0.3)] font-mono">
                {referralCode}
              </Badge>
            </p>
          </div>
        )}

        <Card className="luxury-card shadow-luxury">
          <CardHeader className="pb-4">
            <CardTitle className="font-display text-xl">
              Create Account
            </CardTitle>
            <CardDescription>
              Join 10,000+ distributors earning with INDIAN PRIDE
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-sm font-medium">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  data-ocid="auth.email_input"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border-[oklch(var(--emerald)/0.2)] focus-visible:ring-[oklch(var(--emerald))]"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-[oklch(var(--emerald)/0.2)] focus-visible:ring-[oklch(var(--emerald))]"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPass ? "text" : "password"}
                    data-ocid="auth.password_input"
                    placeholder="Min 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border-[oklch(var(--emerald)/0.2)] focus-visible:ring-[oklch(var(--emerald))] pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPass ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="referral" className="text-sm font-medium">
                  Referral Code{" "}
                  <span className="text-muted-foreground font-normal">
                    (optional)
                  </span>
                </Label>
                <Input
                  id="referral"
                  type="text"
                  data-ocid="auth.referral_input"
                  placeholder="e.g. RAJ001"
                  value={referralCode}
                  onChange={(e) =>
                    setReferralCode(e.target.value.toUpperCase())
                  }
                  className="border-[oklch(var(--gold)/0.3)] focus-visible:ring-[oklch(var(--gold))] font-mono uppercase"
                />
              </div>

              {error && (
                <p
                  data-ocid="auth.error_state"
                  className="text-destructive text-sm bg-destructive/5 rounded-lg px-3 py-2"
                >
                  {error}
                </p>
              )}

              <Button
                type="submit"
                data-ocid="auth.register_button"
                disabled={loading}
                className="w-full bg-[oklch(var(--emerald))] hover:bg-[oklch(var(--emerald-dark))] text-white font-semibold py-5 mt-2"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating account...
                  </span>
                ) : (
                  "Create My Account"
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already a member?{" "}
                <Link
                  to="/login"
                  className="text-emerald font-semibold hover:underline"
                >
                  Sign in here
                </Link>
              </p>
            </div>

            {/* Benefits */}
            <div className="mt-4 p-3 bg-[oklch(var(--emerald)/0.04)] rounded-lg border border-[oklch(var(--emerald)/0.12)]">
              <p className="text-xs font-semibold text-emerald mb-2">
                ✅ What you get
              </p>
              <ul className="space-y-1">
                {[
                  "Unique referral code & link",
                  "₹5 commission on every L1 sale",
                  "5-level deep commission (up to ₹14/bottle)",
                  "Bike Fund rewards for top performers",
                ].map((benefit) => (
                  <li key={benefit} className="text-xs text-muted-foreground">
                    • {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
