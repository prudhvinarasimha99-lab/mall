# Restaurant Management Dashboard — PRD

## Vision
Mobile-first SaaS dashboard for restaurant & hotel owners to consolidate sales, inventory, expenses, menu analytics, and **staff operations** — with AI-powered insights — all in one place.

## MVP Scope (shipped)
- **Auth**: Emergent-managed Google Sign-in (web redirect) + demo email login (any email creates user & seeds data)
- **Dashboard**: Today KPIs, 7-day sales trend, payment mode bars, top-selling items, low-stock alert, business name pill, avatar shortcut to Profile
- **Inventory**: Branch-filtered list, low-stock indicators, search, inline +/- stock adjustment, Add Item FAB
- **Expenses**: 30-day category breakdown bar + legend, recent entries, Add Expense FAB with category chips, **CSV import** (paste CSV with date,category,amount,note columns)
- **Menu Analytics**: Profit/cost/price/margin/units/waste/revenue per item
- **AI Insights**: Claude Sonnet 4.5 generates 4 insights (prediction/recommendation/alert/opportunity) — vibrant pink→purple→blue gradient hero + colored type-specific gradient cards
- **Profile**: 12 preset food-themed avatars, editable name (email read-only), business details (restaurant name, GST, logo URL), save + logout
- **Staff (NEW)**: Employee list per branch with avatar initials, role + shift, monthly salary. Today's Attendance KPI (present/total + progress bar). Tap status chip to cycle attendance (unmarked → present → half → leave → absent). Add employee modal with shift picker.
- **Multi-branch**: 3 seeded branches + "All" view, branch chips on every screen

## Demo Data Seeding (per new user)
3 Branches × 10 menu items × 10 inventory items, 60 days expenses, 90 days sales, **24 employees (8 × 3) + 30 days attendance**.

## Tech Stack
- Frontend: Expo SDK 54 + expo-router, react-native-chart-kit, react-native-svg@15.12.1, expo-linear-gradient@15.0.8, async-storage@2.2.0, axios
- Backend: FastAPI + Motor (MongoDB), emergentintegrations (Claude Sonnet 4.5), Emergent Auth session exchange
- Design: Dark-mode Swiss/Power-BI, tokens in `/app/frontend/constants/theme.ts`
- Tests: 28/28 backend pytest tests passing

## Key API Endpoints
- Auth: `POST /api/auth/session`, `POST /api/auth/demo-login`, `GET /api/auth/me`, `POST /api/auth/logout`
- Profile: `PATCH /api/profile`
- `GET /api/branches`
- `GET /api/dashboard/summary`, `GET /api/dashboard/reports`
- `GET|POST /api/inventory`, `PATCH /api/inventory/:id/stock`
- `GET|POST /api/expenses`
- `GET /api/menu/analytics`
- `GET /api/ai/insights`
- `POST /api/import/csv` (sales | expenses)
- **NEW** `GET|POST /api/employees`, `POST /api/employees/attendance`, `GET /api/employees/:id/summary`

## Deferred / Next Iterations
- Push notifications (requires EAS dev build + FCM credentials — not runnable inside Expo Go)
- Real POS connectors (Petpooja, Zomato) — needs vendor API keys / partner approval
- Light/dark theme toggle
- Branch CRUD UI (add/edit/delete branches from app)
- Android APK packaging & Play Store metadata — use `support_agent` / Emergent deployment
- Per-branch unique employee names in seed data
- Employee detail screen with 30-day attendance heatmap & estimated pay (endpoint already live: `/api/employees/:id/summary`)
