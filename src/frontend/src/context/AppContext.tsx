import type React from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

// ─── Data Models ────────────────────────────────────────────────────────────

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  referralCode: string;
  sponsorId: string | null;
  walletBalance: number; // paise
  totalEarnings: number; // paise
  bottlesSold: number;
  joinedAt: number;
};

export type Purchase = {
  id: string;
  buyerId: string;
  buyerName: string;
  quantity: number;
  totalPaise: number;
  timestamp: number;
};

export type PayoutEvent = {
  id: string;
  recipientId: string;
  recipientName: string;
  amountPaise: number;
  level: number;
  fromPurchaseId: string;
  timestamp: number;
};

export type WithdrawalRequest = {
  id: string;
  userId: string;
  amountPaise: number;
  netAmountPaise: number;
  status: "pending" | "approved";
  timestamp: number;
};

// ─── Commission Structure ────────────────────────────────────────────────────

const COMMISSION_PER_BOTTLE: Record<number, number> = {
  1: 500, // L1: ₹5
  2: 300, // L2: ₹3
  3: 200, // L3: ₹2
  4: 200, // L4: ₹2
  5: 200, // L5: ₹2
};

const BOTTLE_PRICE_PAISE = 10000; // ₹100
const MIN_WITHDRAWAL_PAISE = 5000; // ₹50
const TDS_PERCENT = 2;
const BIKE_FUND_TARGET = 15000;

// ─── Seed Data ───────────────────────────────────────────────────────────────

function generateId(): string {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}

