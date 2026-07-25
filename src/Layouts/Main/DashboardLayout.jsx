import { NavLink, Outlet } from "react-router-dom";
import { FaBook, FaUser, FaCog, FaCreditCard, FaBell, FaSignOutAlt } from "react-icons/fa";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* سایدبار اصلی */}
      <aside className="w-64 bg-white border-l border-gray-200 shadow px-4 py-6 hidden md:block">
        <h2 className="text-xl font-bold text-blue-600 mb-8 text-center">پنل کاربری</h2>
        <ul className="space-y-4 text-gray-700 text-sm">
          <NavLink
            className={({ isActive }) =>
              isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
            }
            to="/user-dashboard/course"
            end
          >
            <li className="flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer bg-blue-100 text-blue-700 font-semibold">
              <FaBook />
              <span>دوره‌های من</span>
            </li>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
            }
            to="/user-dashboard/profile"
          >
            <li className="flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100">
              <FaUser />
              <span>پروفایل</span>
            </li>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
            }
            to="/user-dashboard/settings"
          >
            <li className="flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100">
              <FaCog />
              <span>تنظیمات</span>
            </li>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
            }
            to="/user-dashboard/transactions"
          >
            <li className="flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100">
              <FaCreditCard />
              <span>تراکنش‌ها</span>
            </li>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
            }
            to="/user-dashboard/notifications"
          >
            <li className="flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100">
              <FaBell />
              <span>اعلان‌ها</span>
            </li>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive ? "bg-blue-100 text-blue-700" : "hover:bg-gray-100"
            }
            to="/"
          >
            <li className="flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100">
              <FaSignOutAlt />
              <span>خروج</span>
            </li>
          </NavLink>
        </ul>
      </aside>

      {/* محتوای اصلی با `outlet` */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
