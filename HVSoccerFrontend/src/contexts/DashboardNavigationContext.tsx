import { createContext, useContext, type ReactNode } from "react";
import {
  useDashboardNavigation,
  type DashboardView,
} from "@/hooks/useDashboardNavigation";

interface DashboardNavigationContextType {
  currentView: DashboardView;
  navigateTo: (view: DashboardView) => void;
  isActive: (view: DashboardView) => boolean;
}

const DashboardNavigationContext = createContext<
  DashboardNavigationContextType | undefined
>(undefined);

export function DashboardNavigationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const navigation = useDashboardNavigation();

  return (
    <DashboardNavigationContext.Provider value={navigation}>
      {children}
    </DashboardNavigationContext.Provider>
  );
}

export function useDashboardNavigationContext() {
  const context = useContext(DashboardNavigationContext);
  if (context === undefined) {
    throw new Error(
      "useDashboardNavigationContext must be used within a DashboardNavigationProvider",
    );
  }
  return context;
}
