import { useEffect, useState } from "react";

interface UseToastStateOptions {
  open?: boolean;
  duration: number;
  onClose?: () => void;
}

export const useToastState = ({ open, duration, onClose }: UseToastStateOptions) => {
  const isControlled = open !== undefined;
  const [internalOpen, setInternalOpen] = useState(true);
  const isOpen = isControlled ? open : internalOpen;

  useEffect(() => {
    if (!isOpen || duration <= 0) return;

    const timer = setTimeout(() => {
      if (!isControlled) {
        setInternalOpen(false);
      }
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, isControlled, isOpen, onClose]);

  const handleClose = () => {
    if (!isControlled) {
      setInternalOpen(false);
    }
    onClose?.();
  };

  return { isOpen, handleClose };
};
