import { NavMain } from "@/components/nav-main";
import { useDashboardNavigationContext } from "@/contexts/DashboardNavigationContext";
import { getSections } from "@/config/sections";
import { Sidebar, SidebarContent } from "@/components/ui/sidebar";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { navigateTo, isActive } = useDashboardNavigationContext();

  const sections = getSections();

  const navItems = sections.map((section) => ({
    title: section.title,
    url: "#",
    icon: section.icon,
    view: section.id,
  }));

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarContent>
        <NavMain items={navItems} navigateTo={navigateTo} isActive={isActive} />
      </SidebarContent>
    </Sidebar>
  );
}
