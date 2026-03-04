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
import { Link, useNavigate } from "@tanstack/react-router";
import { Crown, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const success = login(email, password);
    setLoading(false);
    if (success) {
      toast.success("Welcome back! 🎉");
      navigate({ to: "/dashboard" });
    } else {
      setError("Invalid email or password.");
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
            INDIAN PRIDE
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Distributor Login Portal
          </p>
        </div>

        <Card className="luxury-card shadow-luxury">
          <CardHeader className="pb-4">
            <CardTitle className="font-display text-xl">Welcome Back</CardTitle>
            <CardDescription>
              Sign in to your distributor account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  data-ocid="auth.email_input"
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
                    placeholder="Enter your password"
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
                data-ocid="auth.login_button"
                disabled={loading}
                className="w-full bg-[oklch(var(--emerald))] hover:bg-[oklch(var(--emerald-dark))] text-white font-semibold py-5 mt-2"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                New distributor?{" "}
                <Link
                  to="/register"
                  className="text-emerald font-semibold hover:underline"
                >
                  Register here
                </Link>
              </p>
            </div>

            {/* Demo credentials */}
            <div className="mt-4 p-3 bg-[oklch(var(--gold-muted))] rounded-lg border border-[oklch(var(--gold)/0.2)]">
              <p className="text-xs font-semibold text-gold mb-1">
                🔑 Demo Credentials
              </p>
              <p className="text-xs text-muted-foreground">
                Email:{" "}
                <span className="font-mono text-foreground">
                  rajesh@example.com
                </span>
              </p>
              <p className="text-xs text-muted-foreground">
                Password:{" "}
                <span className="font-mono text-foreground">demo123</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
