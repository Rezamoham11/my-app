# سایر مباحث آموزشی پروژه DevLearn — پیشرفته‌تر

این فایل ادامه‌ی `DOCUMENTATION.md` است و مباحث آموزشی‌ای را پوشش می‌دهد که در نسخه‌ی فعلی پروژه **DevLearn** هنوز به طور کامل پیاده‌سازی نشده‌اند، اما طبق دوره‌ی آموزشی شما باید در مراحل بعدی اضافه شوند. هدف: نقشه راهی باشد تا بدانید هر مبحث کجا در پروژه جای می‌گیرد.

> منبع: فصل‌های باقی‌مانده دوره (فصل ۶، ۹ بخش پیشرفته، ۱۱، ۱۲، ۱۳، ۱۷).

---

## فصل ششم — اولین پروژه واقعی با React

در این فصل یاد گرفتید چطور یک پروژه را به کامپوننت‌های کوچک تقسیم کنید. پروژه DevLearn دقیقاً همین الگو را دنبال می‌کند.

### جداسازی و سازماندهی کامپوننت‌ها
ساختار فعلی پروژه:

```
src/
├── pages/          # صفحات اصلی (Home, Courses, Cart, UserDashboard ...)
├── components/
│   ├── home/       # Hero, Categories, Course, Article
│   ├── ui/         # CourseCard, InstructorCard, Navbar, Basket, Button
│   ├── cart/       # CartItem, OrderSummary
│   ├── dashboard/  # Course, Profile, Setting, Transaction, Notification
│   ├── login/      # Form, Image
│   └── commons/    # بخش‌های اشتراکی (مدرس، مقاله، دوره)
├── Layouts/        # MainLayout, DashboardLayout, Header, Footer
├── context/        # UserContext, CartContext
├── data/           # داده‌های استاتیک (courses, users, teachers ...)
└── routes/         # Router.jsx
```

### کامپوننت‌های Header / Hero / Footer / Card
در پروژه پیاده شده‌اند:
- `Layouts/header/Headers.jsx` ← کامپوننت هدر + نوار ناوبری
- `components/home/Hero.jsx` ← بخش Hero صفحه اصلی
- `Layouts/footer/Footers.jsx` ← فوتر
- `components/ui/CourseCard.jsx` ← کارت دوره (مشابه تمرین card در دوره)

### نکته برای ادامه
طبق دوره، کامپوننت‌ها باید **تک‌مسئولیت** (Single Responsibility) باشند. مثلاً `CourseCard` فقط یک کارت نمایش می‌دهد و منطق سبد خرید را ندارد — آن منطق در `CartContext` است.

---

## فصل نهم (بخش پیشرفته) — State Management

مباحثی که در پروژه فعلی هنوز پیاده نشده ولی طبق دوره باید اضافه شوند:

### Derived State (state مشتق‌شده)
مثلاً تعداد کل آیتم‌های سبد خرید را می‌توان از `cartItems` مشتق کرد:

```jsx
// پیشنهاد در Cart.jsx یا Basket.jsx
const totalCount = cartItems.reduce((sum, item) => sum + (item.qty || 1), 0);
```

### Live Search (جستجوی زنده)
در صفحه‌ی `Courses.jsx` می‌توان فیلتر زنده بر اساس عنوان دوره اضافه کرد:

```jsx
const [query, setQuery] = useState("");
const filtered = courses.filter((c) => c.title.includes(query));
```

### Sorting (مرتب‌سازی)
مرتب‌سازی دوره‌ها بر اساس قیمت یا محبوبیت:

```jsx
const sorted = [...courses].sort((a, b) => a.price - b.price);
```

### Local Storage
ذخیره‌ی state سبد خرید و کاربر (ببینید فصل ۱۷).

### مشکل Prop Drilling و راهکار
در پروژه با استفاده از **Context API** حل شده (نیازی به پاس دادن دستی props نیست). این دقیقاً همان چیزی است که در فصل ۹ و ۱۴ آموزش دیدید.

### Component Composition
به جای prop drilling زیاد، می‌توان از ترکیب کامپوننت‌ها استفاده کرد (مثل `children` در Layoutها).

---

## فصل یازدهم — مدیریت افکت‌ها با useEffect

در پروژه‌ی فعلی (داده استاتیک) `useEffect` کمتر به کار رفته. موارد پیشنهادی برای استفاده:

### بارگذاری داده از API یا localStorage هنگام Mount
```jsx
useEffect(() => {
  const savedUser = JSON.parse(localStorage.getItem("user"));
  if (savedUser) setUser(savedUser);
}, []);
```

### CleanUp Function
اگر در آینده از `setInterval` یا event listener استفاده کردید:

```jsx
useEffect(() => {
  const handler = () => console.log("resize");
  window.addEventListener("resize", handler);
  return () => window.removeEventListener("resize", handler);
}, []);
```

