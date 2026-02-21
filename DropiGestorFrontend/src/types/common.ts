/**
 * Tipos generales para componentes UI
 */

export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

// Tipos para formularios
export interface FormFieldProps extends BaseProps {
  label: string;
  required?: boolean;
  disabled?: boolean;
}

// Tipos para navegación
export interface NavItem {
  title: string;
  url: string;
  icon?: React.ComponentType;
  isActive?: boolean;
  items?: NavItem[];
}
