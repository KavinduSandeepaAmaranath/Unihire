import AuthLayout from "../components/AuthLayout";
import LoginForm from "../components/LoginForm";

export default function StudentLogin() {
  return (
    <AuthLayout basePath="/student" current="student">
      <LoginForm role="student" />
    </AuthLayout>
  );
}