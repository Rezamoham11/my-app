# DevLearn - پلتفرم آموزش برنامه‌نویسی

DevLearn یک پروژه‌ی **Single Page Application (SPA)** فارسی برای نمایش دوره‌ها، مقاله‌ها، مدرسین، جزئیات دوره، جزئیات مدرس و بخش‌های پایه‌ی حساب کاربری است. این پروژه با React و Vite ساخته شده و داده‌ها فعلاً به صورت استاتیک داخل پوشه‌ی `src/data` نگهداری می‌شوند.

مخزن GitHub: [github.com/Rezamoham11/my-app](https://github.com/Rezamoham11/my-app)

---

## آخرین گزارش‌ها

| تاریخ | بخش | گزارش |
| --- | --- | --- |
| ۱۴۰۵/۰۴/۲۳ | `src/data/teachers.js` | مهارت‌های مدرسین کامل شد؛ آیتم‌های خالی و فاصله‌های اضافه در آرایه‌ی `skills` حذف شدند. |
| ۱۴۰۵/۰۴/۲۳ | `src/pages/InstructorDetail.jsx` | صفحه‌ی جزئیات مدرس با `useParams` به مسیر `/instructor/:instructorId` وصل شد و خطای صفحه سفید رفع شد. |
| ۱۴۰۵/۰۴/۲۳ | `src/components/commons/instructor/Profile.jsx` | خطای تایپی `teache.name` به `teacher.name` اصلاح شد. |
| ۱۴۰۵/۰۴/۲۳ | `src/components/commons/instructor/Courses.jsx` | نمایش دوره‌های هر مدرس از حالت تک‌دوره‌ای به لیست دوره‌ها تغییر کرد و حالت بدون دوره هم مدیریت شد. |
| ۱۴۰۵/۰۴/۲۳ | `src/components/ui/InstructorCard.jsx` | لینک کارت مدرس از `/instructor/${teacher.id}` ساخته می‌شود تا کاربر وارد صفحه‌ی جزئیات همان مدرس شود. |
| ۱۴۰۵/۰۴/۲۳ | `src/components/commons/instructor/MainTemp.jsx` | کارت‌های مدرسین داخل grid قرار گرفتند و با `justify-items-center` وسط‌چین شدند. |
| ۱۴۰۵/۰۴/۲۳ | Build | بعد از تغییرات، دستور `npm run build` با موفقیت اجرا شد. |
| ۱۴۰۵/۰۴/۲۴ | `src/context/CartContext.jsx` | مدیریت سبد خرید با Context API پیاده‌سازی شد و state سبد خرید در سطح اپ مشترک گردید. |
| ۱۴۰۵/۰۴/۲۴ | `src/components/ui/Basket.jsx` | تعداد آیتم‌های سبد خرید در آیکون سبد نمایش داده می‌شود. |
| ۱۴۰۵/۰۴/۲۴ | `src/pages/Cart.jsx` و `src/components/cart/*` | صفحه سبد خرید با نمایش آیتم‌ها، قیمت هر مورد و خلاصه سفارش آماده شد. |
| ۱۴۰۵/۰۴/۲۴ | `src/context/UserContext.jsx` | منطق لاگین با بررسی ایمیل و رمز عبور در Context پیاده‌سازی شد و اطلاعات کاربر ذخیره می‌شود. |
| ۱۴۰۵/۰۴/۲۴ | `src/components/login/Form.jsx` | فرم ورود با مدیریت خطا، submit منطقی و هدایت به داشبورد تکمیل شد. |
| ۱۴۰۵/۰۴/۲۴ | `src/components/register/Form.jsx` و `src/context/AuthContext.jsx` | فرم ثبت‌نام با stateهای مربوطه و Context جدید برای ثبت کاربر آماده شد. |
| ۱۴۰۵/۰۴/۲۵ | `src/context/UserContext.jsx` | فیلد `purchasedCourses` به شیء کاربرِ لاگین‌شده اضافه شد تا دوره‌های خریداری‌شده در داشبورد قابل دسترس باشند. |
| ۱۴۰۵/۰۴/۲۵ | `src/components/dashboard/Course.jsx` | فیلتر اشتباه `c.includes(course.id)` اصلاح شد به `courses.filter(c => purchasedCourses.includes(c.id))` و `key` به لیست اضافه شد. |
| ۱۴۰۵/۰۴/۲۵ | `src/pages/UserDashboard.jsx` | صفحه ایندکس داشبورد کامل شد تا دوره‌های کاربر را مستقیماً در `/user-dashboard` نمایش دهد (به‌همراه پیام حالت خالی). |
| ۱۴۰۵/۰۴/۲۵ | `src/main.jsx` | `AuthProvider` اضافی حذف شد تا تداخل دو Context (User و Auth) برطرف گردد؛ فقط `UserProvider` و `CartProvider` باقی ماندند. |
| ۱۴۰۵/۰۴/۲۵ | `src/Layouts/Main/DashboardLayout.jsx` و `src/routes/Router.jsx` | غلط املایی `DashbordLayout` به `DashboardLayout` اصلاح شد (نام کامپوننت و importها). |
| ۱۴۰۵/۰۴/۲۵ | Build | بعد از اصلاحات داشبورد، `npm run build` با موفقیت اجرا شد (۰ خطا). |

---

## مدیریت سبد خرید با Context API

در این نسخه، سبد خرید با استفاده از Context API مدیریت می‌شود تا داده‌ها در کل برنامه به‌صورت مشترک و بدون نیاز به prop‌زدن دسترسی‌پذیر باشند.

### کارهای انجام‌شده

- `CartProvider` در `src/context/CartContext.jsx` ایجاد شد تا وضعیت سبد خرید در سطح اپ پیگیری شود.
- تابع `addToCard(course)` برای افزودن دوره به سبد خرید اضافه شد.
- در `src/components/ui/Basket.jsx` تعداد آیتم‌های موجود در سبد خرید در آیکون سبد نمایش داده می‌شود.
- در `src/pages/Cart.jsx` و کامپوننت‌های مربوط به `src/components/cart/` آیتم‌های انتخاب‌شده در صفحه سبد خرید نمایش داده می‌شوند.
- خلاصه سفارش شامل تعداد آیتم‌ها و مبلغ قابل پرداخت در صفحه سبد خرید قابل مشاهده است.

### جریان کار

1. کاربر روی دکمه ثبت‌نام دوره کلیک می‌کند.
2. داده‌ی دوره به `CartContext` ارسال می‌شود.
3. `cartItems` در Provider به‌روز می‌شود.
4. کامپوننت‌های Basket و Cart از همان state استفاده می‌کنند و اطلاعات را نمایش می‌دهند.

---

## منطق ورود و ثبت‌نام با Context API

در این نسخه، فرآیند ورود و ثبت‌نام نیز به‌صورت منظم و قابل توسعه در سطح اپ پیاده‌سازی شده است.

### کارهای انجام‌شده

- در `src/context/UserContext.jsx` منطق احراز هویت برای ورود با بررسی ایمیل و رمز عبور ایجاد شد.
- اطلاعات کاربر در state مدیریت می‌شود و در صورت ورود موفق، داده‌های کاربر در Context در دسترس قرار می‌گیرد.
- فرم ورود در `src/components/login/Form.jsx` با مدیریت خطا و انتقال به صفحه داشبورد به‌روزرسانی شد.
- فرم ثبت‌نام در `src/components/register/Form.jsx` به Context جدید در `src/context/AuthContext.jsx` متصل شد.
- مسیر ورود موفق به صفحه `/user-dashboard` هدایت می‌شود.

### جریان کار

1. کاربر اطلاعات خود را در فرم ورود یا ثبت‌نام وارد می‌کند.
2. داده‌ها به Context ارسال می‌شوند.
3. اگر اطلاعات معتبر باشد، state کاربر پر می‌شود و برنامه به صفحه مربوطه هدایت می‌شود.
4. در صورت خطا، پیام مناسب به کاربر نمایش داده می‌شود.

---

## داشبورد کاربر (User Dashboard)

داشبورد کاربر از طریق مسیر `/user-dashboard` در دسترس است و با `ProtectedRoute` محافظت می‌شود (اگر کاربر لاگین نباشد به `/login` هدایت می‌شود). ساختار آن شامل یک سایدبار (`DashboardLayout`) و محتوای داینامیک با `Outlet` است.

### کارهای انجام‌شده

- **احراز هویت در داشبورد**: `ProtectedRoute` وضعیت لاگین را از `UserContext` می‌خواند و دسترسی غیرمجاز را مسدود می‌کند.
- **نمایش دوره‌های خریداری‌شده**: در `src/pages/UserDashboard.jsx` و `src/components/dashboard/Course.jsx`، دوره‌های کاربر با فیلتر کردن `courses` بر اساس آرایه‌ی `purchasedCourses` (که از `UserContext` می‌آید) نمایش داده می‌شوند.
- **ارسال `purchasedCourses` در هنگام لاگین**: در `src/context/UserContext.jsx`، هنگام ورود موفق فیلد `purchasedCourses` نیز از داده‌های کاربر (`users.js`) به Context ارسال می‌شود.
- **صفحه ایندکس داشبورد**: `/user-dashboard` مستقیماً لیست دوره‌های کاربر را نمایش می‌دهد؛ همچنین زیرمسیر `/user-dashboard/course` همین کار را از طریق کامپوننت `Course.jsx` انجام می‌دهد.
- **رفع تداخل Context**: `AuthProvider` اضافی از `main.jsx` حذف شد چون باعث سردرگمی بین دو منبع state کاربر (`UserContext` و `AuthContext`) می‌شد.

### زیرمسیرهای داشبورد

| مسیر | کامپوننت | وضعیت |
| --- | --- | --- |
| `/user-dashboard` (index) | `UserDashboard` | فعال — نمایش دوره‌های کاربر |
| `/user-dashboard/course` | `dashboard/Course` | فعال — نمایش دوره‌ها با کارت و نوار پیشرفت |
| `/user-dashboard/profile` | `dashboard/Profile` | خالی (فقط عنوان) |
| `/user-dashboard/settings` | `dashboard/Setting` | خالی (فقط عنوان) |
| `/user-dashboard/transactions` | `dashboard/Transaction` | خالی (فقط عنوان) |
| `/user-dashboard/notifications` | `dashboard/Notification` | خالی (فقط عنوان) |

### جریان کار

1. کاربر وارد `/login` می‌شود و ایمیل/رمز را وارد می‌کند.
2. `UserContext.isLogin` کاربر را در `users.js` پیدا می‌کند و state را شامل `purchasedCourses` ست می‌کند.
3. کاربر به `/user-dashboard` هدایت می‌شود.
4. `UserDashboard` آرایه‌ی `purchasedCourses` را از Context می‌خواند و دوره‌های مرتبط را از `courses.js` فیلتر و نمایش می‌دهد.

### نمونه کاربر تست

```txt
ایمیل: ali.rezaei@example.com
رمز:   123
دوره‌های خریداری‌شده: 1 و 3
```

---

## تکنولوژی‌ها

| ابزار | کاربرد |
| --- | --- |
| React 19 | ساخت رابط کاربری کامپوننت‌محور |
| Vite 8 | اجرای dev server و build سریع |
| React Router DOM 7 | مسیریابی SPA و مسیرهای داینامیک |
| Tailwind CSS 4 | استایل‌دهی سریع با utility classها |
| React Icons | نمایش آیکن‌ها مثل شبکه‌های اجتماعی |
| ESLint | بررسی خطاها و importهای اضافه |

---

## نصب و اجرا

```bash
npm install
npm run dev
```

بعد از اجرای dev server، پروژه معمولاً روی این آدرس باز می‌شود:

```txt
http://localhost:5173
```

اگر پورت `5173` اشغال باشد، Vite خودش پورت بعدی مثل `5174` را انتخاب می‌کند.

---

## اسکریپت‌ها

```bash
npm run dev      # اجرای پروژه در حالت توسعه
npm run build    # ساخت نسخه production
npm run preview  # پیش‌نمایش خروجی build
npm run lint     # بررسی کد با ESLint
```

---

## قابلیت‌های فعلی

- صفحه اصلی شامل Hero، دسته‌بندی‌ها، دوره‌های محبوب و مقاله‌ها
- لیست دوره‌ها و صفحه جزئیات دوره
- لیست مدرسین و صفحه جزئیات مدرس
- نمایش مهارت‌های مدرسین
- نمایش دوره‌های مرتبط با هر مدرس بر اساس `teacherId`
- صفحه مقاله‌ها و جزئیات مقاله
- صفحات ورود، ثبت‌نام، سبد خرید و داشبورد کاربر
- منطق احراز هویت با Context برای ورود و ثبت‌نام
- داشبورد کاربر با نمایش دوره‌های خریداری‌شده (محافظت‌شده با ProtectedRoute)
- مدیریت مسیرهای اشتباه با صفحه `NotFound`

---

## ساختار پروژه

```txt
src/
├── App.jsx
├── main.jsx
├── routes/
│   └── Router.jsx
├── Layouts/
│   ├── MainLayout.jsx
│   ├── header/Headers.jsx
│   └── footer/Footers.jsx
├── pages/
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
│   ├── home/
│   ├── ui/
│   └── commons/
│       ├── about/
│       ├── articles/
│       ├── courses/
│       └── instructor/
├── data/
│   ├── articles.js
│   ├── categories.js
│   ├── courses.js
│   ├── menuItems.js
│   ├── teachers.js
│   └── users.js
└── styles/
    ├── index.css
    ├── preflight.css
    ├── base/
    ├── components/
    ├── fonts/
    ├── theme/
    └── utilities/
```

---

## مسیرها

مسیرها در `src/routes/Router.jsx` تعریف شده‌اند:

| مسیر | صفحه | توضیح |
| --- | --- | --- |
| `/` | `Home` | صفحه اصلی |
| `/about` | `About` | درباره ما |
| `/courses` | `Courses` | لیست دوره‌ها |
| `/course/:courseId` | `CourseDetail` | جزئیات دوره |
| `/instructor` | `Instructor` | لیست مدرسین |
| `/instructor/:instructorId` | `InstructorDetail` | جزئیات مدرس |
| `/article` | `Article` | لیست مقاله‌ها |
| `/article/:articleId` | `ArticleDetail` | جزئیات مقاله |
| `/cart` | `Cart` | سبد خرید |
| `/login` | `LoginPage` | ورود |
| `/register` | `RegisterPage` | ثبت‌نام |
| `/user-dashboard` | `UserDashboard` | داشبورد کاربر (لیست دوره‌ها) |
| `/user-dashboard/course` | `Course` | دوره‌های خریداری‌شده |
| `/user-dashboard/profile` | `Profile` | پروفایل (در حال تکمیل) |
| `/user-dashboard/settings` | `Setting` | تنظیمات (در حال تکمیل) |
| `/user-dashboard/transactions` | `Transaction` | تراکنش‌ها (در حال تکمیل) |
| `/user-dashboard/notifications` | `Notification` | اعلان‌ها (در حال تکمیل) |
| `*` | `NotFound` | مسیرهای نامعتبر |

---

## نکته مهم درباره `useParams`

در مسیرهای داینامیک، نام پارامتر باید با چیزی که در route نوشته شده یکی باشد.

مثلاً route صفحه مدرس این است:

```jsx
<Route path="instructor/:instructorId" element={<InstructorDetail />} />
```

پس داخل `InstructorDetail.jsx` باید این‌طور مقدار را بگیریم:

```jsx
const { instructorId } = useParams();
```

بعد با همان مقدار، مدرس مورد نظر از `teachers.js` پیدا می‌شود:


```jsx
const teacher = teachers.find((item) => item.id === Number(instructorId));
```

و دوره‌های همان مدرس از `courses.js` فیلتر می‌شوند:

```jsx
const teacherCourses = courses.filter(
  (item) => item.teacherId === Number(instructorId)
);
```

اگر به جای `instructorId` از `id` استفاده شود، مقدار `undefined` می‌شود و صفحه ممکن است سفید شود یا مدرس پیدا نشود.

---

## داده‌های مدرسین

داده‌های مدرسین در `src/data/teachers.js` نگهداری می‌شوند. هر مدرس این فیلدها را دارد:

```js
{
  id: 1,
  name: "زهرا رضایی",
  specialty: "توسعه فرانت‌اند - React",
  bio: "بیش از 5 سال سابقه در حوزه فرانت",
  image: "/images/teachers/1.png",
  instagram: "https://instagram.com/mohammadi",
  linkedin: "https://linkedin.com/in/mohammadi",
  twitter: "#",
  skills: ["HTML", "CSS", "JavaScript", "React", "UI/UX", "Tailwind", "Git"],
}
```

مهارت‌ها در صفحه جزئیات مدرس توسط کامپوننت `Skills.jsx` نمایش داده می‌شوند.

---

## جریان صفحه مدرسین

1. در صفحه `/instructor`، داده‌ها از `teachers.js` خوانده می‌شوند.
2. `MainTemp.jsx` با `map` برای هر مدرس یک `InstructorCard` می‌سازد.
3. هر کارت به مسیر `/instructor/${teacher.id}` لینک می‌شود.
4. در `InstructorDetail.jsx`، مقدار `instructorId` از URL گرفته می‌شود.
5. مدرس از `teachers.js` پیدا می‌شود.
6. دوره‌های مدرس با `teacherId` از `courses.js` فیلتر می‌شوند.
7. اطلاعات در سه کامپوننت نمایش داده می‌شود: `Profile`، `Skills` و `Courses`.

---

## کامپوننت‌های مهم مدرسین

| کامپوننت | مسیر | وظیفه |
| --- | --- | --- |
| `InstructorCard` | `src/components/ui/InstructorCard.jsx` | کارت مدرس در صفحه لیست مدرسین |
| `MainTemp` | `src/components/commons/instructor/MainTemp.jsx` | چیدمان grid مدرسین |
| `Profile` | `src/components/commons/instructor/Profile.jsx` | نمایش تصویر، نام، bio و لینک‌های اجتماعی مدرس |
| `Skills` | `src/components/commons/instructor/Skills.jsx` | نمایش مهارت‌های مدرس |
| `Courses` | `src/components/commons/instructor/Courses.jsx` | نمایش دوره‌های تدریسی مدرس |

---

## نکته‌های خطایابی صفحه سفید

اگر صفحه سفید شد، معمولاً یکی از این‌ها عامل است:

- اسم import با اسم فایل یکی نیست.
- متغیری در JSX استفاده شده ولی تعریف نشده است.
- نام پارامتر `useParams` با route یکی نیست.
- کامپوننتی `return` ندارد.
- داده‌ای مثل `teacher` یا `course` پیدا نشده ولی مستقیم از آن استفاده شده است.
- typo در JSX وجود دارد، مثل `teache.name` به جای `teacher.name`.

برای بررسی سریع:

```bash
npm run build
npm run lint
```

همچنین Console مرورگر دقیق‌ترین خطای runtime را نشان می‌دهد.

---

## نکته‌های توسعه

- کامپوننت‌های React را با PascalCase نام‌گذاری کنید.
- routeهای داینامیک را با `useParams` بخوانید.
- اگر داده ممکن است پیدا نشود، قبل از رندر از `NotFound` یا پیام مناسب استفاده کنید.
- برای لینک داخلی از `Link` یا `NavLink` از `react-router-dom` استفاده کنید.
- تصاویر عمومی در مسیر `public/images/...` قرار دارند و با آدرس `/images/...` استفاده می‌شوند.
- بعد از تغییرات مهم، `npm run build` را اجرا کنید.

---

## راهنمای Git

### 1) مشاهده تغییرات

```bash
git status
```

### 2) ثبت تغییرات

```bash
git add .
git commit -m "docs: update README"
```

### 3) ارسال به GitHub

```bash
git push origin main
```

### 4) دریافت نسخه‌ی پروژه از GitHub روی سیستم دیگر

```bash
git clone https://github.com/Rezamoham11/my-app.git
cd my-app
npm install
npm run dev
```

> اگر روی شاخه‌ای دیگر کار می‌کنید، به‌جای `main` از نام شاخه‌ی خود استفاده کنید.

---

## وضعیت فعلی

- صفحه مدرسین و جزئیات مدرس اصلاح شده‌اند.
- مهارت‌های مدرسین کامل شده‌اند.
- سبد خرید با Context API پیاده‌سازی شده است.
- ذخیره سبد خرید در `localStorage` با `useEffect` فعال است (بازیابی خودکار در لود).
- آیتم‌های سبد خرید در صفحه Cart نمایش داده می‌شوند.
- حذف آیتم از سبد خرید فعال شده است.
- خلاصه سفارش با تعداد آیتم‌ها و مبلغ قابل پرداخت به‌روز می‌شود.
- منطق ورود با Context و داده‌های کاربر پیاده‌سازی شده است.
- فرم ورود با مدیریت خطا و هدایت به داشبورد آماده شده است.
- فرم ثبت‌نام با Context جدید و state مربوطه پیاده‌سازی شده است.
- داشبورد کاربر با `ProtectedRoute` محافظت می‌شود.
- صفحات ورود و ثبت‌نام با `ProtectedGuest` محافظت می‌شوند (اگر کاربر لاگین باشد به داشبورد هدایت می‌شود).
- دوره‌های خریداری‌شده در `/user-dashboard` و `/user-dashboard/course` نمایش داده می‌شوند.
- فیلد `purchasedCourses` در هنگام لاگین به Context ارسال می‌شود.
- سایدبار داشبورد (`DashboardLayout`) با `NavLink` فعال و `Outlet` برای محتوای داینامیک.
- تداخل `AuthProvider` و `UserProvider` برطرف شده است (فقط `UserProvider` باقی ماند).
- غلط املایی `DashbordLayout` به `DashboardLayout` اصلاح شد.
- **پیاده‌سازی کامل:** صفحات خالی داشبورد به صفحات کامل تبدیل شده‌اند:
  - `src/components/dashboard/Course.jsx`: نمایش دوره‌های خریداری‌شده با کارت و نوار پیشرفت
  - `src/components/dashboard/Profile.jsx`: صفحه پروفایل کامل با اطلاعات کاربر و پیام حالت خالی
  - `src/components/dashboard/Setting.jsx`: صفحه تنظیمات کاربر
  - `src/components/dashboard/Transaction.jsx`: نمایش تاریخچه تراکنش‌ها
  - `src/components/dashboard/Notification.jsx`: لیست اعلان‌ها
- **فرم‌های احراز هویت کامل:**
  - `src/components/login/Form.jsx`: فرم ورود کامل با مدیریت خطا و هدایت به داشبورد
  - `src/components/register/Form.jsx`: فرم ثبت‌نام با تأیید رمز عبور، fullName و state مربوطه
- **Contextهای احراز هویت کامل:**
  - `src/context/UserContext.jsx`: احراز هویت لاگین با localStorage و ذخیره purchasedCourses
  - `src/context/AuthContext.jsx`: Context جداگانه برای ثبت‌نام (قبلاً AuthProvider اضافی بود که بعداً حذف شد)
- **آپدیت Routes:**
  - `src/routes/Router.jsx`: تمام مسیرهای جدید اضافه شده (dashboard profile، transactions، notifications، settings)
- **به‌روزرسانی Pages:**
  - `src/pages/UserDashboard.jsx`: نمایش مستقیم دوره‌های کاربر
  - `src/pages/LoginPage.jsx` و `src/pages/RegisterPage.jsx`: استفاده کامل از فرم‌های جدید
- README به‌روزرسانی و روشن‌تر شده است.
- آخرین build با موفقیت اجرا شده است.

### باگ شناخته‌شده

- در `src/context/UserContext.jsx`، دستور `localStorage.setItem` بعد از `return` قرار گرفته و هیچ‌وقت اجرا نمی‌شود. ذخیره کاربر در `localStorage` هنوز فعال نیست.

---

## مواردی که در دوره خوانده شده ولی هنوز در پروژه پیاده نشده

| مورد | توضیح | وضعیت |
| --- | --- | --- |
| `useEffect` برای localStorage کاربر | ذخیره و بازیابی اطلاعات کاربر در لود | باگ دارد (ست‌آیتم بعد از ریترن) |
| `useReducer` | state پیچیده‌تر سبد خرید یا داشبورد | فعلاً useState است |
| `useRef` | دسترسی به DOM یا جلوگیری از re-render | فعلاً استفاده نشده |
| Custom Hooks (`useAuth`, `useCart`) | استخراج منطق به هوک‌های قابل استفاده مجدد | فعلاً داخل Context هست |
| `React-Hook-Form` + `Yup` | اعتبارسنجی حرفه‌ای فرم‌ها | فعلاً اعتبارسنجی دستی است |
| صفحات خالی داشبورد | Profile, Settings, Transactions, Notifications | **همه کامل شده‌اند** |

---

## مسیر پیشنهادی تکمیل پروژه (بر اساس دوره)

1. رفع باگ `localStorage` در `UserContext` و ذخیره‌ی کامل کاربر در `localStorage`.
2. ساخت Custom Hooks مثل `useAuth` و `useCart` (فصل ۱۲).
3. ارتقای `CartContext` به `useReducer` (فصل ۱۳).
4. تکمیل فرم‌های داشبورد با `React-Hook-Form` + `Yup` (فصل ۱۰).
5. (DONE) پیاده‌سازی صفحات خالی داشبورد (Profile, Settings, Transactions, Notifications).