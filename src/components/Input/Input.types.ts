import type { InputHTMLAttributes } from "react";

export interface InputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type" | "defaultValue" | "value" | "onChange"
  > {
  type?: "text" | "password" | "number";
  value: InputHTMLAttributes<HTMLInputElement>["value"];
  onChange?: InputHTMLAttributes<HTMLInputElement>["onChange"];
  clearable?: boolean;
  onClear?: () => void;
  onValueChange: (nextValue: string) => void;
}
