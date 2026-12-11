import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Lock, CheckCircle2, ArrowLeft } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/InputField";

export default function ResetPassword() {
  const { token } = useParams(); // comes from the email link
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    // TODO: await axios.post(`/api/auth/reset-password/${token}`, { password: form.password });
    console.log("Reset password with token:", token);
    setDone(true);
  };

  return (
    <AuthLayout title="Reset Password" hideSwitch>
      {done ? (
        <div className="success-box">
          <div className="success-icon">
            <CheckCircle2 size={30} />
          </div>
          <h4>Password updated</h4>
          <p>Your password has been changed. You can now log in.</p>
          <Link to="/student/login" className="btn-primary btn-link">
            Go to Login
          </Link>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit}>
          <p className="auth-sub">Choose a new password for your account.</p>

          <InputField
            icon={Lock}
            type="password"
            name="password"
            placeholder="New Password"
            value={form.password}
            onChange={handleChange}
          />
          <InputField
            icon={Lock}
            type="password"
            name="confirmPassword"
            placeholder="Confirm New Password"
            value={form.confirmPassword}
            onChange={handleChange}
          />

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn-primary">
            Reset Password
          </button>
        </form>
      )}

      {!done && (
        <Link to="/student/login" className="back-link">
          <ArrowLeft size={16} /> Back to Login
        </Link>
      )}
    </AuthLayout>
  );
}