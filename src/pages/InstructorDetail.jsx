import Profile from "../components/commons/instructor/Profile";
import Skills from "../components/commons/instructor/Skills";
import Courses from "../components/commons/instructor/Courses";
import { useParams } from "react-router-dom";
import teachers from "../data/teachers";
import courses from "../data/courses";
import NotFound from "./NotFound";

const InstructorDetail = () => {
  const { instructorId } = useParams();
  const teacher = teachers.find((item) => item.id === Number(instructorId));
  const teacherCourses = courses.filter(
    (item) => item.teacherId === Number(instructorId)
  );

  if (!teacher) {
    return <NotFound />;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <main className="max-w-5xl mx-auto px-6 py-12">
        <Profile teacher={teacher} />
        <Skills skills={teacher.skills || []} />
        <Courses courses={teacherCourses} />
      </main>
    </div>
  );
};

export default InstructorDetail;