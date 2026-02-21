import { type Icon } from "@tabler/icons-react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { type DashboardView } from "@/hooks/useDashboardNavigation";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export function NavMain({
  items,
  navigateTo,
  isActive,
}: {
  items: {
    title: string;
    url: string;
    icon?: Icon;
    view?: DashboardView;
  }[];
  navigateTo: (view: DashboardView) => void;
  isActive: (view: DashboardView) => boolean;
}) {
  const { logout } = useAuth();

  const handleLogout = () => {
    toast("¿Estás seguro de que deseas cerrar sesión?", {
      action: {
        label: "Confirmar",
        onClick: () => logout(),
      },
      cancel: {
        label: "Cancelar",
        onClick: () => {},
      },
      duration: 5000,
    });
  };

  return (
    <>
      <SidebarHeader className="mt-6">
        <div className="text-center">
          <h1 className="text-xl font-bold text-primary">Dropi Gestor</h1>
        </div>
      </SidebarHeader>

      <div className="flex-1 flex items-center justify-center">
        <SidebarGroup className="w-full">
          <SidebarGroupContent className="flex flex-col gap-4 items-center">
            <SidebarMenu className="w-full max-w-xs">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    onClick={() => item.view && navigateTo(item.view)}
                    isActive={item.view ? isActive(item.view) : false}
                    className="w-full h-12 text-base font-medium justify-center"
                  >
                    {item.icon && <item.icon className="h-5 w-5 " />}
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </div>

      <SidebarFooter className="p-4">
        <SidebarMenuButton
          onClick={handleLogout}
          className="w-full h-12 text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/20 font-medium justify-center"
        >
          <LogOut className="h-5 w-5 mr-3" />
          <span>Cerrar Sesión</span>
        </SidebarMenuButton>
      </SidebarFooter>
    </>
  );
}
