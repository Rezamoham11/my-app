import React from "react";
import Headers from "../Layouts/header/Headers";
import Footers from "../Layouts/footer/Footers";
const ArticleDetail = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
   

      {/* Main */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="overflow-hidden rounded-2xl mb-6 shadow">
          <img
            alt="۵ روش حرفه‌ای برای بهبود عملکرد برنامه‌نویسی شما"
            className="w-full h-64 object-cover"
            src="/images/blog/git.jpg"
          />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          ۵ روش حرفه‌ای برای بهبود عملکرد برنامه‌نویسی شما
        </h2>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6 items-center">
          <div className="flex items-center gap-2">
            <svg
              stroke="currentColor"
              fill="currentColor"
              stroke-width="0"
              viewBox="0 0 448 512"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg">
              <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"></path>
            </svg>
            <span>علی رضایی</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              stroke="currentColor"
              fill="currentColor"
              stroke-width="0"
              viewBox="0 0 448 512"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg">
              <path d="M0 464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V192H0v272zm320-196c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM192 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM64 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM400 64h-48V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H160V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H48C21.5 64 0 85.5 0 112v48h448v-48c0-26.5-21.5-48-48-48z"></path>
            </svg>
            <span>۱۴۰۴/۰۴/۱۰</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              stroke="currentColor"
              fill="currentColor"
              stroke-width="0"
              viewBox="0 0 512 512"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg">
              <path d="M0 252.118V48C0 21.49 21.49 0 48 0h204.118a48 48 0 0 1 33.941 14.059l211.882 211.882c18.745 18.745 18.745 49.137 0 67.882L293.823 497.941c-18.745 18.745-49.137 18.745-67.882 0L14.059 286.059A48 48 0 0 1 0 252.118zM112 64c-26.51 0-48 21.49-48 48s21.49 48 48 48 48-21.49 48-48-21.49-48-48-48z"></path>
            </svg>
            <span>برنامه‌نویسی</span>
          </div>
        </div>
        <article className="prose prose-sm sm:prose-base prose-p:text-gray-700 leading-loose max-w-none mb-10">
          <p></p>
          <p>
            اگر برنامه‌نویس هستید و می‌خواهید سرعت کدنویسی و کیفیت کارتان را
            ارتقا دهید، این مقاله برای شماست.
          </p>
          <p>
            در این مطلب، به معرفی ۵ راهکار کاربردی و حرفه‌ای برای افزایش عملکرد
            برنامه‌نویسان پرداخته‌ایم.
          </p>
          <p></p>
          <p>۱. استفاده از میانبرهای کیبورد</p>
          <p>۲. مدیریت زمان با تکنیک پومودورو</p>
          <p>۳. یادگیری ابزارهای توسعه مثل Git, Docker</p>
          <p>۴. کدنویسی تمیز با اصول SOLID</p>
          <p>۵. تمرین منظم با پروژه‌های واقعی</p>
          <p></p>
        </article>
        <div className="flex flex-wrap gap-2 mb-12">
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
            #بهره‌وری
          </span>
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
            #کدنویسی
          </span>
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
            #SOLID
          </span>
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
            #برنامه‌نویسی
          </span>
        </div>
        <div className="border-t pt-6">
          <h3 className="text-xl font-bold mb-4 text-blue-700">مقالات مرتبط</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <a
              href="/blog/2"
              className="bg-white shadow-sm rounded-xl overflow-hidden hover:shadow-md transition">
              <img
                alt="چگونه با پروژه واقعی یادگیری را عمیق‌تر کنیم؟"
                className="w-full h-40 object-cover"
                src="/images/blog/git.jpg"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-800">
                  چگونه با پروژه واقعی یادگیری را عمیق‌تر کنیم؟
                </h4>
              </div>
            </a>
            <a
              href="/blog/3"
              className="bg-white shadow-sm rounded-xl overflow-hidden hover:shadow-md transition">
              <img
                alt="راهنمای کامل استفاده از Git در تیم‌های حرفه‌ای"
                className="w-full h-40 object-cover"
                src="/images/blog/js.png"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-800">
                  راهنمای کامل استفاده از Git در تیم‌های حرفه‌ای
                </h4>
              </div>
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
   
    </div>
  );
};

export default ArticleDetail;
