import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // ✅ Import useNavigate and Link
import Login from "./login";
import logo from '../../public/logo.png';
import toast from 'react-hot-toast'; // ✅ Import toast

function Navbar() {
  const navigate = useNavigate(); // ✅ Use navigate

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const element = document.documentElement;

  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem('token'));
    };

    window.addEventListener('login', handleStorageChange);
    window.addEventListener('logout', handleStorageChange);

    return () => {
      window.removeEventListener('login', handleStorageChange);
      window.removeEventListener('logout', handleStorageChange);
    };
  }, []);

  // ✅ Fixed logout function
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.setItem('logoutMessage', 'Logout successful');
    window.dispatchEvent(new Event('logout'));
    navigate('/'); // redirect
  };

  const navItem = (
    <>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/feed">Explore Feed</Link></li>
      <li><Link to="/contact">Contact</Link></li>
      <li><Link to="/about">About</Link></li>
    </>
  );

  return (
   <div
  className={`max-w-screen-2xl container mx-auto md:px-20 px-4 fixed top-0 left-0 right-0 z-50 
    backdrop-blur-lg bg-opacity-60 border-b border-white/20
    ${sticky ? "shadow-lg transition-all duration-500 ease-in-out" : ""}
    ${theme === "dark" ? "bg-gray-900/70 text-white" : "bg-white/70 text-black"}`}
>
  <div className="navbar">
    <div className="navbar-start">
      <div className="dropdown">
        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden hover:scale-105 transition-transform duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
          </svg>
        </div>
        <ul tabIndex={0} className="menu menu-sm dropdown-content bg-white/90 dark:bg-gray-800 rounded-xl mt-3 w-56 p-3 shadow-lg backdrop-blur-md">
          {navItem}
        </ul>
      </div>
      <a className="flex items-center gap-3 text-2xl font-extrabold tracking-wide cursor-pointer hover:scale-105 transition-transform duration-300">
        <img src={logo} alt="Logo" className="w-10 h-10 object-cover rounded-lg shadow-md" />
        <span className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">Blogify</span>
      </a>
    </div>

    <div className="navbar-end space-x-4">
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium gap-2">
          {React.Children.map(navItem.props.children, (child) => (
            React.cloneElement(child, {
              className: "hover:scale-105 transition-transform duration-300 hover:text-pink-500"
            })
          ))}
        </ul>
      </div>

      {/* Search Bar */}
      <div className="hidden md:block">
        <label className="px-4 py-2 bg-white/80 dark:bg-gray-800 rounded-full flex items-center gap-2 shadow-inner backdrop-blur-md focus-within:ring-2 focus-within:ring-pink-400">
          <input type="text" className="bg-transparent grow outline-none placeholder-gray-400 dark:placeholder-gray-300 text-sm" placeholder="Search blogs..." />
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-5 w-5 text-gray-500" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z" clipRule="evenodd" />
          </svg>
        </label>
      </div>

{/* Theme Toggle */}
<button
  onClick={toggleTheme}
  aria-label="Toggle theme"
  className="h-10 w-10 flex items-center justify-center rounded-full hover:scale-110 transition-transform duration-300"
>
  {theme === "light" ? (
    /* Sun icon */
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7 text-yellow-500"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <line x1="12" y1="2" x2="12" y2="5" />
        <line x1="12" y1="19" x2="12" y2="22" />
        <line x1="2" y1="12" x2="5" y2="12" />
        <line x1="19" y1="12" x2="22" y2="12" />
        <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
        <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
        <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
        <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
      </g>
    </svg>
  ) : (
    /* Moon icon */
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7 text-blue-400"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M21 12.79A9 9 0 1111.21 3a7 7 0 0010 9.79z"
      />
    </svg>
  )}
</button>




      {/* Auth Buttons */}
      <div>
        {isLoggedIn ? (
          <button onClick={logout} className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-4 py-2 rounded-full transition-all duration-300">
            Logout
          </button>
        ) : (
          <>
            <a onClick={() => document.getElementById("my_modal_2").showModal()} className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white px-4 py-2 rounded-full transition-all duration-300 cursor-pointer">
              Login
            </a>
            <Login />
          </>
        )}
      </div>
    </div>
  </div>
</div>

  );
}

export default Navbar;
