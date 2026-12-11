import { useState } from "react";
import { Mail, Lock, User } from "lucide-react"; // CHANGED: removed Building2
import InputField from "./InputField";

export default function SignupForm({ role }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    // TODO: axios.post("/api/auth/register", { ...form, role })
    console.log("Signup:", { ...form, role });
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {/* CHANGED: Full Name for both student and job provider */}
      <InputField
        icon={User}
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
      />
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
      <InputField
        icon={Lock}
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={form.confirmPassword}
        onChange={handleChange}
      />

      {error && <p className="error-text">{error}</p>}

      <button type="submit" className="btn-primary">
        Create Account
      </button>
    </form>
  );
}