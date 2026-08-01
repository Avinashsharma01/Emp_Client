# Employee Management System — Frontend

A modern, responsive React application for managing employees. Built with **React 19**, **Tailwind CSS v4**, and **Vite** for a fast development experience.

## Tech Stack

- **Framework**: React 19
- **Styling**: Tailwind CSS v4
- **Bundler**: Vite 8
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Project Structure

```
client/src/
├── main.jsx                       # App entry — BrowserRouter wrapper
├── App.jsx                        # Route definitions + AuthProvider + Toaster
├── index.css                      # Tailwind config + custom design tokens
│
├── api/
│   └── axios.js                   # Axios instance with auth interceptor
│
├── context/
│   └── AuthContext.jsx            # Auth state (login, logout, token persistence)
│
├── hooks/
│   ├── useAuth.js                 # Shorthand hook for AuthContext
│   └── useEmployees.js            # Employee CRUD operations + loading/error state
│
├── layouts/
│   └── DashboardLayout.jsx        # Sidebar + topbar shell with responsive mobile menu
│
├── pages/
│   ├── Login.jsx                  # Login form with validation
│   ├── EmployeeList.jsx           # Main page — stats, search, table/grid, pagination
│   ├── EmployeeDetail.jsx         # Employee profile with gradient header
│   └── EmployeeForm.jsx           # Create/edit modal (shared component)
│
├── components/
│   ├── ui/                        # Reusable UI primitives
│   │   ├── Button.jsx             #   Variants: primary, secondary, danger, ghost
│   │   ├── Input.jsx              #   With label, error state, forwardRef
│   │   ├── Select.jsx             #   Custom dropdown with chevron
│   │   ├── Modal.jsx              #   Backdrop blur, ESC close, body scroll lock
│   │   ├── Badge.jsx              #   Color-coded department badges
│   │   ├── Avatar.jsx             #   Initials-based with deterministic colors
│   │   ├── Spinner.jsx            #   Loading indicator
│   │   └── EmptyState.jsx         #   Empty state with icon + CTA
│   │
│   ├── ProtectedRoute.jsx         # Auth guard — redirects to /login if not authed
│   ├── SearchBar.jsx              # Search input with clear button
│   ├── StatsCards.jsx             # Dashboard stats (total, departments, avg salary, new hires)
│   ├── EmployeeTable.jsx          # Table view with responsive column hiding
│   ├── EmployeeCard.jsx           # Card view for grid layout
│   └── DeleteDialog.jsx           # Confirmation modal for deletion
│
└── utils/
    ├── constants.js               # Departments, colors, formatCurrency, formatDate
    └── validators.js              # Client-side form validation
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

App runs on `http://localhost:5173` by default.

> The backend must be running on `http://localhost:5000` for API calls to work.

### 3. Build for production

```bash
npm run build
```

Output is in the `dist/` directory.

---

## Application Flow

### Authentication

1. User visits any route → `ProtectedRoute` checks for a JWT token in `localStorage`
2. No token → redirected to `/login`
3. User submits credentials → `POST /api/auth/login` → token is stored
4. On app reload → `GET /api/auth/me` verifies the token is still valid
5. All API calls include `Authorization: Bearer <token>` via Axios interceptor
6. If any API returns **401** → token is cleared, user is redirected to login

### Routes

| Path | Component | Auth Required | Description |
|------|-----------|:---:|-------------|
| `/login` | Login | No | Sign in page |
| `/` | EmployeeList | Yes | Main employee dashboard |
| `/employees/:id` | EmployeeDetail | Yes | Individual employee profile |

### CRUD Operations

- **Create**: Click "Add Employee" → fill the modal form → submit
- **Read**: Table/grid view on the list page, or click "View" for full details
- **Update**: Click "Edit" on any employee → modify fields in the modal → save
- **Delete**: Click "Delete" → confirm in the dialog → employee is removed

---

## Design System

The app uses a custom design token system defined in `index.css` with Tailwind v4's `@theme` directive.

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary-600` | `#4f46e5` (Indigo) | Buttons, active states, links |
| `--color-surface` | `#f8fafc` | Page background |
| `--color-surface-raised` | `#ffffff` | Cards, modals |
| `--color-text-primary` | `#0f172a` | Headings, body text |
| `--color-text-secondary` | `#64748b` | Descriptions, labels |
| `--color-text-tertiary` | `#94a3b8` | Placeholders, hints |
| `--color-border` | `#e2e8f0` | Card borders, dividers |
| `--color-danger` | `#ef4444` | Delete buttons, error states |
| `--font-sans` | Inter | All typography |

### Animations

- `animate-fade-in` — subtle opacity + translateY for page transitions
- `animate-slide-up` — login form entrance
- `animate-scale-in` — modal entrance

### Department Colors

Each department has a unique color scheme used in badges:

| Department | Color |
|------------|-------|
| Engineering | Blue |
| Design | Purple |
| Marketing | Orange |
| Sales | Green |
| HR | Pink |
| Finance | Emerald |
| Operations | Amber |
| Product | Indigo |

---

## Key Architectural Decisions

- **Context API over Redux** — the auth state is simple enough that Context + useReducer patterns would be overkill; a lightweight context keeps the codebase small
- **Custom hooks for data fetching** — `useEmployees` encapsulates all API calls and state, keeping page components focused on rendering
- **Shared form modal** — `EmployeeForm.jsx` handles both create and edit by checking if an `employee` prop is passed, avoiding duplicate form code
- **Axios interceptors** — centralized token injection and 401 handling means individual components never worry about auth headers
- **Component-first approach** — 8 reusable UI primitives ensure consistency and reduce duplication across pages
- **Responsive by default** — sidebar collapses to a hamburger menu on mobile, table columns hide progressively, and cards stack vertically

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build locally |
