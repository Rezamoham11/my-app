/** @format */

const Courses = () => {
  return (
    <div className='min-h-screen bg-gray-50 flex flex-col'>
      {/* Main Content */}
      <main className='flex-grow w-[42rem] mx-auto px-6 py-16'>
        <h2 className='text-4xl font-bold mb-10 text-center'>
          دوره‌های آموزشی
        </h2>

        <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-8'>
          {/* دوره ۱ */}
          <div className='bg-white rounded-lg shadow hover:shadow-lg transition p-5 flex flex-col'>
            <img
              src='/images/course/React.png'
              alt='دوره جامع React'
              className='rounded-md h-60 w-full object-cover mb-4'
            />
            <h3 className='text-xl font-semibold mb-2'>دوره جامع React</h3>
            <p className='text-gray-600 mb-1'>مدرس: محمد محمدی</p>
            <p className='text-blue-600 font-bold mb-4'>رایگان</p>
            <button className='mt-auto bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition'>
              مشاهده دوره
            </button>
          </div>

          {/* دوره ۲ */}
          <div className='bg-white rounded-lg shadow hover:shadow-lg transition p-5 flex flex-col'>
            <img
              src='/images/course/python.webp'
              alt='پایتون برای یادگیری ماشین'
              className='rounded-md h-60 w-full object-cover mb-4'
            />
            <h3 className='text-xl font-semibold mb-2'>
              پایتون برای یادگیری ماشین
            </h3>
            <p className='text-gray-600 mb-1'>مدرس: زهرا رضایی</p>
            <p className='text-blue-600 font-bold mb-4'>۳۵۰,۰۰۰ تومان</p>
            <button className='mt-auto bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition'>
              مشاهده دوره
            </button>
          </div>

          {/* دوره ۳ */}
          <div className='bg-white rounded-lg shadow hover:shadow-lg transition p-5 flex flex-col'>
            <img
              src='/images/course/React.png'
              alt='مبانی امنیت وب'
              className='rounded-md h-60 w-full object-cover mb-4'
            />
            <h3 className='text-xl font-semibold mb-2'>مبانی امنیت وب</h3>
            <p className='text-gray-600 mb-1'>مدرس: علی حسینی</p>
            <p className='text-blue-600 font-bold mb-4'>۲۲۰,۰۰۰ تومان</p>
            <button className='mt-auto bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition'>
              مشاهده دوره
            </button>
          </div>

          {/* دوره ۴ */}
          <div className='bg-white rounded-lg shadow hover:shadow-lg transition p-5 flex flex-col'>
            <img
              src='/images/course/React.png'
              alt='مبانی امنیت وب'
              className='rounded-md h-60 w-full object-cover mb-4'
            />
            <h3 className='text-xl font-semibold mb-2'>مبانی امنیت وب</h3>
            <p className='text-gray-600 mb-1'>مدرس: علی حسینی</p>
            <p className='text-blue-600 font-bold mb-4'>۲۲۰,۰۰۰ تومان</p>
            <button className='mt-auto bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition'>
              مشاهده دوره
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Courses;
