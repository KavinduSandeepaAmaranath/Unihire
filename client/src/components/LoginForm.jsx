import { useState } from "react";
import { Link } from "react-router-dom"; 
import { Mail, Lock } from "lucide-react";
import InputField from "./InputField";

export default function LoginForm({ role, showSocial = true }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to backend later, e.g.
    // axios.post("/api/auth/login", { ...form, role })
    console.log("Login:", { ...form, role, remember });
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <InputField
        icon={Mail}
        type="email"
        name="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
      />
      <InputField
        icon={Lock}
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />

      <div className="form-row">
        <label>
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />{" "}
          Remember me
        </label>
                {/* CHANGED: goes to the Forgot Password page, remembers the role */}
        <Link to={`/forgot-password?role=${role}`}>Forgot Password?</Link>
      </div>

      <button type="submit" className="btn-primary">
        Login
      </button>

      {showSocial && (
        <>
          <p className="divider">
            <span>or continue with</span>
          </p>
          <div className="social-row">
            <button type="button" className="social-btn" aria-label="Google">
              <svg width="22" height="22" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/>
                <path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.9-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/>
                <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>
              </svg>
            </button>
            <button type="button" className="social-btn" aria-label="Microsoft">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <rect x="1" y="1" width="10" height="10" fill="#F25022" />
                <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
                <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
                <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
              </svg>
            </button>
                        {/* CHANGED: Facebook button */}
            <button type="button" className="social-btn" aria-label="Facebook">
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path
                  fill="#1877F2"
                  d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"
                />
              </svg>
            </button>
          </div>
        </>
      )}

    </form>
  );
}