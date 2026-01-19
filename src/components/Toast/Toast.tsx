import { type FC } from "react";
import { useToastState } from "./Toast.hooks";
import type { ToastProps } from "./Toast.types";
import css from "./Toast.module.css";

const Toast: FC<ToastProps> = ({
  message,
  type = "info",
  duration = 3000,
  closable = true,
  onClose,
  open,
}) => {
  const { isOpen, handleClose } = useToastState({ open, duration, onClose });

  const stateClass = isOpen ? css.open : css.closed;

  return (
    <div className={css.toastContainer} aria-live="polite" role="status" aria-hidden={!isOpen}>
      <div className={`${css.toast} ${css[`toast-${type}`]} ${stateClass}`}>
        <p className={css.message}>{message}</p>
        {closable && (
          <button
            type="button"
            className={css.closeButton}
            aria-label="Close toast"
            onClick={handleClose}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default Toast;
