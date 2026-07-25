# راهنمای آموزشی پروژه DevLearn — نقشه راه یادگیری شما

این فایل بررسی می‌کند که در پروژه **DevLearn** (همین SPA فعلی) دقیقاً چه کدهای **جاوااسکریپت** و چه کدهای **ری‌اکت** به کار رفته‌اند، و هر کدام کاربردش چیست. ساختار این راهنما بر اساس فصل‌های دوره‌ی آموزشی شماست تا بتوانید ببینید هر مبحثی که خوانده‌اید کجای پروژه پیاده شده.

> نحوه مطالعه: برای هر فصل، ابتدا مبحث آموزشی را یادآوری می‌کنیم، سپس کدِ متناظر در پروژه را نشان می‌دهیم.

---

## فصل دوم و سوم — مبانی و مفاهیم پیشرفته جاوااسکریپت

این مفاهیم پایه در تمام فایل‌های پروژه به کار رفته‌اند.

### متغیرها، Scope و Hoisting
استفاده از `const` و `let` به جای `var` در کل پروژه (مثلاً در `src/data/courses.js`).

```js
const courses = [ /* ... */ ];
export default courses;
```

### دیتاتایپ‌ها و Primitive vs Reference
آرایه‌ها و آبجکت‌ها (reference) مثل `users` و `courses` در `src/data/`، و مقادیر اولیه مثل `role: "student"` (primitive).

### توابع
توابع معمولی و arrow function در فیلترها:

```js
// src/context/UserContext.jsx
const isLogin = (email, password) => {
  const userFound = users.find((item) => item.email === email && item.password === password);
  // ...
};
```

### شرط‌ها، Truthy/Falsy، Ternary
در `ProtectedRoute.jsx` استفاده از شرط کوتاه:

```jsx
if (!user) {
  return <Navigate to="/login" replace />;
}
```

### حلقه‌ها و متدهای آرایه (Map / Filter / Find / Includes / Reduce)
پرکاربردترین بخش پروژه — نمایش لیست‌ها و فیلتر داده‌ها:

```jsx
// src/components/dashboard/Course.jsx  (Filter + Includes)
const userCourses = courses.filter((course) =>
  purchasedCourses.includes(course.id)
);

// src/pages/Home.jsx و سایر صفحات (Map برای رندر لیست)
{userCourses.map((course) => (
  <div key={course.id}> ... </div>
))}

// src/context/UserContext.jsx (Find برای جستجوی کاربر)
const userFound = users.find((item) => item.email === email);
```

### Rest & Spread
در `CartContext.jsx` برای کپی آرایه هنگام افزودن:

```js
return [...prev, course];
```

### Destructuring
در کامپوننت‌های داشبورد و فرم‌ها:

```js
const { user } = useContext(UserContext);
const [email, setEmail] = useState("");
```

### Optional Chaining
در دسترسی ایمن به فیلدهای احتمالی `undefined`:

```js
const purchasedCourses = user?.purchasedCourses || [];
```

### Import & Export
در همه فایل‌ها — ماژولار بودن پروژه:

```js
import courses from "../../data/courses";
export default function Course() { /* ... */ }
```

### Promise / Async-Await
در این نسخه‌ی پروژه (داده‌های استاتیک) مستقیماً استفاده نشده، اما در ادامه برای اتصال به API پیشنهاد می‌شود.

---

## فصل چهارم — JSX

### سینتکس و قوانین JSX
تمام کامپوننت‌ها مثل `DashboardLayout.jsx` با JSX نوشته شده‌اند:

```jsx
export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside> ... </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
```

### حلقه در JSX
استفاده از `.map()` داخل JSX برای رندر لیست سایدبار و کارت‌ها.

### مقداردهی پویا
عبارت‌های جاوااسکریپت داخل `{}`:

```jsx
<div className="bg-blue-500 h-2 rounded-full" style={{ width: "60%" }}></div>
```

---

## فصل پنجم — کامپوننت‌ها و Props

