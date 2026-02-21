import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/useAuth";

export function SiteHeader() {
  const { user } = useAuth();
  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-2 h-4" />
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">
          {" "}
          <span className="text-sm text-muted-foreground">
            Bienvenido, {user?.name}
          </span>
        </span>
      </div>
    </div>
  );
}
