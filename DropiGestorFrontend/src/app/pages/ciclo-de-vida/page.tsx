import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IconListDetails } from "@tabler/icons-react";

export default function CicloDeVidaPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <IconListDetails className="h-6 w-6" />
            <div>
              <CardTitle>Gestión del Ciclo de Vida</CardTitle>
              <CardDescription>
                Administra el ciclo completo de tus proyectos
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Aquí podrás gestionar todas las fases del ciclo de vida de tus
              proyectos, desde la planificación inicial hasta el cierre.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fases Activas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Planificación</span>
                <span className="text-sm font-medium">3 proyectos</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Desarrollo</span>
                <span className="text-sm font-medium">5 proyectos</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Pruebas</span>
                <span className="text-sm font-medium">2 proyectos</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Próximas Entregas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-sm">
                <span className="font-medium">Proyecto Alpha</span>
                <p className="text-muted-foreground">Vence en 3 días</p>
              </div>
              <div className="text-sm">
                <span className="font-medium">Proyecto Beta</span>
                <p className="text-muted-foreground">Vence en 1 semana</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