### کامپوننت‌ها
هر فایل `.jsx` یک کامپوننت (تابعی) است: `Home`, `Course`, `DashboardLayout` و غیره.

### Props
مثلاً کامپوننت‌های `CourseCard` یا `Navbar` مقادیر را از والد می‌گیرند.

### Render شرطی
در `ProtectedRoute` و `ProtectedGuest`:

```jsx
if (!user) return <Navigate to="/login" replace />;
return children;
```

### children props
در `UserProvider` و `CartProvider`:

```jsx
return (
  <UserContext.Provider value={{ user, isLogin, isLogOut }}>
    {children}
  </UserContext.Provider>
);
```

---

## فصل هفتم و هشتم — Events و useState

### مدیریت رویدادها
در فرم لاگین:

```jsx
// src/components/login/Form.jsx
const handleSubmit = (e) => {
  e.preventDefault();
  const result = isLogin(email, password);
  // ...
};

<input onChange={(e) => setEmail(e.target.value)} type="email" />
```

### useState
در فرم‌ها و Contextها:

```jsx
const [email, setEmail] = useState("");
const [user, setUser] = useState(null);
```

### مدیریت آرایه و آبجکت در State
در `CartContext` (آرایه) و `UserContext` (آبجکت کاربر).

---

## فصل نهم و دهم — State Management و فرم‌ها

### مدیریت State و اشتراک‌گذاری
با Context API (ببینید فصل چهاردهم).

### رندر لیست با Map و اهمیت Key
در تمام لیست‌ها `key` استفاده شده:

```jsx
{userCourses.map((course) => (
  <div key={course.id}> ... </div>
))}
```

### مدیریت فرم‌ها و اعتبارسنجی دستی
در `src/components/login/Form.jsx`:

```jsx
const [error, setError] = useState("");
// ...
if (result.success) { /* هدایت */ } else { setError(result.message); }
```

---

## فصل یازدهم — useEffect
در نسخه فعلی پروژه (داده استاتیک) کمتر استفاده شده؛ برای بارگذاری داده از API یا localStorage پیشنهاد می‌شود.

---

## فصل پانزدهم — React Router

### SPA و Routeها
تعریف مسیرها در `src/routes/Router.jsx`:

```jsx
<Routes>
  <Route path="/" element={<MainLayout />}>
    <Route index element={<Home />} />
    <Route path="courses" element={<Courses />} />
    <Route path="course/:courseId" element={<CourseDetail />} />
  </Route>
</Routes>
```

### Link و NavLink
در سایدبار داشبورد:

```jsx
<NavLink
  className={({ isActive }) =>
    isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
  }
  to="/user-dashboard/course"
  end
>
  <li>دوره‌های من</li>
</NavLink>
```

### Dynamic Route
`/course/:courseId` و `/instructor/:instructorId` و خواندن با `useParams`.

### Nested Route + Outlet
داشبورد از Nested Route استفاده می‌کند:

```jsx
<Route path="user-dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
  <Route index element={<UserDashboard />} />
  <Route path="course" element={<Course />} />
</Route>
// در DashboardLayout.jsx:
<main><Outlet /></main>
```

### useNavigate
در فرم لاگین برای هدایت بعد از ورود:

```jsx
const navigate = useNavigate();
navigate("/user-dashboard");
```

---

## فصل شانزدهم — Tailwind CSS
تمام استایل‌ها با utility classهای Tailwind نوشته شده‌اند:

```jsx
<div className="min-h-screen flex bg-gray-100">
<aside className="w-64 bg-white border-l border-gray-200 shadow px-4 py-6 hidden md:block">
```

همچنین پکیج `react-icons` برای آیکون‌ها (مثل `FaBook`, `FaUser` در سایدبار).

---

## فصل چهاردهم و هفدهم — Context API و پروژه SPA

### Context API (حل Prop Drilling)
دو Context اصلی در پروژه:

