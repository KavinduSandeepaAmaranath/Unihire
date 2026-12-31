import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { GraduationCap, Bell, User, Menu, X } from "lucide-react";
import { navLinks } from "../data/navLinks.js";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 20);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getDesktopLinkClass = ({ isActive }) =>
    `relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-primary"
        : "text-ink/80 hover:bg-primary-light/60 hover:text-primary"
    }`;

  const getMobileLinkClass = ({ isActive }) =>
    `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary-light text-primary"
        : "text-ink/80 hover:bg-primary-light/60 hover:text-primary"
    }`;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6"
    >
      <nav
        className={`mx-auto max-w-6xl rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl transition-shadow duration-300 ${
          isScrolled
            ? "shadow-lg shadow-primary/15"
            : "shadow-md shadow-primary/10"
        }`}
      >
        <div
          className={`flex items-center justify-between px-4 transition-all duration-300 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] ${
            isScrolled ? "py-2" : "py-3.5"
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-primary">
            <GraduationCap size={30} />
            <span className="text-xl font-bold">UniPartTime</span>
          </Link>

          {/* Desktop links (centered) */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === "/"}
                className={getDesktopLinkClass}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        className="absolute inset-0 rounded-full bg-primary-light"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 34,
                        }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3 md:justify-self-end">
            <button
              aria-label="Notifications"
              className="rounded-full p-2 text-ink transition-colors hover:bg-primary-light hover:text-primary"
            >
              <Bell size={20} />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-light text-primary">
              <User size={18} />
            </div>

            <Link
              to="/login"
              className="hidden rounded-full border border-primary/40 px-5 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary-light md:block"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="hidden rounded-full bg-primary px-5 py-2 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30 md:block"
            >
              Sign Up
            </Link>

            {/* Hamburger (mobile only) */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              className="text-ink md:hidden"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              key="mobileMenu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden md:hidden"
            >
              <div className="flex flex-col gap-1 border-t border-line px-4 pb-4 pt-3">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.id}
                    to={link.path}
                    end={link.path === "/"}
                    onClick={() => setIsMenuOpen(false)}
                    className={getMobileLinkClass}
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className="mt-3 flex gap-3">
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex-1 rounded-full border border-primary/40 py-2.5 text-center text-sm font-medium text-primary"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex-1 rounded-full bg-primary py-2.5 text-center text-sm font-medium text-white"
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}