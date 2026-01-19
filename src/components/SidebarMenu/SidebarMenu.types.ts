import type { ReactNode } from "react";

export interface SidebarMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  children?: SidebarMenuItem[];
}

export interface SidebarMenuProps {
  isOpen: boolean;
  items: SidebarMenuItem[];
  onClose: () => void;
  title?: string;
  width?: number | string;
  defaultExpandedIds?: string[];
  keepMounted?: boolean;
  peek?: number;
}
