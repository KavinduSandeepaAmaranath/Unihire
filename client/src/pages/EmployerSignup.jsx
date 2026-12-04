import AuthLayout from "../components/AuthLayout";
import SignupForm from "../components/SignupForm";

export default function EmployerSignup() {
  return (
    <AuthLayout basePath="/employer" current="employer">
      <SignupForm role="employer" />
    </AuthLayout>
  );
}