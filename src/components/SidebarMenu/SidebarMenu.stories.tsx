import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import SidebarMenu from "./SidebarMenu";
import type { SidebarMenuItem } from "./SidebarMenu.types";

const baseItems: SidebarMenuItem[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "team", label: "Team" },
  { id: "projects", label: "Projects" },
];

const nestedItems: SidebarMenuItem[] = [
  { id: "overview", label: "Overview" },
  {
    id: "reports",
    label: "Reports",
    children: [
      { id: "sales", label: "Sales" },
      { id: "growth", label: "Growth" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    children: [
      {
        id: "preferences",
        label: "Preferences",
        children: [
          { id: "theme", label: "Theme" },
          { id: "alerts", label: "Alerts" },
        ],
      },
    ],
  },
];

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
  args: {
    title: "Workspace",
    isOpen: true,
    items: baseItems,
    onClose: () => {},
  },
};

export default meta;

type Story = StoryObj<typeof SidebarMenu>;

export const OneLevelOpen: Story = {};

export const TwoLevelOpen: Story = {
  args: {
    items: nestedItems,
    defaultExpandedIds: ["reports"],
  },
};

export const ClosedState: Story = {
  args: {
    isOpen: false,
    items: nestedItems,
    keepMounted: true,
    peek: 24,
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);

    return (
      <div style={{ minHeight: "60vh" }}>
        <button type="button" onClick={() => setOpen(true)}>
          Open Sidebar
        </button>
        <SidebarMenu {...args} isOpen={open} onClose={() => setOpen(false)} />
      </div>
    );
  },
  args: {
    items: nestedItems,
  },
};
