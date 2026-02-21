import { AppSidebar } from "../../components/app-sidebar";
import { SiteHeader } from "../../components/site-header";
import { SidebarInset, SidebarProvider } from "../../components/ui/sidebar";
import { DashboardNavigationProvider } from "../../contexts/DashboardNavigationContext";
import { DashboardContent } from "@/components/DashboardContent";

export default function DashBoardPage() {
  return (
    <DashboardNavigationProvider>
      <SidebarProvider>
        <AppSidebar variant="inset" />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SiteHeader />
          </header>
          <div className="flex flex-1 flex-col p-4">
            <DashboardContent />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </DashboardNavigationProvider>
  );
}