**۱. UserContext** — احراز هویت و داده کاربر
```jsx
// src/context/UserContext.jsx
export const UserContext = createContext();
export default function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const isLogin = (email, password) => { /* ... */ };
  const isLogOut = () => setUser(null);
  return (
    <UserContext.Provider value={{ user, isLogin, isLogOut }}>
      {children}
    </UserContext.Provider>
  );
}
```

**۲. CartContext** — مدیریت سبد خرید
```jsx
// src/context/CartContext.jsx
export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const addToCard = (course) => { /* ... */ };
  const removeFromCart = (courseId) => { /* ... */ };
  return (
    <CartContext.Provider value={{ cartItems, addToCard, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
```

### Protected Route (کامپوننت محافظ)
```jsx
// src/utils/gaurd/ProtectedRoute.jsx
export default function ProtectedRoute({ children }) {
  const { user } = useContext(UserContext);
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
```

### نمایش دوره‌های کاربر در پنل
```jsx
// src/components/dashboard/Course.jsx
const { user } = useContext(UserContext);
const purchasedCourses = user?.purchasedCourses || [];
const userCourses = courses.filter((c) => purchasedCourses.includes(c.id));
```

### ذخیره اطلاعات کاربر در state و اشتراک‌گذاری
در `UserContext.isLogin`، فیلد `purchasedCourses` از `users.js` خوانده و به state ارسال می‌شود.

---

## خلاصه کدهای استفاده‌شده بر اساس فصل‌های شما

| فصل آموزشی | کد متناظر در پروژه | فایل/مکان |
| --- | --- | --- |
| ۲،۳ — JS مبانی | متغیر، تابع، شرط، map/filter/find/includes، destructuring، optional chaining | همه جا |
| ۴ — JSX | سینتکس JSX، عبارات `{}`، حلقه در JSX | همه کامپوننت‌ها |
| ۵ — Props | props، children، render شرطی | Layoutها، Providers |
| ۷،۸ — Events/useState | `onChange`, `onSubmit`, `useState`, `e.preventDefault` | `login/Form.jsx` |
| ۹،۱۰ — State/Forms | مدیریت آرایه در state، map+key، اعتبارسنجی دستی | `CartContext`, `Form.jsx` |
| ۱۱ — useEffect | (در نسخه استاتیک کمتر) | پیشنهاد برای آینده |
| ۱۴،۱۷ — Context | `UserContext`, `CartContext`, `ProtectedRoute` | `src/context/`, `src/utils/gaurd/` |
| ۱۵ — Router | `Routes`, `Route`, `NavLink`, `Outlet`, `useNavigate`, dynamic route | `Router.jsx`, `DashboardLayout` |
| ۱۶ — Tailwind | utility classها، `react-icons` | همه کامپوننت‌ها |

---

## مواردی که در دوره خوانده‌اید اما هنوز در پروژه پیاده نشده
- `useEffect` برای بارگذاری داده از API / localStorage
- `useReducer` (فصل ۱۳) — state پیچیده‌تر سبد خرید یا داشبورد
- `useRef` (فصل ۱۲) — دسترسی به DOM یا جلوگیری از re-render
- `custom Hooks` (فصل ۱۲) — مثلاً `useAuth` یا `useCart`
- اعتبارسنجی با `React-Hook-Form + Yup` (فصل ۱۰) — فعلاً اعتبارسنجی دستی است
- `localStorage` (فصل ۹،۱۷) — هنوز اطلاعات کاربر/سبد خرید ذخیره نمی‌شود
- صفحات خالی داشبورد: Profile, Settings, Transactions, Notifications

---

## پیشنهاد مسیر تکمیل پروژه (بر اساس دوره)
1. ذخیره کاربر و سبد خرید در `localStorage` با `useEffect` (فصل ۹،۱۷).
2. ساخت `custom hooks` مثل `useAuth` و `useCart` (فصل ۱۲).
3. ارتقای `CartContext` به `useReducer` (فصل ۱۳).
4. تکمیل فرم‌های داشبورد با `React-Hook-Form + Yup` (فصل ۱۰).
5. پیاده‌سازی صفحات خالی داشبورد با همان الگوهای یادگرفته‌شده.
