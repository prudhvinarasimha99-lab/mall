# Restaurant Management Dashboard — PRD

## Vision
Mobile-first SaaS dashboard for restaurant & hotel owners to consolidate sales, inventory, expenses, and menu analytics — with AI-powered insights — all in one place.

## MVP Scope (shipped)
- **Auth**: Emergent-managed Google Sign-in (web redirect flow) + demo email login (creates user & seeds data).
- **Dashboard**: Today KPIs (Sales, Orders, Avg Ticket, 30d Profit), 7-day sales trend line chart, Payment mode breakdown bars, Top Selling Items, Low-stock alert card.
- **Inventory**: Branch-filtered list with low-stock indicators, search, inline +/- stock adjustment, Add Item FAB modal.
- **Expenses**: 30-day category breakdown (stacked bar + legend), recent entries list, Add Expense FAB with category chips.
- **Menu Analytics**: Profit, cost, price, margin, units sold, waste and revenue rank bars per item.
- **AI Insights**: Claude Sonnet 4.5 generates 4 cards (prediction / recommendation / alert / opportunity) from aggregated 30-day data, with typed-card UI and impact tags. Rule-based fallback if LLM fails.
- **Multi-branch**: 3 seeded branches + "All" view, branch chips on every screen.

## Demo Data Seeding (per new user)
- 3 Branches, 10 menu items × 3, 10 inventory items × 3, 60 days expenses, 90 days daily sales with payment-mode splits.

## Tech Stack
- Frontend: Expo SDK 54 + expo-router, react-native-chart-kit, axios, AsyncStorage.
- Backend: FastAPI + Motor (MongoDB), emergentintegrations (Claude), Emergent Auth session exchange.
- Design: Dark-mode Swiss/Power-BI, tokens in `/app/frontend/constants/theme.ts`.

## Key API Endpoints
- `POST /api/auth/session` — Exchange Emergent session_id
- `POST /api/auth/demo-login` — Dev demo login
- `GET /api/auth/me`, `POST /api/auth/logout`
- `GET /api/branches`
- `GET /api/dashboard/summary?branch_id=`
- `GET /api/dashboard/reports?period=daily|monthly|yearly`
- `GET /api/inventory`, `POST /api/inventory`, `PATCH /api/inventory/:id/stock`
- `GET /api/expenses`, `POST /api/expenses`
- `GET /api/menu/analytics`
- `GET /api/ai/insights`
- `POST /api/import/csv`  (sales | expenses)

## Deferred / Next Iterations
- Employee / attendance module, real POS connectors (Petpooja, Zomato), push notifications, CSV file picker UI, Reports tab with yearly breakdown, dark/light toggle, branch CRUD UI, Android APK packaging & Play Store metadata.
