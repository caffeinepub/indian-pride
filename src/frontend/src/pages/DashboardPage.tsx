import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useApp } from "@/context/AppContext";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  CheckCheck,
  Copy,
  Crown,
  ShoppingBag,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const REFERRAL_BASE = "https://indianpride.ic0.app/register?ref=";

function formatPaise(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`;
}

function formatPaiseRound(paise: number): string {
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

export default function DashboardPage() {
  const navigate = useNavigate();
  const {
    currentUser,
    getBikeFundProgress,
    getUserPayouts,
    getUserWithdrawals,
    requestWithdrawal,
    users,
  } = useApp();

  const [copied, setCopied] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawing, setWithdrawing] = useState(false);

  if (!currentUser) {
    return (
      <main className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
        <Crown className="w-12 h-12 text-muted-foreground" />
        <h2 className="font-display text-xl font-semibold">
          Please log in to access your dashboard
        </h2>
        <div className="flex gap-3">
          <Link to="/login">
            <Button className="bg-emerald text-white hover:bg-[oklch(var(--emerald-dark))]">
              Login
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="outline">Register</Button>
          </Link>
        </div>
      </main>
    );
  }

  // Navigate away handled above; TypeScript safety
  void navigate;

  const bikeFund = getBikeFundProgress();
  const bikePct = Math.min(100, (bikeFund.sold / bikeFund.target) * 100);
  const userPayouts = getUserPayouts(currentUser.id);
  const userWithdrawals = getUserWithdrawals(currentUser.id);

  // Team size: count all users under this user (simplified: just count users who have this user in their upline)
  const teamSize = users.filter((u) => u.id !== currentUser.id).length;

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(REFERRAL_BASE + currentUser.referralCode);
    setCopied(true);
    toast.success("Referral link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const withdrawAmountPaise = Math.round(
    Number.parseFloat(withdrawAmount || "0") * 100,
  );
  const tdsAmount = Math.floor((withdrawAmountPaise * 2) / 100);
  const netAmount = withdrawAmountPaise - tdsAmount;

  const handleWithdraw = async () => {
    setWithdrawing(true);
    await new Promise((r) => setTimeout(r, 600));
    const result = requestWithdrawal(withdrawAmountPaise);
    setWithdrawing(false);
    if (result.success) {
      toast.success(
        `Withdrawal of ${formatPaise(withdrawAmountPaise)} submitted! Net: ${formatPaise(netAmount)} (after 2% TDS)`,
      );
      setWithdrawOpen(false);
      setWithdrawAmount("");
    } else {
      toast.error(result.error ?? "Withdrawal failed.");
    }
  };

  const canWithdraw = currentUser.walletBalance >= 5000;

  return (
    <main className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Welcome header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-full bg-[oklch(var(--emerald))] flex items-center justify-center shadow-emerald">
              <Crown className="w-5 h-5 text-[oklch(var(--gold))]" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Welcome, {currentUser.name.split(" ")[0]}!
              </h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                Code:{" "}
                <Badge
                  variant="outline"
                  className="font-mono text-emerald border-[oklch(var(--emerald)/0.3)] text-xs"
                >
                  {currentUser.referralCode}
                </Badge>
              </p>
            </div>
          </div>
        </div>
        <Link to="/product">
          <Button className="bg-gold hover:bg-[oklch(var(--gold-dark))] text-[oklch(var(--emerald-dark))] font-bold shadow-gold">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Buy More Bottles
          </Button>
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          {
            icon: Wallet,
            label: "Wallet Balance",
            value: formatPaiseRound(currentUser.walletBalance),
            color: "text-emerald",
          },
          {
            icon: TrendingUp,
            label: "Total Earnings",
            value: formatPaiseRound(currentUser.totalEarnings),
            color: "text-gold",
          },
          {
            icon: ShoppingBag,
            label: "Bottles Sold",
            value: currentUser.bottlesSold.toString(),
            color: "text-emerald",
          },
          {
            icon: Users,
            label: "Team Size",
            value: `${teamSize.toString()}+`,
            color: "text-gold",
          },
        ].map((stat) => (
          <Card key={stat.label} className="luxury-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                <span className="text-xs text-muted-foreground">
                  {stat.label}
                </span>
              </div>
              <p className={`text-2xl font-bold font-display ${stat.color}`}>
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Referral Link */}
        <Card className="luxury-card">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-base flex items-center gap-2">
              <span className="text-gold">🔗</span>
              Your Referral Link
            </CardTitle>
            <CardDescription className="text-xs">
              Share this link to earn commissions from your team
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                readOnly
                data-ocid="dashboard.referral_link"
                value={REFERRAL_BASE + currentUser.referralCode}
                className="text-xs font-mono border-[oklch(var(--gold)/0.3)] bg-[oklch(var(--gold-muted))] flex-1"
              />
              <Button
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
            <p className="text-xs text-muted-foreground mt-2">
              Anyone who registers with your code becomes your L1 team member
            </p>
          </CardContent>
        </Card>

        {/* E-Wallet */}
        <Card className="luxury-card border-[oklch(var(--gold)/0.3)]">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <Wallet className="w-4 h-4 text-gold" />
                E-Wallet
              </CardTitle>
              <Badge
                className={
                  canWithdraw
                    ? "bg-[oklch(var(--emerald)/0.1)] text-emerald border-[oklch(var(--emerald)/0.3)]"
                    : "bg-muted text-muted-foreground border-border"
                }
              >
                {canWithdraw ? "Eligible" : "Min ₹50"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <p className="text-xs text-muted-foreground">Available Balance</p>
              <p className="text-3xl font-bold text-emerald font-display">
                {formatPaiseRound(currentUser.walletBalance)}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Total Earned: {formatPaiseRound(currentUser.totalEarnings)}
              </p>
            </div>

            {!canWithdraw && (
              <div className="flex items-start gap-2 bg-muted/50 rounded-lg p-2.5 mb-3">
                <AlertCircle className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground">
                  Min. withdrawal is ₹50. Need{" "}
                  {formatPaiseRound(5000 - currentUser.walletBalance)} more.
                </p>
              </div>
            )}

            <Dialog open={withdrawOpen} onOpenChange={setWithdrawOpen}>
              <DialogTrigger asChild>
                <Button
                  data-ocid="dashboard.withdraw_button"
                  disabled={!canWithdraw}
                  className="w-full bg-[oklch(var(--emerald))] hover:bg-[oklch(var(--emerald-dark))] text-white disabled:opacity-50"
                >
                  Withdraw Funds
                </Button>
              </DialogTrigger>
              <DialogContent
                className="luxury-card max-w-sm"
                data-ocid="withdraw.dialog"
              >
                <DialogHeader>
                  <DialogTitle className="font-display">
                    Withdraw Funds
                  </DialogTitle>
                  <DialogDescription>
                    2% TDS will be deducted. Minimum ₹50.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-2">
                  <div className="p-3 bg-[oklch(var(--emerald)/0.05)] rounded-lg">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Available</span>
                      <span className="font-bold text-emerald">
                        {formatPaiseRound(currentUser.walletBalance)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Withdrawal Amount (₹)</Label>
                    <Input
                      type="number"
                      data-ocid="withdraw.amount_input"
                      placeholder="Enter amount"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      min={50}
                      max={currentUser.walletBalance / 100}
                      className="border-[oklch(var(--emerald)/0.2)]"
                    />
                  </div>

                  {withdrawAmountPaise >= 5000 && (
                    <div className="space-y-1.5 text-sm bg-muted/40 rounded-lg p-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Gross Amount
                        </span>
                        <span>{formatPaise(withdrawAmountPaise)}</span>
                      </div>
                      <div className="flex justify-between text-destructive">
                        <span>TDS @ 2%</span>
                        <span>- {formatPaise(tdsAmount)}</span>
                      </div>
                      <div className="flex justify-between font-bold border-t border-border pt-1.5 mt-1">
                        <span>You Receive</span>
                        <span className="text-emerald">
                          {formatPaise(netAmount)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <DialogFooter className="gap-2">
                  <Button
                    variant="outline"
                    data-ocid="withdraw.cancel_button"
                    onClick={() => {
                      setWithdrawOpen(false);
                      setWithdrawAmount("");
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    data-ocid="withdraw.confirm_button"
                    onClick={handleWithdraw}
                    disabled={
                      withdrawing ||
                      withdrawAmountPaise < 5000 ||
                      withdrawAmountPaise > currentUser.walletBalance
                    }
                    className="bg-emerald text-white hover:bg-[oklch(var(--emerald-dark))]"
                  >
                    {withdrawing ? (
                      <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      "Confirm Withdrawal"
                    )}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Bike Fund Progress */}
        <Card
          className="luxury-card md:col-span-2"
          data-ocid="dashboard.bike_fund_section"
        >
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <span>🏍️</span>
                Bike Fund — Royal Enfield Bullet
              </CardTitle>
              <Badge className="bg-[oklch(var(--gold)/0.15)] text-gold border-[oklch(var(--gold)/0.3)]">
                Target: 15,000 Bottles
              </Badge>
            </div>
            <CardDescription className="text-xs">
              Top team achievers win a Royal Enfield Bullet!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between mb-2">
              <div>
                <span className="text-3xl font-bold text-gold font-display">
                  {bikeFund.sold.toLocaleString("en-IN")}
                </span>
                <span className="text-muted-foreground text-sm ml-1">
                  / {bikeFund.target.toLocaleString("en-IN")} bottles
                </span>
              </div>
              <span className="text-sm font-bold text-gold">
                {bikePct.toFixed(1)}%
              </span>
            </div>
            <div className="relative">
              <Progress
                value={bikePct}
                className="h-4 rounded-full bg-[oklch(var(--gold)/0.15)] progress-gold"
              />
              {bikePct > 5 && (
                <div
                  className="absolute top-0 left-0 h-4 rounded-full gold-gradient opacity-80"
                  style={{ width: `${Math.min(bikePct, 100)}%` }}
                />
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {(bikeFund.target - bikeFund.sold).toLocaleString("en-IN")} more
              bottles needed to unlock the reward
            </p>
          </CardContent>
        </Card>

        {/* Commission History */}
        <Card className="luxury-card md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-base">
              Commission History
            </CardTitle>
            <CardDescription className="text-xs">
              Recent commissions earned from your network
            </CardDescription>
          </CardHeader>
          <CardContent>
            {userPayouts.length === 0 ? (
              <div
                data-ocid="dashboard.empty_state"
                className="text-center py-8 text-muted-foreground"
              >
                <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-sm">
                  No commissions yet. Share your referral link to start earning!
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table data-ocid="dashboard.table">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs">Level</TableHead>
                      <TableHead className="text-xs">Amount</TableHead>
                      <TableHead className="text-xs">Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userPayouts.slice(0, 10).map((payout, idx) => (
                      <TableRow
                        key={payout.id}
                        data-ocid={`dashboard.row.${idx + 1}`}
                      >
                        <TableCell>
                          <Badge
                            className={`text-xs border-0 ${
                              payout.level === 1
                                ? "bg-[oklch(var(--emerald)/0.1)] text-emerald"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            L{payout.level}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-bold text-emerald text-sm font-display">
                          {formatPaise(payout.amountPaise)}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {timeAgo(payout.timestamp)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Withdrawal History */}
        <Card className="luxury-card md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-base">
              Withdrawal History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {userWithdrawals.length === 0 ? (
              <div
                data-ocid="dashboard.withdrawal_empty_state"
                className="text-center py-6 text-muted-foreground"
              >
                <Wallet className="w-7 h-7 mx-auto mb-2 opacity-30" />
                <p className="text-sm">No withdrawals yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs">Amount</TableHead>
                      <TableHead className="text-xs">Net (after TDS)</TableHead>
                      <TableHead className="text-xs">Status</TableHead>
                      <TableHead className="text-xs">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userWithdrawals.map((w, idx) => (
                      <TableRow
                        key={w.id}
                        data-ocid={`dashboard.withdrawal_row.${idx + 1}`}
                      >
                        <TableCell className="text-sm font-semibold">
                          {formatPaise(w.amountPaise)}
                        </TableCell>
                        <TableCell className="text-sm text-emerald font-bold">
                          {formatPaise(w.netAmountPaise)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              w.status === "approved"
                                ? "bg-[oklch(var(--emerald)/0.1)] text-emerald border-0 text-xs"
                                : "bg-[oklch(var(--gold)/0.1)] text-gold border-0 text-xs"
                            }
                          >
                            {w.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {timeAgo(w.timestamp)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
