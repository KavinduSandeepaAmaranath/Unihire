import { NavLink, Link } from "react-router-dom";
import {
  GraduationCap,
  Briefcase,
  Coins,
  Search,
  Star,
  Coffee,
  BookOpen,
  Laptop,
  Check,
} from "lucide-react";

export default function AuthLayout({
  basePath,
  current,
  title,
  hideSwitch,
  children,
}) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* LEFT PANEL */}
        <div className="auth-left">
          <div className="auth-logo">
            <GraduationCap size={36} />
            <span>UniPartTime</span>
          </div>
          <h2>Work. Learn. Grow.</h2>
          <p>
            Your part-time job partner <br /> at university!
          </p>

          {/* animated scene */}
          <div className="auth-scene" aria-hidden="true">
            {/* sparkles */}
            {[
              ["8%", "22%", "0s"],
              ["88%", "12%", "0.6s"],
              ["72%", "78%", "1.2s"],
              ["20%", "64%", "1.8s"],
              ["50%", "6%", "0.9s"],
            ].map(([left, top, delay], i) => (
              <span
                key={i}
                className="spark"
                style={{ left, top, animationDelay: delay }}
              />
            ))}

            {/* rising coins */}
            <span className="coin" style={{ left: "30%", animationDelay: "0s" }} />
            <span className="coin" style={{ left: "55%", animationDelay: "1.6s" }} />
            <span className="coin" style={{ left: "78%", animationDelay: "3.1s" }} />

            {/* outer dotted orbit */}
            <div className="orbit orbit-2">
              <span className="dot dot-1" />
              <span className="dot dot-2" />
            </div>

            {/* inner orbit with icons */}
            <div className="orbit orbit-1">
              <span className="orbit-item oi-1"><GraduationCap size={18} /></span>
              <span className="orbit-item oi-2"><Coins size={18} /></span>
              <span className="orbit-item oi-3"><Search size={18} /></span>
              <span className="orbit-item oi-4"><Star size={18} /></span>
            </div>

            {/* center briefcase */}
            <div className="scene-center">
              <Briefcase size={38} />
            </div>

            {/* job cards */}
            <div className="job-card jc-1">
              <div className="jc-icon"><Coffee size={16} /></div>
              <div>
                <b>Cafe Assistant</b>
                <small>Rs. 800 / day</small>
              </div>
              <span className="jc-tick"><Check size={11} strokeWidth={3} /></span>
            </div>

            <div className="job-card jc-2">
              <div className="jc-icon"><BookOpen size={16} /></div>
              <div>
                <b>Tutor – Maths</b>
                <small>Rs. 1,000 / hour</small>
              </div>
              <span className="jc-tick"><Check size={11} strokeWidth={3} /></span>
            </div>

            <div className="job-card jc-3">
              <div className="jc-icon"><Laptop size={16} /></div>
              <div>
                <b>Data Entry</b>
                <small>Remote · Rs. 500 / day</small>
              </div>
              <span className="jc-tick"><Check size={11} strokeWidth={3} /></span>
            </div>

            {/* toast */}
            <div className="scene-toast">
              <Check size={13} strokeWidth={3} /> Application sent!
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="auth-right">
          <div className="auth-right-inner">
            {/* logo shown only on phones */}
            <div className="mobile-logo">
              <GraduationCap size={28} />
              <span>UniPartTime</span>
            </div>

            {basePath && (
              <div className="auth-tabs">
                <NavLink to={`${basePath}/login`}>Login</NavLink>
                <NavLink to={`${basePath}/signup`}>Sign Up</NavLink>
              </div>
            )}

            {/* FIXED: shows the title prop, not fixed text */}
            {title && <h3 className="admin-title">{title}</h3>}

            {children}

            {/* hidden on forgot / reset pages */}
            {!hideSwitch && (
              <div className="role-switch">
                <span>Continue as</span>
                {current !== "student" && <Link to="/student/login">Student</Link>}
                {current !== "employer" && <Link to="/employer/login">Job Provider</Link>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}