/** @format */

import courses from "../data/courses";
import CourseCard from "../components/ui/CourseCard";

const Courses = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <section className="grow max-w-6xl mx-auto px-6 py-16 w-full">
        <h2 className="text-4xl font-bold mb-10 text-center">
          دوره‌های آموزشی
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
        </div>
      </section>
    </div>
  );
};

export default Courses;
