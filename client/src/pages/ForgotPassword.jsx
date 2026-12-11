import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Mail, MailCheck, ArrowLeft } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/InputField";

export default function ForgotPassword() {
  const [params] = useSearchParams();
  const roleParam = params.get("role");
  const role = ["student", "employer", "admin"].includes(roleParam)
    ? roleParam
    : "student";

  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to backend later, e.g.
    // await axios.post("/api/auth/forgot-password", { email, role });
    console.log("Forgot password:", { email, role });
    setSent(true);
  };

  return (
    <AuthLayout current={role} title="Forgot Password?" hideSwitch>
      {sent ? (
        <div className="success-box">
          <div className="success-icon">
            <MailCheck size={30} />
          </div>
          <h4>Check your email</h4>
          <p>
            If an account exists for <b>{email}</b>, we have sent a link to
            reset your password.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setSent(false)}
          >
            Try another email
          </button>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit}>
          <p className="auth-sub">
            Enter the email linked to your account and we will send you a link
            to reset your password.
          </p>

          <InputField
            icon={Mail}
            type="email"
            name="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit" className="btn-primary">
            Send Reset Link
          </button>
        </form>
      )}

      <Link to={`/${role}/login`} className="back-link">
        <ArrowLeft size={16} /> Back to Login
      </Link>
    </AuthLayout>
  );
}