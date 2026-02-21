import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  IconFolder,
  IconPlus,
  IconCalendar,
  IconUser,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";

export default function ProyectosPage() {
  const projects = [
    {
      id: 1,
      name: "Proyecto Alpha",
      description: "Desarrollo de aplicación web para gestión de inventarios",
      status: "En Progreso",
      progress: 75,
      dueDate: "2026-03-15",
      teamMembers: 4,
    },
    {
      id: 2,
      name: "Proyecto Beta",
      description: "Implementación de sistema de autenticación",
      status: "Planificación",
      progress: 25,
      dueDate: "2026-04-01",
      teamMembers: 3,
    },
    {
      id: 3,
      name: "Proyecto Gamma",
      description: "Migración a nueva arquitectura de microservicios",
      status: "Completado",
      progress: 100,
      dueDate: "2026-02-28",
      teamMembers: 6,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completado":
        return "bg-green-500";
      case "En Progreso":
        return "bg-blue-500";
      case "Planificación":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Proyectos</h1>
          <p className="text-muted-foreground">
            Gestiona y supervisa todos tus proyectos
          </p>
        </div>
        <Button>
          <IconPlus className="h-4 w-4 mr-2" />
          Nuevo Proyecto
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <IconFolder className="h-6 w-6 text-blue-500" />
                <Badge
                  variant="secondary"
                  className={getStatusColor(project.status)}
                >
                  {project.status}
                </Badge>
              </div>
              <CardTitle className="text-lg">{project.name}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progreso</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <IconCalendar className="h-4 w-4 mr-1" />
                    {project.dueDate}
                  </div>
                  <div className="flex items-center">
                    <IconUser className="h-4 w-4 mr-1" />
                    {project.teamMembers} miembros
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  Ver Detalles
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
