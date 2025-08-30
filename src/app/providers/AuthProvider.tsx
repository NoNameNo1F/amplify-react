import userManager from "@/shared/config/oidc.config";
import { AuthProvider } from "react-oidc-context";

export function AuthProviderr({ children }: { children: React.ReactNode }) {
  return <AuthProvider userManager={userManager}>{children}</AuthProvider>;
}
