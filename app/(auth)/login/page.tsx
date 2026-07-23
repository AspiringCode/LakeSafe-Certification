import { LoginForm } from "@/components/auth/LoginForm";

export default function Login() {
  const googleEnabled = Boolean(
    process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET,
  );

  return <LoginForm googleEnabled={googleEnabled} />;
}
