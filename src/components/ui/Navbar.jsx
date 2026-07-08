import { NavLink } from "react-router-dom";
export default function Navbar()
{
    return(<> <nav className="flex gap-7 md:flex">
            <NavLink to="/" className={({isActive})=>isActive?"hover:text-blue-600 font-bold":null}>
              خانه
            </NavLink>
            <NavLink to="/courses" className={({isActive})=>isActive?"hover:text-blue-600 font-bold":null}>
              دوره‌ها
            </NavLink>
            <NavLink to="/article" className={({isActive})=>isActive?"hover:text-blue-600 font-bold":null}>
              مقالات
            </NavLink>
            <NavLink to="/instructor" className={({isActive})=>isActive?"hover:text-blue-600 font-bold":null}>
              مدرسین
            </NavLink>
            <NavLink to="/about" className={({isActive})=>isActive?"hover:text-blue-600 font-bold":null}>
              درباره ما
            </NavLink>
          </nav></>)
}
