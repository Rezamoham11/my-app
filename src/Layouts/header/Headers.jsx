/** @format */

import Navbar from "../../components/ui/Navbar";
import Basket from "../../components/ui/Basket";
import Button from "../../components/ui/Button";
import { NavLink } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import { useContext } from "react";

export default function Headers() {
  const { user, isLogOut } = useContext(UserContext);

  return (
    <>
      <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
        <NavLink to="/">
          <h1 className="text-2xl font-bold text-blue-600">DevLearn</h1>
        </NavLink>

        <Navbar />
        <div className="flex items-center gap-4">
          <NavLink to="/cart">
            <Basket />
          </NavLink>

          {user ? (
            <>
              <NavLink to="/user-dashboard">
                <p>{user.fullName || user.name || "کاربر"}، خوش آمدید</p>
              </NavLink>

              <button
                onClick={isLogOut}
                className="rounded px-4 py-2 text-sm text-white bg-red-400 hover:bg-red-700"
              >
                خروج
              </button>
            </>
          ) : (
            <>
              {" "}
              <NavLink to="/login">
                <Button className="btn-outline-primary">ورود</Button>
              </NavLink>
              <NavLink to="/register">
                <Button className="btn-primary">ثبت نام</Button>
              </NavLink>
            </>
          )}
          {/* دکمه‌ها */}
        </div>
      </header>
    </>
  );
}
