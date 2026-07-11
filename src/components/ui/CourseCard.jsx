/** @format */

import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <Link to={`/course/${course.id}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-md transition">
        <img
          src={course.image}
          alt={course.title}
          className="rounded-t-lg h-48 w-full object-cover"
        />
        <div className="p-4">
          <h4 className="text-lg font-semibold">{course.title}</h4>
          <p className="text-sm my-3 text-gray-600">
            مدرس: {course.teacher.name}
          </p>
          <p className="text-blue-600 mt-2 font-bold">
            {course.price.toLocaleString("fa-IR")} تومان
          </p>
        </div>
      </div>
    </Link>
  );
}
