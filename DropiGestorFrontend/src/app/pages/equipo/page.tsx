import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  IconUsers,
  IconUserPlus,
  IconMail,
  IconPhone,
} from "@tabler/icons-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function EquipoPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Ana García",
      role: "Product Manager",
      email: "ana.garcia@company.com",
      phone: "+34 123 456 789",
      avatar: "",
      status: "Activo",
      projects: 3,
    },
    {
      id: 2,
      name: "Carlos López",
      role: "Frontend Developer",
      email: "carlos.lopez@company.com",
      phone: "+34 987 654 321",
      avatar: "",
      status: "Activo",
      projects: 2,
    },
    {
      id: 3,
      name: "María Rodríguez",
      role: "UX Designer",
      email: "maria.rodriguez@company.com",
      phone: "+34 555 123 456",
      avatar: "",
      status: "Vacaciones",
      projects: 1,
    },
    {
      id: 4,
      name: "Juan Martínez",
      role: "Backend Developer",
      email: "juan.martinez@company.com",
      phone: "+34 777 888 999",
      avatar: "",
      status: "Activo",
      projects: 4,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Activo":
        return "bg-green-500";
      case "Vacaciones":
        return "bg-yellow-500";
      case "Inactivo":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Equipo</h1>
          <p className="text-muted-foreground">
            Gestiona los miembros de tu equipo y sus roles
          </p>
        </div>
        <Button>
          <IconUserPlus className="h-4 w-4 mr-2" />
          Agregar Miembro
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <Card key={member.id}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                </div>
                <Badge
                  variant="secondary"
                  className={getStatusColor(member.status)}
                >
                  {member.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <IconMail className="h-4 w-4 mr-2" />
                  {member.email}
                </div>

                <div className="flex items-center text-sm text-muted-foreground">
                  <IconPhone className="h-4 w-4 mr-2" />
                  {member.phone}
                </div>

                <div className="flex items-center text-sm text-muted-foreground">
                  <IconUsers className="h-4 w-4 mr-2" />
                  {member.projects} proyecto{member.projects !== 1 ? "s" : ""}{" "}
                  asignado{member.projects !== 1 ? "s" : ""}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Ver Perfil
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Contactar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
