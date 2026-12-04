import AuthLayout from "../components/AuthLayout";
import SignupForm from "../components/SignupForm";

export default function StudentSignup() {
  return (
    <AuthLayout basePath="/student" current="student">
      <SignupForm role="student" />
    </AuthLayout>
  );
}