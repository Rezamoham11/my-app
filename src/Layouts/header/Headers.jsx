/** @format */

import Navbar from "../../components/ui/Navbar";
import Basket from "../../components/ui/Basket";
import Button from "../../components/ui/Button";
import { NavLink } from "react-router-dom";

export default function Headers() {
  return (
    <>
      <header className='bg-white shadow-md py-4 px-6 flex justify-between items-center'>
        <NavLink to='/'>
          <h1 className='text-2xl font-bold text-blue-600'>DevLearn</h1>
        </NavLink>

        <Navbar />
        <div className='flex items-center gap-4'>
          {/* سبد خرید */}
          {/* Basket توی کدوم پوشه قرار میگیره  */}
          <NavLink to='/Cart'>
            {" "}
            <Basket />
          </NavLink>
          {/* دکمه‌ها */}
          <NavLink to='/login'>
            <Button className='btn-outline-primary'>ورود</Button>
          </NavLink>
          <NavLink to='/register'>
            <Button className='btn-primary'>ثبت نام</Button>
          </NavLink>
        </div>
      </header>
    </>
  );
}
