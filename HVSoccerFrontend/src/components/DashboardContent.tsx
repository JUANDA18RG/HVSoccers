import { useDashboardNavigationContext } from "../contexts/DashboardNavigationContext";
import { getSectionById } from "../config/sections";
import InicioPage from "../app/pages/inicio/page";
import CicloDeVidaPage from "../app/pages/ciclo-de-vida/page";
import AnaliticasPage from "../app/pages/analiticas/page";
import ProyectosPage from "../app/pages/proyectos/page";
import EquipoPage from "../app/pages/equipo/page";
import SettingsPage from "@/app/pages/settings/page";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const SECTION_COMPONENTS: Record<string, React.ComponentType> = {
  dashboard: InicioPage,
  lifecycle: CicloDeVidaPage,
  analytics: AnaliticasPage,
  projects: ProyectosPage,
  team: EquipoPage,
  settings: SettingsPage,
};

function PlaceholderView({ title }: { title: string }) {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Esta vista está en desarrollo. Pronto estará disponible.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export function DashboardContent() {
  const { currentView } = useDashboardNavigationContext();

  const section = getSectionById(currentView);
  const SectionComponent = SECTION_COMPONENTS[currentView];

  if (SectionComponent) {
    return <SectionComponent />;
  }

  if (section) {
    return <PlaceholderView title={section.title} />;
  }

  return <InicioPage />;
}
