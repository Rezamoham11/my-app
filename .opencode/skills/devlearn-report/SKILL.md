---
name: devlearn-report
description: Generate and deliver a consolidated report on which parts of the React course curriculum are implemented vs not implemented in the DevLearn SPA project. Use when the user asks for a training/curriculum progress report, education gap analysis, or wants the report packaged as a single skill deliverable.
---

# DevLearn Curriculum Progress Report Skill

This skill delivers a single, consolidated report comparing the DevLearn SPA project
against the user's React course curriculum (17 chapters). It tells the user exactly
what is DONE (✅), PARTIAL (⚠️), and NOT DONE (❌), and packages the output as one
deliverable.

## When to use
- User asks "گزارش بنویس چه چیزهایی از فایل آموزشی انجام شده / نشده"
- User wants the education coverage report delivered "به صورت یکجا" / as a package
- User references `DOCUMENTATION.md` or `OtherEducation.md`

## How to produce the report

1. Read the project source under `src/` to verify actual implementation:
   - `src/context/UserContext.jsx`, `src/context/CartContext.jsx`
   - `src/routes/Router.jsx`, `src/Layouts/Main/DashboardLayout.jsx`
   - `src/components/dashboard/*`, `src/components/login/Form.jsx`
   - `src/Layouts/header/Headers.jsx` (for LogOut / isLogOut usage)
2. Verify which React APIs are actually used via grep:
   - `useEffect`, `useReducer`, `useRef`, `localStorage`, `yup`, `React-Hook-Form`,
     `useCart`, `useAuth`, `isLogOut`
3. Compare against the 17-chapter curriculum summary.
4. Categorize each chapter: ✅ done / ⚠️ partial / ❌ not done.
5. Write the report to `EDUCATION_REPORT.md` at project root.
6. Deliver both `EDUCATION_REPORT.md` and this skill folder together.

## Curriculum implementation status (verified 1405/04/25)

### Done (✅)
- Ch 2-3 JS basics: variables, functions, conditions, map/filter/find/includes,
  destructuring, spread, optional chaining, import/export
- Ch 4 JSX syntax & rules
- Ch 5 components, props, children, conditional render
- Ch 6 component separation (pages/components/Layouts structure)
- Ch 7-8 events (onChange/onSubmit/preventDefault), useState
- Ch 9 base: Prop Drilling solved via Context, component composition
- Ch 10 base: forms, map+key, manual validation
- Ch 14 Context API (UserContext, CartContext)
- Ch 15 React Router (Routes, NavLink, dynamic :id, nested+Outlet, useNavigate, catch-all)
- Ch 16 Tailwind + React Icons
- Ch 17 most: routes, header/footer, Link, dynamic pages, cart state share/add/remove,
  login/register, auth check, user info in header + real LogOut (isLogOut at Headers.jsx:33),
  ProtectedRoute, nested dashboard, user courses in panel

### Partial (⚠️)
- Ch 9 advanced: Derived State not explicit; Live Search not done; Sorting not done
- Ch 17: localStorage persistence NOT done (user/cart not saved)

### Not done (❌)
- Ch 3: Promise / Async-Await (static data; needed for API later)
- Ch 11: useEffect (barely used)
- Ch 12: useRef, useId, custom hooks (useAuth/useCart) not used
- Ch 13: useReducer (CartContext still useState)
- Ch 10: React-Hook-Form + Yup validation not used

## Generated education docs in repo
- `DOCUMENTATION.md` — base topics (JS, JSX, Props, Events/useState, Router, Tailwind, Context)
- `OtherEducation.md` — advanced topics (Ch 6, 9 adv, 11, 12, 13, 17 remainder) + checklist
- `EDUCATION_REPORT.md` — this consolidated status report

## Suggested next steps (priority order)
1. localStorage persistence (Ch 9/17) via useEffect
2. custom hooks useAuth / useCart (Ch 12)
3. Live Search + Sort in Courses (Ch 9)
4. useReducer for CartContext (Ch 13)
5. useRef/useId in dashboard forms (Ch 12)
6. Yup validation (Ch 10)
7. Fill empty dashboard pages: Profile, Settings, Transactions, Notifications
