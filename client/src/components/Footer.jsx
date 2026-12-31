import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { navLinks } from "../data/navLinks.js";
import { siteInfo } from "../data/siteInfo.js";

const linkClass = "transition-colors hover:text-coral";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hasContactInfo = Boolean(
    siteInfo.email || siteInfo.phone || siteInfo.address,
  );

  return (
    <footer className="mt-16 overflow-hidden rounded-t-[2.5rem] bg-ink text-sm text-white/70">
      <div className="h-1 bg-linear-to-r from-primary via-coral to-primary" />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className={hasContactInfo ? "" : "lg:col-span-2"}>
          <Link to="/" className="flex items-center gap-2 text-white">
            <GraduationCap size={28} className="text-coral" />
            <span className="text-xl font-bold">UniPartTime</span>
          </Link>
          <p className="mt-4 max-w-sm">{siteInfo.description}</p>

          {siteInfo.socialLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {siteInfo.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/20 px-4 py-1.5 text-xs transition-colors hover:border-coral hover:text-coral"
                >
                  {social.label}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Explore */}
        <div>
          <h4 className="font-semibold text-white">Explore</h4>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link to={link.path} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Useful links */}
        <div>
          <h4 className="font-semibold text-white">Get Started</h4>
          <ul className="mt-4 space-y-2">
            {siteInfo.usefulLinks.map((link) => (
              <li key={link.id}>
                <Link to={link.path} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact (only when real details exist) */}
        {hasContactInfo && (
          <div>
            <h4 className="font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-2">
              {siteInfo.email && <li>{siteInfo.email}</li>}
              {siteInfo.phone && <li>{siteInfo.phone}</li>}
              {siteInfo.address && <li>{siteInfo.address}</li>}
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center text-xs">
        © {currentYear} UniPartTime. All rights reserved.
      </div>
    </footer>
  );
}