import { useState, useCallback } from "react";

export type DashboardView = string;

export interface DashboardNavigationState {
  currentView: DashboardView;
  navigateTo: (view: DashboardView) => void;
  isActive: (view: DashboardView) => boolean;
}

export function useDashboardNavigation(
  initialView: DashboardView = "dashboard",
): DashboardNavigationState {
  const [currentView, setCurrentView] = useState<DashboardView>(initialView);

  const navigateTo = useCallback((view: DashboardView) => {
    setCurrentView(view);
  }, []);

  const isActive = useCallback(
    (view: DashboardView) => {
      return currentView === view;
    },
    [currentView],
  );

  return {
    currentView,
    navigateTo,
    isActive,
  };
}