function generateReferralCode(): string {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

const SEED_USERS: User[] = [
  {
    id: "USR001",
    name: "Rajesh Kumar",
    email: "rajesh@example.com",
    password: "demo123",
    referralCode: "RAJ001",
    sponsorId: null,
    walletBalance: 152000,
    totalEarnings: 384500,
    bottlesSold: 142,
    joinedAt: Date.now() - 1000 * 60 * 60 * 24 * 180,
  },
  {
    id: "USR002",
    name: "Priya Sharma",
    email: "priya@example.com",
    password: "demo123",
    referralCode: "PRI002",
    sponsorId: "USR001",
    walletBalance: 89000,
    totalEarnings: 265000,
    bottlesSold: 98,
    joinedAt: Date.now() - 1000 * 60 * 60 * 24 * 150,
  },
  {
    id: "USR003",
    name: "Arjun Mehta",
    email: "arjun@example.com",
    password: "demo123",
    referralCode: "ARJ003",
    sponsorId: "USR002",
    walletBalance: 45000,
    totalEarnings: 178000,
    bottlesSold: 67,
    joinedAt: Date.now() - 1000 * 60 * 60 * 24 * 120,
  },
  {
    id: "USR004",
    name: "Sunita Patel",
    email: "sunita@example.com",
    password: "demo123",
    referralCode: "SUN004",
    sponsorId: "USR003",
    walletBalance: 28000,
    totalEarnings: 124000,
    bottlesSold: 45,
    joinedAt: Date.now() - 1000 * 60 * 60 * 24 * 90,
  },
  {
    id: "USR005",
    name: "Vikram Singh",
    email: "vikram@example.com",
    password: "demo123",
    referralCode: "VIK005",
    sponsorId: "USR004",
    walletBalance: 12000,
    totalEarnings: 67000,
    bottlesSold: 23,
    joinedAt: Date.now() - 1000 * 60 * 60 * 24 * 60,
  },
];

const SEED_PURCHASES: Purchase[] = [
  {
    id: "PUR001",
    buyerId: "USR003",
    buyerName: "Arjun Mehta",
    quantity: 5,
    totalPaise: 50000,
    timestamp: Date.now() - 1000 * 60 * 30,
  },
  {
    id: "PUR002",
    buyerId: "USR004",
    buyerName: "Sunita Patel",
    quantity: 3,
    totalPaise: 30000,
    timestamp: Date.now() - 1000 * 60 * 90,
  },
  {
    id: "PUR003",
    buyerId: "USR002",
    buyerName: "Priya Sharma",
    quantity: 2,
    totalPaise: 20000,
    timestamp: Date.now() - 1000 * 60 * 120,
  },
  {
    id: "PUR004",
    buyerId: "USR005",
    buyerName: "Vikram Singh",
    quantity: 4,
    totalPaise: 40000,
    timestamp: Date.now() - 1000 * 60 * 200,
  },
  {
    id: "PUR005",
    buyerId: "USR001",
    buyerName: "Rajesh Kumar",
    quantity: 10,
    totalPaise: 100000,
    timestamp: Date.now() - 1000 * 60 * 300,
  },
];

const SEED_PAYOUTS: PayoutEvent[] = [
  {
    id: "PAY001",
    recipientId: "USR001",
    recipientName: "Rajesh Kumar",
    amountPaise: 2500,
    level: 1,
    fromPurchaseId: "PUR001",
    timestamp: Date.now() - 1000 * 60 * 30,
  },
  {
    id: "PAY002",
    recipientId: "USR002",
    recipientName: "Priya Sharma",
    amountPaise: 1500,
    level: 1,
    fromPurchaseId: "PUR002",
    timestamp: Date.now() - 1000 * 60 * 90,
  },
  {
    id: "PAY003",
    recipientId: "USR001",
    recipientName: "Rajesh Kumar",
    amountPaise: 900,
    level: 2,
    fromPurchaseId: "PUR002",
    timestamp: Date.now() - 1000 * 60 * 90,
  },
  {
    id: "PAY004",
    recipientId: "USR003",
    recipientName: "Arjun Mehta",
    amountPaise: 1000,
    level: 1,
    fromPurchaseId: "PUR003",
    timestamp: Date.now() - 1000 * 60 * 120,
  },
  {
    id: "PAY005",
    recipientId: "USR001",
    recipientName: "Rajesh Kumar",
    amountPaise: 2000,
    level: 1,
    fromPurchaseId: "PUR004",
    timestamp: Date.now() - 1000 * 60 * 200,
  },
  {
    id: "PAY006",
    recipientId: "USR002",
    recipientName: "Priya Sharma",
    amountPaise: 1200,
    level: 2,
    fromPurchaseId: "PUR004",
    timestamp: Date.now() - 1000 * 60 * 200,
  },
  {
    id: "PAY007",
    recipientId: "USR001",
    recipientName: "Rajesh Kumar",
    amountPaise: 5000,
    level: 1,
    fromPurchaseId: "PUR005",
    timestamp: Date.now() - 1000 * 60 * 300,
  },
  {
    id: "PAY008",
    recipientId: "USR003",
    recipientName: "Arjun Mehta",
    amountPaise: 600,
    level: 2,
    fromPurchaseId: "PUR003",
    timestamp: Date.now() - 1000 * 60 * 120,
  },
  {
    id: "PAY009",
    recipientId: "USR004",
    recipientName: "Sunita Patel",
    amountPaise: 800,
    level: 1,
    fromPurchaseId: "PUR003",
    timestamp: Date.now() - 1000 * 60 * 120,
  },
  {
    id: "PAY010",
    recipientId: "USR002",
    recipientName: "Priya Sharma",
    amountPaise: 3000,
    level: 2,
    fromPurchaseId: "PUR005",
    timestamp: Date.now() - 1000 * 60 * 300,
  },
];

// ─── Context Types ────────────────────────────────────────────────────────────

type AppContextType = {
  currentUser: User | null;
  users: User[];
  purchases: Purchase[];
  payouts: PayoutEvent[];
  withdrawals: WithdrawalRequest[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (
    name: string,
    email: string,
    password: string,
    referralCode?: string,
  ) => { success: boolean; error?: string };
  purchaseBottle: (quantity: number) => void;
  requestWithdrawal: (amountPaise: number) => {
    success: boolean;
    error?: string;
  };
  getBikeFundProgress: () => { sold: number; target: number };
  getTopEarners: () => User[];
  getRecentPayouts: () => PayoutEvent[];
  getUserPayouts: (userId: string) => PayoutEvent[];
  getUserWithdrawals: (userId: string) => WithdrawalRequest[];
  getTotalBottlesSold: () => number;
  getTotalPayoutsAmount: () => number;
  getTotalDistributors: () => number;
};

const AppContext = createContext<AppContextType | null>(null);

// ─── Storage helpers ─────────────────────────────────────────────────────────

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored) as T;
  } catch {
    // ignore
  }
  return defaultValue;
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

