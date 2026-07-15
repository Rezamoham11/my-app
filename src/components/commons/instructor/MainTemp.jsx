import InstructorCard from "../../ui/InstructorCard";
import teachers from "../../../data/teachers";


export default function MainTemp() {
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold text-center mb-12">مدرسین ما</h2>

          
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
            {teachers.map((teacher) => (
              <InstructorCard teacher={teacher} key={teacher.id} />
            ))}
          </div>
        </main>
      </div>
    </>
  );
}