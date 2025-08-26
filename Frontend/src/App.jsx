import React from 'react';
import Home from './home/home';
import Signup from './Components/signup';
import Contact from './contact/Contact';
import Feed from './explorefeed/ExploreFeed';
import About from './About/About';
import Admin from './Admin/Admin';
import Blog from './WriteBlog/writeblog';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
  <div className="dark:bg-slate-900 dark:text-white">
   <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup  />} />
      <Route path="/feed" element={<Feed />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/admin" element={<Admin />} />
   </Routes>
   </div>
    </>
  )
}

export default App 
