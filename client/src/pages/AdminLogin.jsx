import AuthLayout from "../components/AuthLayout";
import LoginForm from "../components/LoginForm";

export default function AdminLogin() {
  return (
    <AuthLayout current="admin">
      <LoginForm role="admin" showSocial={false} />
    </AuthLayout>
  );
}