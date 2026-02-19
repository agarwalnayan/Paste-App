import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="w-full bg-slate-950 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-tight">
          PasteHub
        </h1>

        {/* Navigation */}
        <nav className="flex items-center gap-8 text-lg">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-colors duration-200 ${
                isActive ? "text-indigo-400 font-semibold" : "text-slate-300 hover:text-indigo-400"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/pastes"
            className={({ isActive }) =>
              `transition-colors duration-200 ${
                isActive ? "text-indigo-400 font-semibold" : "text-slate-300 hover:text-indigo-400"
              }`
            }
          >
            Pastes
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
