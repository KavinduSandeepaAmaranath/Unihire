import AuthLayout from "../components/AuthLayout";
import LoginForm from "../components/LoginForm";

export default function AdminLogin() {
  return (
    <AuthLayout current="admin" title="Admin Login"> {/* CHANGED */}
      <LoginForm role="admin" showSocial={false} />
    </AuthLayout>
  );
}