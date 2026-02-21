import { toast } from "sonner";

interface ToastOptions {
  duration?: number;
  position?:
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "top-center"
    | "bottom-center";
  dismissible?: boolean;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  cancel?: {
    label: string;
    onClick: () => void;
  };
  id?: string | number;
  unstyled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

interface ConfirmOptions {
  confirmLabel?: string;
  cancelLabel?: string;
  description?: string;
  duration?: number;
}

interface LoadingToastMessages {
  loading?: string;
  success?: string;
  error?: string;
}

export function useNotifications() {
  const showSuccess = (message: string, options?: Partial<ToastOptions>) => {
    toast.success(message, {
      duration: 4000,
      ...options,
    });
  };

  const showError = (message: string, options?: Partial<ToastOptions>) => {
    toast.error(message, {
      duration: 5000,
      ...options,
    });
  };

  const showInfo = (message: string, options?: Partial<ToastOptions>) => {
    toast.info(message, {
      duration: 4000,
      ...options,
    });
  };

  const showWarning = (message: string, options?: Partial<ToastOptions>) => {
    toast.warning(message, {
      duration: 4500,
      ...options,
    });
  };

  const showConfirm = (
    message: string,
    onConfirm: () => void,
    options?: ConfirmOptions,
  ) => {
    toast(message, {
      description: options?.description,
      action: {
        label: options?.confirmLabel || "Confirmar",
        onClick: onConfirm,
      },
      cancel: {
        label: options?.cancelLabel || "Cancelar",
        onClick: () => {},
      },
      duration: options?.duration || 6000,
    });
  };

  const showLoading = <T>(
    promise: Promise<T>,
    messages?: LoadingToastMessages,
  ) => {
    return toast.promise(promise, {
      loading: messages?.loading || "Cargando...",
      success: messages?.success || "Operación completada exitosamente",
      error: messages?.error || "Ocurrió un error",
    });
  };

  const dismiss = (toastId?: string | number) => {
    toast.dismiss(toastId);
  };

  const dismissAll = () => {
    toast.dismiss();
  };

  return {
    success: showSuccess,
    error: showError,
    info: showInfo,
    warning: showWarning,
    confirm: showConfirm,
    loading: showLoading,
    dismiss,
    dismissAll,
  } as const;
}
