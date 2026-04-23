# Restaurant Management Dashboard — PRD

## Vision
Mobile-first SaaS dashboard for restaurant & hotel owners to consolidate sales, inventory, expenses, menu analytics, staff operations, **and data imports from any source** — with AI-powered insights — all in one place.

## MVP Scope (shipped)
- **Auth**: Emergent-managed Google Sign-in (web redirect) + demo email login
- **Dashboard**: KPIs, 7-day sales trend, payment modes, top items, low-stock card, avatar shortcut to Profile
- **Inventory**: Branch-filtered list, low-stock markers, search, +/- stock adjust, Add FAB
- **Expenses**: 30-day category breakdown, recent entries, Add FAB, CSV paste import
- **Menu Analytics**: Profit/cost/price/margin/units/waste/revenue per item
- **AI Insights**: Claude Sonnet 4.5 produces 4 vibrant gradient insight cards
- **Profile**: 12 food-themed preset avatars + business name / GST / logo
- **Staff**: 24 seeded employees, Today's Attendance KPI, tap-to-cycle attendance, add employee
- **Integrations (NEW)**: Data import center with cyan→blue→purple hero. Upload CSV / Excel (.xlsx) / PDF / Image (bills). AI auto-maps columns via Claude. GPT-4o Vision OCRs receipt/invoice images. Preview screen (rows/duplicates/errors + column mapping + first 5 rows). One-click import routes into Sales / Expenses / Inventory / Attendance. Upload history panel. "Coming Soon" placeholder for live Petpooja/Zomato/Swiggy/POSist/Restroworks APIs.
- **Multi-branch**: 3 seeded branches + "All" view, branch chips everywhere

## Demo Data Seeding (per new user)
3 Branches × 10 menu items × 10 inventory items, 60 days expenses, 90 days sales, 24 employees + 30 days attendance.

## Tech Stack
- Frontend: Expo SDK 54, expo-router, expo-document-picker, react-native-chart-kit, expo-linear-gradient, async-storage, axios
- Backend: FastAPI + Motor (MongoDB), openpyxl (Excel), pypdf (PDF), emergentintegrations — Claude Sonnet 4.5 (insights + auto-mapping) + GPT-4o Vision (image OCR)
- Tests: **40/40 backend pytest tests passing**

## Key API Endpoints
- Auth: `POST /api/auth/session|demo-login|logout`, `GET /api/auth/me`
- `PATCH /api/profile`
- `GET /api/branches`
- `GET /api/dashboard/summary|reports`
- `GET|POST /api/inventory`, `PATCH /api/inventory/:id/stock`
- `GET|POST /api/expenses`
- `GET /api/menu/analytics`
- `GET /api/ai/insights`
- `GET|POST /api/employees`, `POST /api/employees/attendance`, `GET /api/employees/:id/summary`
- `POST /api/import/csv` (legacy text paste)
- **NEW** `POST /api/integrations/parse` (file → headers + AI mapping + preview)
- **NEW** `POST /api/integrations/import` (confirmed → inserts into target collection)
- **NEW** `GET /api/integrations/history`

## Deferred / Next Iterations
- Live API connectors (Petpooja, Zomato, Swiggy, POSist, Restroworks) — needs vendor keys / partner approval
- Push notifications — needs EAS dev build + FCM
- Light/dark toggle, Branch CRUD UI
- Android APK / Play Store — use Emergent deployment / `support_agent`
- Better PDF table extraction via pdfplumber or GPT-4o multi-modal
- Server-side persist of parsed rows to avoid re-uploading for large files
- Employee detail screen with attendance heatmap (backend live)
