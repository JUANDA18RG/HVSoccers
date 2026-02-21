import { useState, useCallback, useMemo } from "react";
import { toast } from "sonner";
import type { User, LoginCredentials } from "@/types/auth";

export function useAuthLogic() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const saveSession = useCallback((userData: User, token: string) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
    localStorage.setItem("loginTime", Date.now().toString());
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("loginTime");
  }, []);

  const loadSession = useCallback(() => {
    try {
      const savedUser = localStorage.getItem("user");
      const token = localStorage.getItem("token");
      const loginTime = localStorage.getItem("loginTime");

      if (savedUser && token && loginTime) {
        const isExpired =
          Date.now() - parseInt(loginTime) > 24 * 60 * 60 * 1000;

        if (isExpired) {
          clearSession();
          return null;
        }

        return JSON.parse(savedUser) as User;
      }
    } catch (error) {
      console.error("Error al cargar sesión:", error);
      clearSession();
    }
    return null;
  }, [clearSession]);

  const initializeAuth = useCallback(() => {
    const savedUser = loadSession();
    if (savedUser) {
      setUser(savedUser);
    }
  }, [loadSession]);

  const login = useCallback(
    async ({ email, password }: LoginCredentials): Promise<boolean> => {
      setIsLoading(true);
      setError(null);

      try {
        await new Promise((resolve) => setTimeout(resolve, 800));

        if (email === "admin@dropi.com" && password === "admin123") {
          const userData: User = {
            id: "1",
            email: email,
            name: "Administrador Dropi",
            role: "admin",
          };

          const token = `token-${Date.now()}-${Math.random()}`;
          saveSession(userData, token);
          setUser(userData);
          return true;
        } else {
          setError("Email o contraseña incorrectos");
          return false;
        }
      } catch (err) {
        setError("Error al iniciar sesión. Intenta de nuevo.");
        console.error("Error en login:", err);
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [saveSession],
  );

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
    setError(null);
    toast.success("Has cerrado sesión exitosamente", {
      duration: 3000,
    });
  }, [clearSession]);

  // Memoizar el objeto retornado para evitar recreaciones innecesarias
  return useMemo(
    () => ({
      // Estado
      user,
      isAuthenticated: !!user,
      isLoading,
      error,

      // Acciones
      login,
      logout,
      clearError,
      initializeAuth,

      // Setters (para casos especiales)
      setUser,
      setIsLoading,
      setError,
    }),
    [user, isLoading, error, login, logout, clearError, initializeAuth],
  );
}
