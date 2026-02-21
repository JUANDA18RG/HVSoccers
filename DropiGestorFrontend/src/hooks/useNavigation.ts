import { useState, useEffect } from "react";

type AuthPage = "login" | "register";

export function useNavigation() {
  const [currentPage, setCurrentPage] = useState<AuthPage>("login");

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash === "register") {
        setCurrentPage("register");
      } else {
        setCurrentPage("login");
      }
    };

    checkHash();

    window.addEventListener("hashchange", checkHash);

    return () => {
      window.removeEventListener("hashchange", checkHash);
    };
  }, []);

  const navigateToLogin = () => {
    window.location.hash = "";
    setCurrentPage("login");
  };

  const navigateToRegister = () => {
    window.location.hash = "register";
    setCurrentPage("register");
  };

  return {
    currentPage,
    isLoginPage: currentPage === "login",
    isRegisterPage: currentPage === "register",
    navigateToLogin,
    navigateToRegister,
  };
}
