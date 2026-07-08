import React from "react";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
  import { FaBook, FaUser, FaCog, FaSignOutAlt, FaBell, FaCreditCard } from "react-icons/fa";
  import Headers from "../Layouts/header/Headers";
import Footers from "../Layouts/footer/Footers";
const InstructorDetail = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
    

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Profile Card */}
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col sm:flex-row gap-8 items-center sm:items-start">
          <img
            src="/images/teachers/men.jpg"
            alt="مریم صادقی"
            className="w-40 h-40 object-cover rounded-full shadow"
          />
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">مریم صادقی</h2>
            <p className="text-gray-600 leading-loose whitespace-pre-line">
              من مریم صادقی هستم، مدرس تخصصی فرانت‌اند با بیش از ۸ سال سابقه در
              آموزش JavaScript، React و طراحی رابط کاربری. هدفم کمک به
              توسعه‌دهندگان برای تبدیل شدن به برنامه‌نویس‌های حرفه‌ای و خلاقه.
            </p>
            <div className="flex gap-4 text-xl text-gray-600 mt-2">
              <a
                href="https://instagram.com/maryam.dev"
                target="_blank"
                rel="noreferrer">
                <FaInstagram className="hover:text-pink-500 transition" />
              </a>
              <a
                href="https://linkedin.com/in/maryamdev"
                target="_blank"
                rel="noreferrer">
                <FaLinkedin className="hover:text-blue-700 transition" />
              </a>
              <a
                href="https://twitter.com/maryamdev"
                target="_blank"
                rel="noreferrer">
                <FaTwitter className="hover:text-blue-400 transition" />
              </a>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-10">
          <h3 className="text-xl font-semibold text-blue-700 mb-4">
            مهارت‌ها و تخصص‌ها
          </h3>
          <div className="flex flex-wrap gap-3">
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
              HTML
            </span>
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
              CSS
            </span>
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
              JavaScript
            </span>
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
              React
            </span>
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
              UI/UX
            </span>
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
              Tailwind
            </span>
            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
              Git
            </span>
          </div>
        </div>

        {/* Courses */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-blue-700 mb-6">
            دوره‌های تدریسی
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <a
              href="/courses/1"
              className="bg-white shadow-sm rounded-xl hover:shadow-md transition overflow-hidden">
              <img
                src="/images/course/python.webp"
                alt="آموزش جامع React از صفر تا پیشرفته"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-800">
                  آموزش جامع React از صفر تا پیشرفته
                </h4>
              </div>
            </a>

            <a
              href="/courses/2"
              className="bg-white shadow-sm rounded-xl hover:shadow-md transition overflow-hidden">
              <img
                src="/images/course/React.png"
                alt="دوره تخصصی طراحی رابط کاربری با Tailwind"
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-800">
                  دوره تخصصی طراحی رابط کاربری با Tailwind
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

export default InstructorDetail;
