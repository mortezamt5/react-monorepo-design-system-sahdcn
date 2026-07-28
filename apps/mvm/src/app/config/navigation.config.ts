import type { LucideIcon } from "@repo/icons/lucide";

import {
  Building2,
  Camera,
  LayoutDashboard,
  Monitor,
  Phone,
  Settings,
  Shield,
  Users,
} from "@repo/icons/lucide";

export interface NavigationItem {
  id: string;

  title: string;

  icon: LucideIcon;

  route: string;

  order: number;

  visible: boolean;

  disabled?: boolean;

  badge?: number | string;

  children?: NavigationItem[];
}

export const navigationConfig: NavigationItem[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: LayoutDashboard,
    route: "/",
    order: 1,
    visible: true,
  },

  {
    id: "buildings",
    title: "Buildings",
    icon: Building2,
    route: "/buildings",
    order: 2,
    visible: true,
  },

  {
    id: "calls",
    title: "Calls",
    icon: Phone,
    route: "/calls",
    order: 3,
    visible: true,
    badge: 4,
  },

  {
    id: "cameras",
    title: "Cameras",
    icon: Camera,
    route: "/cameras",
    order: 4,
    visible: true,
  },

  {
    id: "monitoring",
    title: "Monitoring",
    icon: Monitor,
    route: "/monitoring",
    order: 5,
    visible: true,
  },

  {
    id: "users",
    title: "Users",
    icon: Users,
    route: "/users",
    order: 6,
    visible: true,
  },

  {
    id: "security",
    title: "Security",
    icon: Shield,
    route: "/security",
    order: 7,
    visible: true,
  },

  {
    id: "settings",
    title: "Settings",
    icon: Settings,
    route: "/settings",
    order: 8,
    visible: true,
  },
].sort((a, b) => a.order - b.order);