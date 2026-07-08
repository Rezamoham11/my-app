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
import UserDashboard from "../pages/UserDashboard";
import NotFound from "../pages/NotFound";
import MainLayout from "../Layouts/MainLayout";

export default function Router() {
  return (
    <Routes>
    <Route path="/" element={<MainLayout/>}>
    <Route index element={<Home />} />

      <Route path="about" element={<About />} />

      <Route path="article" element={<Article />} />
      <Route path="article/:articleId" element={<ArticleDetail />} />

      <Route path="cart" element={<Cart />} />

      <Route path="courses" element={<Courses />} />
      <Route path="course/:courseId" element={<CourseDetail />} />

      <Route path="instructor" element={<Instructor />} />
      <Route
        path="instructor/:instructorId"
        element={<InstructorDetail />}
      />

      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />

      <Route path="user-dashboard" element={<UserDashboard />} />
</Route>
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}