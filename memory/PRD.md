# Restaurant Management Dashboard — PRD

## Vision
Mobile-first SaaS dashboard for restaurant & hotel owners to consolidate sales, inventory, expenses, and menu analytics — with AI-powered insights — all in one place.

## MVP Scope (shipped)
- **Auth**: Emergent-managed Google Sign-in (web redirect) + demo email login (any email creates user & seeds data)
- **Dashboard**: Today KPIs, 7-day sales trend, payment mode bars, top-selling items, low-stock alert, business name pill, avatar shortcut to Profile
- **Inventory**: Branch-filtered list, low-stock indicators, search, inline +/- stock adjustment, Add Item FAB
- **Expenses**: 30-day category breakdown bar + legend, recent entries, Add Expense FAB with category chips
- **Menu Analytics**: Profit/cost/price/margin/units/waste/revenue per item
- **AI Insights**: Claude Sonnet 4.5 generates 4 insights (prediction/recommendation/alert/opportunity) — **vibrant pink→purple→blue gradient hero** + colored type-specific gradient cards
- **Profile** (NEW): 12 preset food-themed avatars (chef, burger, pizza, ramen, taco, curry, sushi, cocktail, coffee, cake, star, flame), editable name (email read-only), business details (restaurant name, GST number, logo URL), save + logout
- **Multi-branch**: 3 seeded branches + "All" view, branch chips on every screen

## Demo Data Seeding (per new user)
3 Branches × 10 menu items × 10 inventory items, 60 days expenses, 90 days sales with payment-mode splits.

## Tech Stack
- Frontend: Expo SDK 54 + expo-router, react-native-chart-kit@6, react-native-svg@15.12.1, expo-linear-gradient@15.0.8, async-storage@2.2.0, axios
- Backend: FastAPI + Motor (MongoDB), emergentintegrations (Claude Sonnet 4.5), Emergent Auth session exchange
- Design: Dark-mode Swiss/Power-BI, tokens in `/app/frontend/constants/theme.ts`

## Key API Endpoints
- Auth: `POST /api/auth/session`, `POST /api/auth/demo-login`, `GET /api/auth/me`, `POST /api/auth/logout`
- Profile: `PATCH /api/profile` (name, avatar_id, business_name, gst_number, logo_url)
- `GET /api/branches`
- `GET /api/dashboard/summary?branch_id=`, `GET /api/dashboard/reports?period=daily|monthly|yearly`
- `GET|POST /api/inventory`, `PATCH /api/inventory/:id/stock`
- `GET|POST /api/expenses`
- `GET /api/menu/analytics`
- `GET /api/ai/insights`
- `POST /api/import/csv`  (sales | expenses)

## Deferred / Next Iterations
- Employee / attendance / salary module
- Real POS connectors (Petpooja, Zomato) — requires vendor API keys
- CSV file picker UI (endpoint already live)
- Push notifications (low stock, daily summary)
- Light/dark theme toggle
- Branch CRUD UI
- Android APK packaging & Play Store metadata
