"use client";

import * as React from "react";
import { type Icon } from "@tabler/icons-react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { type DashboardView } from "@/hooks/useDashboardNavigation";

export function NavSecondary({
  items,
  navigateTo,
  isActive,
  ...props
}: {
  items: {
    title: string;
    url: string;
    icon: Icon;
    view?: DashboardView;
  }[];
  navigateTo: (view: DashboardView) => void;
  isActive: (view: DashboardView) => boolean;
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                onClick={() => item.view && navigateTo(item.view)}
                isActive={item.view ? isActive(item.view) : false}
              >
                <item.icon />
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
