import {
  IconChartBar,
  IconDashboard,
  IconFolder,
  IconListDetails,
  IconSettings,
  IconUsers,
  type Icon,
} from "@tabler/icons-react";

export interface Section {
  id: string;
  title: string;
  icon: Icon;
  order: number;
}

export const SECTIONS: Section[] = [
  { id: "dashboard", title: "Inicio", icon: IconDashboard, order: 1 },
  { id: "lifecycle", title: "Ciclo de Vida", icon: IconListDetails, order: 2 },
  { id: "analytics", title: "Analíticas", icon: IconChartBar, order: 3 },
  { id: "projects", title: "Proyectos", icon: IconFolder, order: 4 },
  { id: "team", title: "Equipo", icon: IconUsers, order: 5 },
  { id: "settings", title: "Configuración", icon: IconSettings, order: 6 },
];

export function getSections(): Section[] {
  return SECTIONS.sort((a, b) => a.order - b.order);
}

export function getSectionById(id: string): Section | undefined {
  return SECTIONS.find((section) => section.id === id);
}
