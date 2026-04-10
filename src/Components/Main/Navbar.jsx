import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Research", path: "/research" },
    { name: "Projects", path: "/AllProjects" },
    
  ];

  return (
    <div className="sticky top-0 z-50">
      <div className="navbar bg-base-100/70 backdrop-blur-xl shadow-lg border-b border-white/10 px-4 transition-all duration-500">

        {/* LEFT: Logo & Mobile Menu */}
        <div className="navbar-start">
          {/* Mobile Menu */}
          <div className="dropdown lg:hidden">
            <label tabIndex={0} className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </label>

            <ul
              tabIndex={0}
              className="menu menu-compact dropdown-content mt-3 w-52 rounded-xl bg-base-100 shadow-xl p-3"
            >
              {menuItems.map((item) => (
                <li key={item.name}>
                  <Link to={item.path}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hover:scale-110 transition-transform duration-300"
          >
            The Sheikh
          </Link>
        </div>

        {/* CENTER: Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-4">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className="relative px-4 py-2 rounded-lg font-medium transition-all duration-300
                             hover:translate-y-[-3px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.25)]
                             hover:bg-primary hover:text-white"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT: Hire Me Button */}
        <div className="navbar-end">
          <Link
            to="/Contracts"
            className="btn btn-primary px-6 text-white font-semibold rounded-xl
                        hover:scale-110 hover:-translate-y-1
          
                       hover:shadow-[0_15px_40px_rgba(0,0,0,0.35)]
                       transition-all duration-300"
          >
           Contact
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
