import { type ComponentProps, useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Input from "./Input";
import { normalizeValue } from "./Input.utils";

const meta: Meta<typeof Input> = {
  title: "Input/Input",
  component: Input,
  args: {
    placeholder: "Type something",
  },
  argTypes: {
    type: {
      control: "select",
      options: ["text", "password", "number"],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Input>;

const renderControlled = (args: Partial<ComponentProps<typeof Input>>) => {
  const [value, setValue] = useState(() => normalizeValue(args.value));

  useEffect(() => {
    setValue(normalizeValue(args.value));
  }, [args.value]);

  return <Input {...args} value={value} onValueChange={setValue} />;
};

export const Text: Story = {
  render: renderControlled,
  args: {
    type: "text",
  },
};

export const Password: Story = {
  render: renderControlled,
  args: {
    type: "password",
    placeholder: "Secret phrase",
  },
};

export const Number: Story = {
  render: renderControlled,
  args: {
    type: "number",
    placeholder: "42",
  },
};

export const Clearable: Story = {
  render: renderControlled,
  args: {
    type: "text",
    clearable: true,
    value: "Clear me",
  },
};

export const PasswordClearable: Story = {
  render: renderControlled,
  args: {
    type: "password",
    clearable: true,
    value: "hunter2",
  },
};
