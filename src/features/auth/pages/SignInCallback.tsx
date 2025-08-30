import MiniLoaderPage from "@/shared/components/common/MiniLoader";
import { useEffect } from "react";
import { useAuth } from "react-oidc-context";
import { useNavigate } from "react-router-dom";

export default function SignInCallbackPage() {
  const navigate = useNavigate();
  const auth = useAuth();

  useEffect(() => {
    if (auth.isLoading) {
      return;
    }

    if (auth.isAuthenticated && !auth.isLoading) {
      const returnUrl = (auth.user?.state as string) || "/";
      navigate(returnUrl, { replace: true });
    } else if (auth.error) {
      navigate("/access-denied");
    }
  }, [auth]);

  return <MiniLoaderPage text="Finalizing login..." />;
}