### جلوگیری از حلقه بی‌نهایت
با قرار دادن dependency آرایه صحیح (`[]` یا `[value]`) — طبق آنچه در دوره یاد گرفتید.

---

## فصل دوازدهم — Hook‌ها و Custom Hooks

### useRef
برای دسترسی به DOM یا ذخیره مقدار بدون re-render. مثال پیشنهادی در فرم جستجو:

```jsx
const inputRef = useRef(null);
// focus خودکار روی input جستجو
useEffect(() => inputRef.current?.focus(), []);
```

### useId
برای ساخت id یکتا در فرم‌ها (مخصوصاً در صفحات داشبورد که فرم‌های زیادی دارید).

### Custom Hooks
به جای تکرار کد در کامپوننت‌ها، hook اختصاصی بسازید:

```jsx
// src/hooks/useAuth.js
export function useAuth() {
  const { user, isLogin, isLogOut } = useContext(UserContext);
  return { user, isLogin, isLogOut };
}

// src/hooks/useCart.js
export function useCart() {
  const { cartItems, addToCard, removeFromCart } = useContext(CartContext);
  return { cartItems, addToCard, removeFromCart };
}
```

این دقیقاً همان الگوی «کاهش کدهای تکراری با useCart» است که در فصل ۱۴ دوره آموزش دیدید.

---

## فصل سیزدهم — useReducer

برای state پیچیده‌تر (مثل سبد خرید با افزایش/کاهش تعداد، یا داشبورد) بهتر از `useState` است.

### ساختار پیشنهادی برای CartContext با useReducer
```jsx
const initialState = { items: [] };

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return { items: [...state.items, action.payload] };
    case "REMOVE":
      return { items: state.items.filter((i) => i.id !== action.payload) };
    case "INCREMENT":
      return {
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        ),
      };
    default:
      return state;
  }
}

// استفاده:
const [state, dispatch] = useReducer(cartReducer, initialState);
dispatch({ type: "ADD", payload: course });
```

همین الگو در پروژه «Quiz Of Kings» دوره تمرین کردید — اینجا برای سبد خرید بکار می‌رود.

---

## فصل هفدهم (بخش‌های باقی‌مانده) — توسعه پروژه SPA

مواردی از این فصل که هنوز در پروژه پیاده نشده:

### ذخیره‌سازی سبد خرید در localStorage
```jsx
useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
}, [cartItems]);
```

### ذخیره‌سازی اطلاعات کاربر در localStorage
در `UserContext.isLogin` بعد از موفقیت:
```jsx
localStorage.setItem("user", JSON.stringify(loggedUser));
```

### نمایش اطلاعات کاربر لاگین‌شده در هدر + LogOut
در `Headers.jsx` می‌توان نام کاربر را از `UserContext` خواند و دکمه خروج (`isLogOut`) را قرار داد. فعلاً دکمه «خروج» در سایدبار فقط هدایت می‌کند و لاگ‌اوت واقعی نمی‌کند — باید به `isLogOut` وصل شود.

### استفاده از React Icons بجای SVG
در پروژه انجام شده (مثلاً `FaBook`, `FaUser` در سایدبار).

---

## چک‌لیست تکمیل پروژه بر اساس دوره

| مبحث دوره | وضعیت در پروژه | اقدام پیشنهادی |
| --- | --- | --- |
| جداسازی کامپوننت‌ها (فصل ۶) | ✅ انجام شده | — |
| Derived State (فصل ۹) | ❌ | تعداد/جمع سبد خرید را مشتق کنید |
| Live Search (فصل ۹) | ❌ | جستجو در `Courses.jsx` |
| Sorting (فصل ۹) | ❌ | مرتب‌سازی دوره‌ها |
| LocalStorage (فصل ۹/۱۷) | ❌ | ذخیره user و cart |
| useEffect (فصل ۱۱) | ⚠️ کم | بارگذاری از localStorage هنگام Mount |
| useRef (فصل ۱۲) | ❌ | focus روی input جستجو |
| Custom Hooks (فصل ۱۲) | ❌ | `useAuth`, `useCart` |
| useReducer (فصل ۱۳) | ❌ | ارتقای CartContext |
| LogOut واقعی (فصل ۱۷) | ❌ | وصل کردن دکمه خروج به `isLogOut` |
| اعتبارسنجی Yup (فصل ۱۰) | ❌ | فرم‌های حرفه‌ای‌تر |

---

## جمع‌بندی
با پیاده‌سازی موارد بالا، پروژه DevLearn دقیقاً تمام فصل‌های دوره‌ی آموزشی شما را پوشش خواهد داد. فایل `DOCUMENTATION.md` مباحث پایه را دارد و این فایل (`OtherEducation.md`) مباحث پیشرفته و مراحل باقی‌مانده را.
