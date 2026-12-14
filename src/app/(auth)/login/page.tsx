import AuthLayout from "@/components/auth/AuthLayout";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Welcome Back!"
      description="Sign in to continue making a difference."
      footerText="Don't have an account?"
      footerLink="/signup"
      footerLinkText="Create an account"
    >
      <LoginForm />
    </AuthLayout>
  );
}
