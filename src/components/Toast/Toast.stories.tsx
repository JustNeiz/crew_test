import type { Meta, StoryObj } from "@storybook/react-vite";
import Toast from "./Toast";

const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
  args: {
    message: "Saved successfully",
    type: "success",
    closable: true,
  },
  argTypes: {
    type: {
      control: "select",
      options: ["success", "error", "info"],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Toast>;

export const Success: Story = {};

export const Error: Story = {
  args: {
    message: "Something went wrong",
    type: "error",
  },
};

export const InfoLong: Story = {
  args: {
    message: "Background sync is running",
    type: "info",
    duration: 5000,
  },
};

export const Pinned: Story = {
  args: {
    message: "Pinned toast (duration 0)",
    duration: 0,
    closable: true,
    open: true,
  },
};

export const NotClosable: Story = {
  args: {
    message: "Auto dismiss only",
    closable: false,
    duration: 2000,
  },
};
