//when add to components seaction they can use repeatedly 
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { GraduationCap, Bell, User, Menu, X } from "lucide-react";
import { navLinks } from "../data/navLinks.js";
import { motion } from "motion/react";




export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary-light text-primary"
        : "text-ink hover:text-primary"
    }`;

  return (
    <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-50 border-b border-primary-light bg-white/90 backdrop-blur"
>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-primary">
          <GraduationCap size={30} />
          <span className="text-xl font-bold">UniPartTime</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.path}
              end={link.path === "/"}
              className={getLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <button
            aria-label="Notifications"
            className="text-ink hover:text-primary"
          >
            <Bell size={20} />
          </button>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-light text-primary">
            <User size={18} />
          </div>

          <Link
            to="/login"
            className="hidden rounded-full border border-primary px-5 py-2 text-sm font-medium text-primary hover:bg-primary-light md:block"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="hidden rounded-full bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-dark md:block"
          >
            Sign Up
          </Link>

          {/* Hamburger (mobile only) */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            className="text-ink md:hidden"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="flex flex-col gap-1 border-t border-primary-light bg-white px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setIsMenuOpen(false)}
              className={getLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-3 flex gap-3">
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="flex-1 rounded-full border border-primary py-2 text-center text-sm font-medium text-primary"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={() => setIsMenuOpen(false)}
              className="flex-1 rounded-full bg-primary py-2 text-center text-sm font-medium text-white"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </motion.header>
  );
}