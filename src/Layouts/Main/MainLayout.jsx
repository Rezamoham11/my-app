import Headers from "../header/Headers";
import Footers from "../footer/Footers";
import { Outlet } from "react-router-dom";
export default function MainLayout() {
  return (
    <>
      <Headers />
      <main>
        <Outlet />
      </main>
      <Footers />
    </>
  );
}
