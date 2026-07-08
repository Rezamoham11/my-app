# DevLearn — پلتفرم آموزش برنامه‌نویسی

یک **Single Page Application (SPA)** فارسی برای نمایش دوره‌ها، مقالات، مدرسین و پنل کاربری.  
ساخته‌شده با **React 19**، **Vite 8**، **React Router 7** و **Tailwind CSS 4**.

**مخزن GitHub:** [github.com/Rezamoham11/my-app](https://github.com/Rezamoham11/my-app)

---

## آخرین تغییرات

| تاریخ | فایل | تغییر |
|-------|------|-------|
| ۱۴۰۵/۰۴/۱۷ | `README.md` | افزودن لینک GitHub و راهنمای Git |
| ۱۴۰۵/۰۴/۱۷ | پروژه | اتصال به GitHub و push اولیه روی شاخه `main` |
| ۱۴۰۵/۰۴/۱۶ | `src/pages/About.jsx` | حذف importهای استفاده‌نشده، جایگزینی `<main>` با `<section>` (جلوگیری از تگ تو در تو)، `flex-grow` → `grow` |
| ۱۴۰۵/۰۴/۱۶ | `src/pages/Instructor.jsx` | حذف importهای استفاده‌نشده `React` و `NavLink` — رفع خطای ESLint |
| ۱۴۰۵/۰۴/۱۶ | `src/pages/CourseDetail.jsx` | صفحه جزئیات دوره با بنر، اطلاعات مدرس، سرفصل‌ها و بخش ثبت‌نام |

---

## تکنولوژی‌ها

| ابزار | نسخه | کاربرد |
|-------|------|--------|
| React | 19.2 | رابط کاربری |
| Vite | 8.0 | بیلد و dev server |
| React Router DOM | 7.18 | مسیریابی SPA |
| Tailwind CSS | 4.3 | استایل‌دهی |
| React Icons | 5.6 | آیکون‌ها |
| React Compiler | فعال | بهینه‌سازی رندر |

---

## نصب و اجرا

```bash
# نصب وابستگی‌ها
npm install

# اجرای محیط توسعه
npm run dev

# بیلد پروداکشن
npm run build

# پیش‌نمایش بیلد
npm run preview

# بررسی ESLint
npm run lint
```

پس از `npm run dev`، اپلیکیشن معمولاً روی `http://localhost:5173` در دسترس است.

---

## ساختار پروژه

```
src/
├── App.jsx                 # نقطه ورود روتینگ
├── main.jsx                # رندر React + BrowserRouter
├── routes/
│   └── Router.jsx          # تعریف مسیرها
├── Layouts/
│   ├── MainLayout.jsx      # هدر + Outlet + فوتر
│   ├── header/Headers.jsx
│   └── footer/Footers.jsx
├── pages/                  # صفحات اصلی
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Courses.jsx
│   ├── CourseDetail.jsx
│   ├── Instructor.jsx
│   ├── InstructorDetail.jsx
│   ├── Article.jsx
│   ├── ArticleDetail.jsx
│   ├── Cart.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── UserDashboard.jsx
│   └── NotFound.jsx
├── components/
│   ├── home/               # Hero, Categories, Course, Article
│   ├── ui/                 # Navbar, Button, CourseCard, ...
│   └── commons/courses/    # Banner, Information, Price, ...
├── data/                   # داده‌های استاتیک
│   ├── courses.js
│   ├── articles.js
│   ├── teachers.js
│   ├── categories.js
│   └── menuItems.js
└── styles/
    └── index.css
```

---

## مسیریابی

همه صفحات (به‌جز `NotFound`) داخل `MainLayout` قرار دارند:

```jsx
// src/routes/Router.jsx
<Route path="/" element={<MainLayout />}>
  <Route index element={<Home />} />
  <Route path="about" element={<About />} />
  <Route path="courses" element={<Courses />} />
  <Route path="course/:courseId" element={<CourseDetail />} />
  <Route path="instructor" element={<Instructor />} />
  <Route path="instructor/:instructorId" element={<InstructorDetail />} />
  <Route path="article" element={<Article />} />
  <Route path="article/:articleId" element={<ArticleDetail />} />
  <Route path="cart" element={<Cart />} />
  <Route path="login" element={<LoginPage />} />
  <Route path="register" element={<RegisterPage />} />
  <Route path="user-dashboard" element={<UserDashboard />} />
</Route>
<Route path="*" element={<NotFound />} />
```

| مسیر | صفحه | توضیح |
|------|------|-------|
| `/` | Home | صفحه اصلی |
| `/about` | About | درباره DevLearn |
| `/courses` | Courses | لیست دوره‌ها |
| `/course/:courseId` | CourseDetail | جزئیات دوره |
| `/instructor` | Instructor | لیست مدرسین |
| `/instructor/:instructorId` | InstructorDetail | پروفایل مدرس |
| `/article` | Article | مقالات |
| `/article/:articleId` | ArticleDetail | جزئیات مقاله |
| `/cart` | Cart | سبد خرید |
| `/login` | LoginPage | ورود |
| `/register` | RegisterPage | ثبت‌نام |
| `/user-dashboard` | UserDashboard | پنل کاربر |

---

## لایه‌بندی (Layout)

`MainLayout` هدر و فوتر مشترک را برای همه صفحات فراهم می‌کند:

```jsx
// src/Layouts/MainLayout.jsx
export default function MainLayout() {
  return (
    <>
      <Headers />
      <main>
        <Outlet />
      </main>
      <Footers />
    </>
  );
}
```

> **نکته:** صفحاتی مثل `About` از `<section>` به‌جای `<main>` داخلی استفاده می‌کنند تا از تگ `<main>` تو در تو جلوگیری شود.

---

## نمونه کد — صفحه مدرسین

لیست مدرسین با `map` و آیکون‌های شبکه‌های اجتماعی:

```jsx
// src/pages/Instructor.jsx
const teachers = [
  {
    id: 1,
    name: "محمد محمدی",
    specialty: "توسعه فرانت‌اند - React",
    image: "/images/teachers/1.png",
    instagram: "https://instagram.com/mohammadi",
    linkedin: "https://linkedin.com/in/mohammadi",
    twitter: "#",
  },
  // ...
];

{teachers.map((teacher) => (
  <div key={teacher.id} className="bg-white rounded-xl shadow-md p-5">
    <img src={teacher.image} alt={teacher.name} />
    <h3>{teacher.name}</h3>
    <p>{teacher.specialty}</p>
  </div>
))}
```

---

## نمونه کد — داده دوره‌ها

داده‌ها در `src/data/courses.js` به‌صورت آرایه استاتیک نگهداری می‌شوند:

```js
// src/data/courses.js
const courses = [
  {
    id: 1,
    title: "آموزش جامع React از مقدماتی تا پیشرفته",
    price: 350000,
    duration: "۲۰ ساعت",
    level: "متوسط تا پیشرفته",
    teacher: {
      name: "محمد محمدی",
      avatar: "/images/teachers/1.png",
    },
    outline: [
      "آشنایی با JSX و کامپوننت‌ها",
      "مدیریت state و props",
      // ...
    ],
  },
];
```

---

## نمونه کد — صفحه درباره ما

```jsx
// src/pages/About.jsx
const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <section className="grow max-w-4xl mx-auto px-6 py-16 text-gray-800">
        <h2 className="text-4xl font-bold mb-6 text-center">درباره ما</h2>
        <p className="mb-6 text-lg leading-relaxed">
          ما در <span className="font-semibold text-blue-600">DevLearn</span>{" "}
          معتقدیم که یادگیری برنامه‌نویسی باید ساده، هدفمند و موثر باشد.
        </p>
      </section>
    </div>
  );
};
```

---

## کامپوننت‌های در حال توسعه

کامپوننت‌های زیر در `src/components/commons/courses/` ایجاد شده‌اند و آماده تکمیل هستند:

- `Banner.jsx` — بنر دوره
- `Information.jsx` — اطلاعات دوره
- `instructor.jsx` — باکس مدرس
- `Price.jsx` — قیمت
- `Sisson.jsx` — سرفصل‌ها

---

## اسکریپت‌ها

```json
{
  "dev": "vite",
  "build": "vite build",
  "lint": "eslint .",
  "preview": "vite preview"
}
```

---

## نکات توسعه

- از import کردن `React` در فایل‌های JSX اجتناب کنید (React 19 + JSX Transform).
- importهای استفاده‌نشده باعث خطای ESLint می‌شوند.
- تصاویر در پوشه `public/images/` قرار دارند.
- React Compiler در این پروژه فعال است و ممکن است زمان dev/build را کمی افزایش دهد.

---

## راهنمای Git و GitHub

### اطلاعات مخزن

| مورد | مقدار |
|------|-------|
| آدرس remote | `https://github.com/Rezamoham11/my-app.git` |
| شاخه اصلی | `main` |
| پروفایل | [github.com/Rezamoham11](https://github.com/Rezamoham11) |

### ذخیره و ارسال تغییرات (هر بار که کد عوض شد)

```bash
# ۱. ببینید چه فایل‌هایی تغییر کرده
git status

# ۲. فایل‌های تغییر یافته را آماده commit کنید
git add .

# ۳. یک commit با توضیح کوتاه بسازید
git commit -m "توضیح تغییرات شما"

# ۴. تغییرات را به GitHub بفرستید
git push
```

### مثال commitهای معمول

```bash
git commit -m "fix: رفع باگ صفحه Instructor"
git commit -m "feat: افزودن کامپوننت Banner به CourseDetail"
git commit -m "docs: به‌روزرسانی README"
```

### دریافت آخرین تغییرات از GitHub (اگر روی چند دستگاه کار می‌کنید)

```bash
git pull
```

### کلون پروژه روی کامپیوتر دیگر

```bash
git clone https://github.com/Rezamoham11/my-app.git
cd my-app
npm install
npm run dev
```

### فایل‌هایی که آپلود نمی‌شوند

طبق `.gitignore` این پوشه‌ها به GitHub نمی‌روند:

- `node_modules/` — وابستگی‌ها (با `npm install` دوباره نصب می‌شوند)
- `dist/` — خروجی build
- فایل‌های `.local` و لاگ‌ها

---

> این README بر اساس آخرین وضعیت پروژه به‌روزرسانی می‌شود. هر بار که تغییری اعمال شود، بخش **آخرین تغییرات** و سایر بخش‌های مرتبط به‌روز می‌شوند.
