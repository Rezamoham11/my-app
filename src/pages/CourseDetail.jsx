/** @format */

import { useParams } from "react-router-dom";
import Banner from "../components/commons/courses/Banner";
import Title from "../components/commons/courses/Title";
import Information from "../components/commons/courses/Information";
import CourseInstructor from "../components/commons/courses/CourseInstructor";
import Season from "../components/commons/courses/Season";
import Price from "../components/commons/courses/Price";
import courses from "../data/courses";
import NotFound from "./NotFound";

const CourseDetail = () => {
  const { courseId } = useParams();
  const course = courses.find((item) => item.id === Number(courseId));

  if (!course) {
    return <NotFound />;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="max-w-6xl mx-auto py-12 px-6">
        <div className="bg-white rounded-3xl overflow-hidden shadow-md">
          <Banner image={course.image} title={course.title} />
          <div className="p-8">
            <Title title={course.title} description={course.description} />
            <Information
              duration={course.duration}
              level={course.level}
              teacher={course.teacher.name}
            />
            <CourseInstructor teacher={course.teacher} />
            <Season outline={course.outline} />
            <Price price={course.price} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;
