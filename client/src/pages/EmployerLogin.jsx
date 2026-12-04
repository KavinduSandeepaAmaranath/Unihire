import AuthLayout from "../components/AuthLayout";
import LoginForm from "../components/LoginForm";

export default function EmployerLogin() {
  return (
    <AuthLayout basePath="/employer" current="employer">
      <LoginForm role="employer" />
    </AuthLayout>
  );
}