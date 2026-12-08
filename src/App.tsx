import { GoogleLoginCard } from "./components/GoogleLoginCard";
import { useGoogleLogin } from "./hooks/useGoogleLogin";

export default function App() {
  const { profile, status, handleCredential, signOut } = useGoogleLogin();

  return (
    <GoogleLoginCard
      profile={profile}
      status={status}
      onCredential={handleCredential}
      onSignOut={signOut}
    />
  );
}