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
| `/user-dashboard` | `UserDashboard` | داشبورد کاربر |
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

```bash
git status
git add .
git commit -m "docs: update README"
git push
```

اگر پروژه را روی سیستم دیگر می‌گیرید:

```bash
git clone https://github.com/Rezamoham11/my-app.git
cd my-app
npm install
npm run dev
```

---

## وضعیت فعلی

- صفحه مدرسین و جزئیات مدرس اصلاح شده‌اند.
- skills مدرسین کامل شده است.
- README با UTF-8 بازنویسی شده است.
- آخرین build موفق بوده است.