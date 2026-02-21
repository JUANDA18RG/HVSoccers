import { useEffect, useRef, type ReactNode } from "react";
import { useAuthLogic } from "@/hooks/useAuthLogic";
import { AuthContext } from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode }) {
  const authLogic = useAuthLogic();
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      authLogic.initializeAuth();
      initialized.current = true;
    }
  }, [authLogic]);

  return (
    <AuthContext.Provider value={authLogic}>{children}</AuthContext.Provider>
  );
}