// ─── Provider ────────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    loadFromStorage<User | null>("ip_current_user", null),
  );
  const [users, setUsers] = useState<User[]>(() =>
    loadFromStorage<User[]>("ip_users", SEED_USERS),
  );
  const [purchases, setPurchases] = useState<Purchase[]>(() =>
    loadFromStorage<Purchase[]>("ip_purchases", SEED_PURCHASES),
  );
  const [payouts, setPayouts] = useState<PayoutEvent[]>(() =>
    loadFromStorage<PayoutEvent[]>("ip_payouts", SEED_PAYOUTS),
  );
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(() =>
    loadFromStorage<WithdrawalRequest[]>("ip_withdrawals", []),
  );

  // Persist to localStorage on change
  useEffect(() => {
    saveToStorage("ip_users", users);
  }, [users]);
  useEffect(() => {
    saveToStorage("ip_purchases", purchases);
  }, [purchases]);
  useEffect(() => {
    saveToStorage("ip_payouts", payouts);
  }, [payouts]);
  useEffect(() => {
    saveToStorage("ip_withdrawals", withdrawals);
  }, [withdrawals]);
  useEffect(() => {
    saveToStorage("ip_current_user", currentUser);
  }, [currentUser]);

  const login = useCallback(
    (email: string, password: string): boolean => {
      const user = users.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password,
      );
      if (user) {
        setCurrentUser(user);
        return true;
      }
      return false;
    },
    [users],
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem("ip_current_user");
  }, []);

  const register = useCallback(
    (
      name: string,
      email: string,
      password: string,
      referralCode?: string,
    ): { success: boolean; error?: string } => {
      if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: "Email already registered." };
      }
      let sponsorId: string | null = null;
      if (referralCode) {
        const sponsor = users.find(
          (u) => u.referralCode.toUpperCase() === referralCode.toUpperCase(),
        );
        if (!sponsor) {
          return { success: false, error: "Invalid referral code." };
        }
        sponsorId = sponsor.id;
      }
      const newUser: User = {
        id: `USR${generateId()}`,
        name,
        email,
        password,
        referralCode: generateReferralCode(),
        sponsorId,
        walletBalance: 0,
        totalEarnings: 0,
        bottlesSold: 0,
        joinedAt: Date.now(),
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      return { success: true };
    },
    [users],
  );

  const purchaseBottle = useCallback(
    (quantity: number) => {
      if (!currentUser) return;

      const purchaseId = `PUR${generateId()}`;
      const newPurchase: Purchase = {
        id: purchaseId,
        buyerId: currentUser.id,
        buyerName: currentUser.name,
        quantity,
        totalPaise: quantity * BOTTLE_PRICE_PAISE,
        timestamp: Date.now(),
      };

      // Distribute commissions up the chain
      const newPayouts: PayoutEvent[] = [];
      const updatedUserMap = new Map<string, Partial<User>>();

      // Update buyer's bottles sold
      updatedUserMap.set(currentUser.id, {
        bottlesSold: currentUser.bottlesSold + quantity,
      });

      // Walk up the upline
      let currentSponsorId = currentUser.sponsorId;
      let level = 1;

      while (currentSponsorId && level <= 5) {
        const commission = (COMMISSION_PER_BOTTLE[level] ?? 0) * quantity;
        if (commission > 0) {
          newPayouts.push({
            id: `PAY${generateId()}`,
            recipientId: currentSponsorId,
            recipientName:
              users.find((u) => u.id === currentSponsorId)?.name ?? "Unknown",
            amountPaise: commission,
            level,
            fromPurchaseId: purchaseId,
            timestamp: Date.now(),
          });

          const existing = updatedUserMap.get(currentSponsorId) ?? {};
          const sponsor = users.find((u) => u.id === currentSponsorId)!;
          updatedUserMap.set(currentSponsorId, {
            walletBalance:
              (existing.walletBalance ?? sponsor.walletBalance) + commission,
            totalEarnings:
              (existing.totalEarnings ?? sponsor.totalEarnings) + commission,
          });
        }
        const sponsor = users.find((u) => u.id === currentSponsorId);
        currentSponsorId = sponsor?.sponsorId ?? null;
        level++;
      }

      // Apply updates
      setUsers((prev) =>
        prev.map((u) => {
          const patch = updatedUserMap.get(u.id);
          return patch ? { ...u, ...patch } : u;
        }),
      );
      setCurrentUser((prev) => {
        if (!prev) return prev;
        const patch = updatedUserMap.get(prev.id);
        return patch ? { ...prev, ...patch } : prev;
      });
      setPurchases((prev) => [...prev, newPurchase]);
      setPayouts((prev) => [...prev, ...newPayouts]);
    },
    [currentUser, users],
  );

  const requestWithdrawal = useCallback(
    (amountPaise: number): { success: boolean; error?: string } => {
      if (!currentUser) return { success: false, error: "Not logged in." };
      if (amountPaise < MIN_WITHDRAWAL_PAISE) {
        return { success: false, error: "Minimum withdrawal is ₹50." };
      }
      if (amountPaise > currentUser.walletBalance) {
        return { success: false, error: "Insufficient wallet balance." };
      }

      const tdsAmount = Math.floor((amountPaise * TDS_PERCENT) / 100);
      const netAmount = amountPaise - tdsAmount;

      const withdrawal: WithdrawalRequest = {
        id: `WDR${generateId()}`,
        userId: currentUser.id,
        amountPaise,
        netAmountPaise: netAmount,
        status: "pending",
        timestamp: Date.now(),
      };

      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? { ...u, walletBalance: u.walletBalance - amountPaise }
            : u,
        ),
      );
      setCurrentUser((prev) =>
        prev
          ? { ...prev, walletBalance: prev.walletBalance - amountPaise }
          : prev,
      );
      setWithdrawals((prev) => [...prev, withdrawal]);
      return { success: true };
    },
    [currentUser],
  );

  const getBikeFundProgress = useCallback(() => {
    const sold =
      users.reduce((sum, u) => sum + u.bottlesSold, 0) +
      purchases.reduce((sum, p) => sum + p.quantity, 0);
    return {
      sold: Math.min(sold, BIKE_FUND_TARGET * 2),
      target: BIKE_FUND_TARGET,
    };
  }, [users, purchases]);

  const getTopEarners = useCallback(() => {
    return [...users]
      .sort((a, b) => b.totalEarnings - a.totalEarnings)
      .slice(0, 5);
  }, [users]);

  const getRecentPayouts = useCallback(() => {
    return [...payouts].sort((a, b) => b.timestamp - a.timestamp).slice(0, 10);
  }, [payouts]);

  const getUserPayouts = useCallback(
    (userId: string) => {
      return [...payouts]
        .filter((p) => p.recipientId === userId)
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 20);
    },
    [payouts],
  );

  const getUserWithdrawals = useCallback(
    (userId: string) => {
      return [...withdrawals]
        .filter((w) => w.userId === userId)
        .sort((a, b) => b.timestamp - a.timestamp);
    },
    [withdrawals],
  );

  const getTotalBottlesSold = useCallback(() => {
    return (
      users.reduce((sum, u) => sum + u.bottlesSold, 0) +
      purchases.reduce((sum, p) => sum + p.quantity, 0)
    );
  }, [users, purchases]);

  const getTotalPayoutsAmount = useCallback(() => {
    return payouts.reduce((sum, p) => sum + p.amountPaise, 0);
  }, [payouts]);

  const getTotalDistributors = useCallback(() => {
    return users.length;
  }, [users]);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        purchases,
        payouts,
        withdrawals,
        login,
        logout,
        register,
        purchaseBottle,
        requestWithdrawal,
        getBikeFundProgress,
        getTopEarners,
        getRecentPayouts,
        getUserPayouts,
        getUserWithdrawals,
        getTotalBottlesSold,
        getTotalPayoutsAmount,
        getTotalDistributors,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
