import { Routes, Route } from "react-router-dom";

// Pages
import Home from "../pages/Home";
import About from "../pages/About";
import Article from "../pages/Article";
import ArticleDetail from "../pages/ArticleDetail";
import Cart from "../pages/Cart";
import Courses from "../pages/Courses";
import CourseDetail from "../pages/CourseDetail";
import Instructor from "../pages/Instructor";
import InstructorDetail from "../pages/InstructorDetail";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import NotFound from "../pages/NotFound";
import MainLayout from "../Layouts/Main/MainLayout";
import ProtectedRoute from "../utils/gaurd/ProtectedRoute";
import ProtectedGuest from "../utils/gaurd/ProtectedGuest";
import UserDashboard from "../pages/UserDashboard";
import DashboardLayout from "../Layouts/Main/DashboardLayout";
import Course from "../components/dashboard/Course";
import Profile from "../components/dashboard/Profile";
import Transaction from "../components/dashboard/Transaction";
import Notification from "../components/dashboard/Notification";
import Setting from "../components/dashboard/Setting";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="about" element={<About />} />

        <Route path="article" element={<Article />} />
        <Route path="article/:articleId" element={<ArticleDetail />} />

        <Route path="cart" element={<Cart />} />

        <Route path="courses" element={<Courses />} />
        <Route path="course/:courseId" element={<CourseDetail />} />

        <Route path="instructor" element={<Instructor />} />
        <Route path="instructor/:instructorId" element={<InstructorDetail />} />

        <Route
          path="login"
          element={
            <ProtectedGuest>
              <LoginPage />
            </ProtectedGuest>
          }
        />
        <Route
          path="register"
          element={
            <ProtectedGuest>
              <RegisterPage />
            </ProtectedGuest>
          }
        />

        <Route
          path="user-dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<UserDashboard />} />
          <Route path="course" element={<Course />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Setting />} />
          <Route path="transactions" element={<Transaction />} />
          <Route path="notifications" element={<Notification />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
