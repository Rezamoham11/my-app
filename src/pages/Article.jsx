import React from "react";
import { FaSearch } from "react-icons/fa";

const Article = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-8 py-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-2">
          همه مقالات
        </h1>
        <p className="text-gray-500 text-sm sm:text-base">
          جدیدترین و کاربردی‌ترین مقالات برنامه‌نویسی را اینجا بخوان
        </p>
      </div>

      <div className="max-w-xl mx-auto mb-8 relative">
        <FaSearch className="absolute right-4 top-3.5 text-gray-400" />
        <input
          type="text"
          placeholder="جستجو در مقالات..."
          className="w-full py-3 pr-10 pl-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden transition hover:shadow-xl">
          <img
            alt="۱۰ تکنیک حرفه‌ای Tailwind CSS"
            className="w-full h-48 object-cover"
            src="/images/article2.jpg"
          />
          <div className="p-5 flex flex-col gap-2">
            <span className="text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full w-fit font-semibold">
              Tailwind CSS
            </span>
            <h2 className="font-bold text-lg text-gray-800 hover:text-indigo-600 transition line-clamp-2">
              ۱۰ تکنیک حرفه‌ای Tailwind CSS
            </h2>
            <p className="text-sm text-gray-500 line-clamp-3">
              اگر با Tailwind CSS کار می‌کنی این تکنیک‌ها باعث می‌شن رابط کارت
              خیلی سریع‌تر و زیباتر بشه...
            </p>
            <div className="text-xs text-gray-400 mt-3">
              <span>ندا حیدری</span> | <span>۱۴۰۴/۰۳/۲۹</span>
            </div>
            <a
              href="/articles/2"
              className="flex gap-2 text-sm text-indigo-600 mt-2 hover:underline font-medium w-fit">
              مطالعه مقاله
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Article;
