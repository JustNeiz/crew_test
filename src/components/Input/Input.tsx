import { type ChangeEvent, type FC, useRef, useState } from "react";
import { ClearIcon, EyeIcon } from "./Input.icons";
import type { InputProps } from "./Input.types";
import { NUMBER_PATTERN, getInputType, mergeClassNames, normalizeValue } from "./Input.utils";
import css from "./Input.module.css";

const Input: FC<InputProps> = ({
  type = "text",
  clearable = false,
  onClear,
  className,
  value,
  onChange,
  onValueChange,
  ...props
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const currentValue = normalizeValue(value);
  const isPasswordField = type === "password";
  const isNumberField = type === "number";
  const canClear = clearable && currentValue.length > 0;

  const inputType = getInputType(type, isPasswordVisible);

  const handleClear = () => {
    onValueChange("");
    onClear?.();
    inputRef.current?.focus();
  };

  const handleTogglePassword = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;

    if (isNumberField && nextValue !== "" && !NUMBER_PATTERN.test(nextValue)) {
      return;
    }

    onValueChange(nextValue);
    onChange?.(event);
  };

  return (
    <div className={mergeClassNames(css.container, className)}>
      <input
        {...props}
        ref={inputRef}
        className={css.input}
        type={inputType}
        inputMode={isNumberField ? "numeric" : undefined}
        value={currentValue}
        onChange={handleChange}
      />
      {(canClear || isPasswordField) && (
        <div className={css.iconGroup}>
          {canClear && (
            <button
              type="button"
              className={css.iconButton}
              aria-label="Clear input"
              onClick={handleClear}
            >
              <ClearIcon />
            </button>
          )}
          {isPasswordField && (
            <button
              type="button"
              className={css.iconButton}
              aria-label={isPasswordVisible ? "Hide password" : "Show password"}
              onClick={handleTogglePassword}
            >
              <EyeIcon hidden={isPasswordVisible} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Input;
