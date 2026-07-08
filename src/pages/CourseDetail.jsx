/** @format */

import { FaClock, FaSignal, FaUserGraduate } from "react-icons/fa";

const CourseDetail = () => {
  return (
    <div className='bg-gray-50 min-h-screen'>
      {/* Header */}

      {/* Main Content */}
      <main className='max-w-6xl mx-auto py-12 px-6'>
        {/* Course Banner */}
        <div className='bg-white rounded-3xl overflow-hidden shadow-md'>
          <img
            src='/images/course/React.png'
            alt='آموزش جامع React از مقدماتی تا پیشرفته'
            className='w-full h-[300px] object-cover'
          />
          <div className='p-8'>
            {/* Title + Desc */}
            <h2 className='text-3xl font-bold text-gray-800 mb-4'>
              آموزش جامع React از مقدماتی تا پیشرفته
            </h2>
            <p className='text-gray-600 mb-6 leading-relaxed'>
              در این دوره، یاد می‌گیرید چگونه با React اپلیکیشن‌های مدرن، سریع و
              حرفه‌ای بسازید. از پایه شروع می‌کنیم تا ساخت پروژه‌های واقعی همراه
              با مفاهیم پیشرفته.
            </p>

            {/* Info Box */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700 mb-10'>
              <div className='flex items-center gap-2'>
                <FaClock className='text-blue-600' />
                <span>مدت دوره: ۲۰ ساعت</span>
              </div>
              <div className='flex items-center gap-2'>
                <FaSignal className='text-blue-600' />
                <span>سطح: متوسط تا پیشرفته</span>
              </div>
              <div className='flex items-center gap-2'>
                <FaUserGraduate className='text-blue-600' />
                <span>مدرس: محمد محمدی</span>
              </div>
            </div>

            {/* Instructor Box */}
            <div className='flex items-center gap-4 bg-gray-100 p-4 rounded-xl mb-10'>
              <img
                src='/images/teachers/men.jpg'
                alt='محمد محمدی'
                className='w-16 h-16 rounded-full border-2 border-blue-500'
              />
              <div>
                <h4 className='text-lg font-semibold'>محمد محمدی</h4>
                <p className='text-sm text-gray-500'>
                  برنامه‌نویس فرانت‌اند و مدرس React با بیش از ۶ سال تجربه
                </p>
              </div>
            </div>

            {/* Outline */}
            <div className='mb-10'>
              <h3 className='text-2xl font-bold mb-4 text-blue-600'>
                سرفصل‌های دوره
              </h3>
              <ul className='space-y-2 list-decimal list-inside text-gray-700'>
                <li className='bg-white p-2 px-4 rounded-lg shadow-sm border'>
                  آشنایی با JSX و کامپوننت‌ها
                </li>
                <li className='bg-white p-2 px-4 rounded-lg shadow-sm border'>
                  مدیریت state و props
                </li>
                <li className='bg-white p-2 px-4 rounded-lg shadow-sm border'>
                  استفاده از useEffect و lifecycle
                </li>
                <li className='bg-white p-2 px-4 rounded-lg shadow-sm border'>
                  مسیریابی با React Router
                </li>
                <li className='bg-white p-2 px-4 rounded-lg shadow-sm border'>
                  ساخت پروژه Todo App
                </li>
                <li className='bg-white p-2 px-4 rounded-lg shadow-sm border'>
                  اتصال به API و مدیریت درخواست‌ها
                </li>
                <li className='bg-white p-2 px-4 rounded-lg shadow-sm border'>
                  مباحث پیشرفته: Context, Custom Hooks, Performance
                </li>
                <li className='bg-white p-2 px-4 rounded-lg shadow-sm border'>
                  پروژه نهایی: پنل کاربری حرفه‌ای
                </li>
              </ul>
            </div>

            {/* Enroll Section */}
            <div className='bg-blue-50 border border-blue-200 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center'>
              <div className='mb-4 sm:mb-0'>
                <h4 className='text-xl font-bold text-blue-700 mb-1'>
                  قیمت دوره
                </h4>
                <p className='text-2xl font-semibold'>۳۵۰,۰۰۰ تومان</p>
              </div>
              <button className='bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition'>
                ثبت‌نام در دوره
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
    </div>
  );
};

export default CourseDetail;
