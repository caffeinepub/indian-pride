# INDIAN PRIDE

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- **Product Storefront**: Single product page for "10ml Pocket Perfume" priced at ₹100. Buy Now button for guest and distributor checkouts.
- **MLM Engine**: 5-level unilevel commission structure. On every ₹100 sale, distribute: L1: ₹5, L2: ₹3, L3: ₹2, L4: ₹2, L5: ₹2.
- **User/Distributor Auth**: Login/register system. Distributors get a unique referral code and link.
- **Distributor Dashboard**: Private login area showing referral link, Bike Fund progress bar (target: 15,000 team bottles sold), E-Wallet balance with Withdraw button.
- **Homepage**: Bento-block layout highlighting "Made in India" heritage, the ₹100 revolution, and top earners section.
- **WhatsApp Chat Float**: Floating WhatsApp button linking to founder/support chat.
- **Recent Payouts Ticker**: Footer ticker showing recent payout events (simulated/stored).
- **Withdrawal Logic**: Minimum ₹500 wallet balance to withdraw, with 2% TDS deduction notice.

### Modify
- None

### Remove
- None

## Implementation Plan
1. Backend (Motoko):
   - User registration and login with referral code generation.
   - Store distributor tree (upline chain up to 5 levels).
   - Product purchase recording and MLM commission distribution (L1-L5).
   - E-wallet balance tracking per user.
   - Withdrawal request with minimum ₹500 check.
   - Bike Fund global counter (total bottles sold by team).
   - Recent payouts list (last N payouts stored).
   - Top earners query.

2. Frontend (React + Tailwind):
   - Homepage with bento-block layout: Made in India story, ₹100 revolution, top earners.
   - Product page with Buy Now button (guest/distributor flow).
   - Auth pages: login and register (with optional referral code field).
   - Distributor dashboard: referral link, Bike Fund progress bar, E-Wallet, Withdraw.
   - Floating WhatsApp button.
   - Footer with recent payouts ticker.
   - Deep Emerald Green + Matte Gold color palette, Serif typography, mobile-first.
