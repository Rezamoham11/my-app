import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
export default function InstructorCard({teacher})
{
    return (
        <div
          className="bg-white rounded-xl shadow-md p-5 flex flex-col items-center text-center hover:shadow-lg transition">
        <Link to={`/instructor/${teacher.id}`}> <img
            src={teacher.image}
            alt={teacher.name}
            className="rounded-full w-32 h-32 object-cover border-4 border-blue-500 mb-4"
          />
          <h3 className="text-xl font-semibold mb-1">{teacher.name}</h3>
          <p className="text-gray-600 mb-4">{teacher.specialty}</p></Link>
         
          <div className="flex gap-4 text-blue-600 text-lg">
            {teacher.instagram && (
              <a
                href={teacher.instagram}
                target="_blank"
                rel="noopener noreferrer">
                <FaInstagram />
              </a>
            )}
            {teacher.linkedin && (
              <a
                href={teacher.linkedin}
                target="_blank"
                rel="noopener noreferrer">
                <FaLinkedin />
              </a>
            )}
            {teacher.twitter && (
              <a
                href={teacher.twitter}
                target="_blank"
                rel="noopener noreferrer">
                <FaTwitter />
              </a>
            )}
          </div>
        </div>
    );
}