import type { InputProps } from "./Input.types";

export const NUMBER_PATTERN = /^-?\d*\.?\d*$/;

export const normalizeValue = (value: InputProps["value"]): string => {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.join(", ");
  return String(value);
};

export const mergeClassNames = (...classes: Array<string | undefined>) =>
  classes.filter(Boolean).join(" ");

export const getInputType = (type: InputProps["type"] | undefined, isPasswordVisible: boolean) =>
  type === "password" && !isPasswordVisible ? "password" : "text";
