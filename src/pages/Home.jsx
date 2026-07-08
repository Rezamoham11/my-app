import { NavLink } from "react-router-dom";

import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import Popular from "../components/home/Course";
import Blog from "../components/home/Article";

function Home() {
  return (
    <>
      <div className="text-gray-800">
        {/* Header */}
        

        {/* Hero Banner */}
       <Hero/>

        {/* Categories */}
       <Categories/>

        {/* Popular Courses */}
       <Popular/>

        {/* Blog Section */}
       <Blog/>

        {/* Footer */}
     
     
      </div>
      
    </>
  );
}

export default Home;
