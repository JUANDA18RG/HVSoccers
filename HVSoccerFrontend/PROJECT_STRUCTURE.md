# 📁 Estructura del Proyecto Dropi Gestor Frontend

## 🎯 Organización General

Este proyecto sigue una arquitectura modular y escalable con separación clara de responsabilidades, utilizando React 19, TypeScript, Vite y Tailwind CSS.

```
DropiGestorFrontend/
├── public/               # Archivos estáticos
├── src/
│   ├── app/             # Páginas y rutas de la aplicación
│   │   ├── dashboard/   # Dashboard principal con datos
│   │   ├── login/       # Página de autenticación
│   │   ├── register/    # Página de registro
│   │   └── pages/       # Páginas del dashboard
│   │       ├── analiticas/    # Módulo de analíticas
│   │       ├── ciclo-de-vida/ # Gestión de ciclo de vida
│   │       ├── equipo/        # Gestión de equipo
│   │       ├── inicio/        # Página de inicio
│   │       └── proyectos/     # Gestión de proyectos
│   ├── components/      # Componentes reutilizables
│   │   ├── ui/          # Componentes base shadcn/ui
│   │   └── [específicos]# Componentes de la aplicación
│   ├── config/          # Configuraciones de la app
│   ├── contexts/        # Contextos de React para estado global
│   ├── hooks/           # Custom hooks reutilizables
│   ├── lib/             # Utilidades y helpers
│   ├── services/        # Servicios API (preparado para backend)
│   ├── styles/          # Estilos globales
│   └── types/           # Definiciones TypeScript
├── components.json      # Configuración shadcn/ui
├── package.json         # Dependencias y scripts
├── tsconfig.json        # Configuración TypeScript
└── vite.config.ts       # Configuración Vite
```

## 📋 Convenciones de Organización

### 🏗️ Tipos (types/)

**Propósito**: Todas las interfaces, tipos y definiciones de TypeScript

- **[`auth.ts`](src/types/auth.ts)** - Tipos relacionados con autenticación (User, AuthContextType, etc.)
- **[`common.ts`](src/types/common.ts)** - Tipos generales y utilitarios (BaseProps, etc.)
- **[`index.ts`](src/types/index.ts)** - Barrel export de todos los tipos

**Ejemplo de uso**:

```typescript
import type { User, AuthContextType } from "@/types/auth";
import type { BaseProps } from "@/types/common";
```

### 🪝 Hooks (hooks/)

**Propósito**: Lógica reutilizable y estado compartido

- **[`useAuth.ts`](src/hooks/useAuth.ts)** - Hook para acceder al contexto de autenticación
- **[`useAuthLogic.ts`](src/hooks/useAuthLogic.ts)** - Lógica de autenticación separada del componente
- **[`use-mobile.ts`](src/hooks/use-mobile.ts)** - Detección de dispositivos móviles
- **[`useNotifications.ts`](src/hooks/useNotifications.ts)** - Sistema unificado de notificaciones con Sonner
- **[`useNavigation.ts`](src/hooks/useNavigation.ts)** - Lógica de navegación general
- **[`useDashboardNavigation.ts`](src/hooks/useDashboardNavigation.ts)** - Navegación específica del dashboard
- **[`index.ts`](src/hooks/index.ts)** - Barrel export de todos los hooks

**Estructura recomendada**:

```typescript
// hooks/useExample.ts
export function useExample() {
  // ✅ Lógica del hook
  return {
    // estado y funciones
  };
}
```

### 🎭 Contextos (contexts/)

**Propósito**: Estado global de la aplicación

- **[`auth-context.ts`](src/contexts/auth-context.ts)** - Definición del contexto de auth (solo createContext)
- **[`AuthContext.tsx`](src/contexts/AuthContext.tsx)** - Proveedor del contexto de autenticación
- **[`DashboardNavigationContext.tsx`](src/contexts/DashboardNavigationContext.tsx)** - Contexto para navegación del dashboard

**Separación**:

- Contextos en archivos `.ts` (para evitar problemas de Fast Refresh)
- Proveedores en archivos `.tsx` (solo componentes)

### 🧩 Componentes (components/)

#### Estructura Actual:

- **`ui/`** - Componentes base reutilizables (shadcn/ui): Button, Input, Card, Table, etc.
- **Componentes específicos de la aplicación**:
  - **[`login-form.tsx`](src/components/login-form.tsx)** - Formulario de inicio de sesión
  - **[`signup-form.tsx`](src/components/signup-form.tsx)** - Formulario de registro
  - **[`DashboardContent.tsx`](src/components/DashboardContent.tsx)** - Contenido principal del dashboard
  - **[`ProtectedRoute.tsx`](src/components/ProtectedRoute.tsx)** - Componente de protección de rutas
  - **[`app-sidebar.tsx`](src/components/app-sidebar.tsx)** - Sidebar principal de la aplicación
  - **[`site-header.tsx`](src/components/site-header.tsx)** - Header del sitio
  - **[`nav-main.tsx`](src/components/nav-main.tsx)** - Navegación principal
  - **[`nav-secondary.tsx`](src/components/nav-secondary.tsx)** - Navegación secundaria
  - **[`nav-user.tsx`](src/components/nav-user.tsx)** - Menú de usuario
  - **[`nav-documents.tsx`](src/components/nav-documents.tsx)** - Navegación de documentos
  - **[`section-cards.tsx`](src/components/section-cards.tsx)** - Cards de secciones
  - **[`data-table.tsx`](src/components/data-table.tsx)** - Tabla de datos reutilizable
  - **[`chart-area-interactive.tsx`](src/components/chart-area-interactive.tsx)** - Gráfico interactivo

**Convenciones de naming**:

- PascalCase para nombres de componentes
- kebab-case para nombres de archivos cuando sea apropiado
- Componentes complejos en carpetas propias

### 📄 Páginas (app/)

**Propósito**: Rutas principales de la aplicación

#### Estructura Actual:

- **[`dashboard/`](src/app/dashboard/)** - Dashboard principal con `page.tsx` y `data.json`
- **[`login/`](src/app/login/)** - Página de autenticación
- **[`register/`](src/app/register/)** - Página de registro
- **[`pages/`](src/app/pages/)** - Páginas internas del dashboard:
  - **[`inicio/`](src/app/pages/inicio/)** - Página de inicio del dashboard
  - **[`analiticas/`](src/app/pages/analiticas/)** - Módulo de analíticas y reportes
  - **[`ciclo-de-vida/`](src/app/pages/ciclo-de-vida/)** - Gestión de ciclo de vida de proyectos
  - **[`proyectos/`](src/app/pages/proyectos/)** - Gestión de proyectos
  - **[`equipo/`](src/app/pages/equipo/)** - Gestión de equipo y miembros

- Cada carpeta contiene `page.tsx` como archivo principal de la ruta
- Archivos de datos asociados en la misma carpeta cuando es necesario

### ⚙️ Configuración (config/)

**Propósito**: Archivos de configuración de la aplicación

- **[`sections.ts`](src/config/sections.ts)** - Configuración de secciones del dashboard con iconos y orden

### 🔧 Servicios (services/)

**Propósito**: Comunicación con APIs y servicios externos

- Carpeta preparada para integración con backend
- Pendiente de implementar llamadas HTTP y manejo de APIs

## 🎨 Patrones de Código

### ✅ Buenas Prácticas

1. **Imports organizados**:

   ```typescript
   // 1. React imports
   import { useState, useEffect } from "react";

   // 2. Third party
   import { Button } from "@/components/ui/button";
   import { IconDashboard } from "@tabler/icons-react";

   // 3. Internal tipos
   import type { User } from "@/types/auth";
   import type { Section } from "@/config/sections";

   // 4. Internal components/hooks
   import { useAuth } from "@/hooks/useAuth";
   import { useNotifications } from "@/hooks/useNotifications";
   ```

2. **Tipos explícitos**:

   ```typescript
   // ✅ Bien - tipo explícito
   const user: User | null = getUser();
   const sections: Section[] = getSections();

   // ❌ Evitar - tipo implícito
   const user = getUser();
   ```

3. **Separación de lógica**:

   ```typescript
   // ✅ Hook separado para lógica compleja
   function useAuthLogic() {
     // lógica compleja aquí
   }

   // ✅ Componente limpio
   function LoginForm() {
     const { login } = useAuth();
     const { success, error } = useNotifications();
     return <form>...</form>;
   }
   ```

4. **Configuración centralizada**:

   ```typescript
   // ✅ Configuración en config/sections.ts
   export const SECTIONS: Section[] = [
     { id: "dashboard", title: "Inicio", icon: IconDashboard, order: 1 },
     // ...más secciones
   ];
   ```

### 🔄 Flujo de Datos

```
App
├── AuthProvider (contexto global de auth)
├── DashboardNavigationProvider (navegación del dashboard)
├── ProtectedRoute (validación de autenticación)
├── AppSidebar (navegación lateral con secciones)
├── SiteHeader (header con perfil de usuario)
└── DashboardContent (contenido principal dinámico)
```

## 🔐 Sistema de Autenticación

### Arquitectura Actual:

1. **[`types/auth.ts`](src/types/auth.ts)** - Interfaces y tipos para User, AuthContextType, etc.
2. **[`hooks/useAuthLogic.ts`](src/hooks/useAuthLogic.ts)** - Lógica pura de autenticación (login, logout, persistencia)
3. **[`contexts/auth-context.ts`](src/contexts/auth-context.ts)** - Definición del contexto React
4. **[`contexts/AuthContext.tsx`](src/contexts/AuthContext.tsx)** - Proveedor del contexto de autenticación
5. **[`hooks/useAuth.ts`](src/hooks/useAuth.ts)** - Hook para consumir el contexto de auth
6. **[`components/ProtectedRoute.tsx`](src/components/ProtectedRoute.tsx)** - Componente de protección de rutas
7. **[`components/login-form.tsx`](src/components/login-form.tsx)** - Formulario de inicio de sesión
8. **[`components/signup-form.tsx`](src/components/signup-form.tsx)** - Formulario de registro

### Flujo de Autenticación:

```
LoginForm → useAuthLogic → AuthContext → useAuth → ProtectedRoute → Dashboard
          ↓
    useNotifications (mensajes de éxito/error)
```

## 🎯 Sistema de Navegación

### Arquitectura de Navegación:

1. **[`config/sections.ts`](src/config/sections.ts)** - Configuración de secciones con iconos (@tabler/icons-react)
2. **[`contexts/DashboardNavigationContext.tsx`](src/contexts/DashboardNavigationContext.tsx)** - Estado de navegación
3. **[`hooks/useDashboardNavigation.ts`](src/hooks/useDashboardNavigation.ts)** - Lógica de navegación del dashboard
4. **[`components/app-sidebar.tsx`](src/components/app-sidebar.tsx)** - Sidebar principal con navegación
5. **[`components/nav-main.tsx`](src/components/nav-main.tsx)** - Componente de navegación principal

### Secciones Configuradas:

- **Inicio** (dashboard) - Página principal
- **Ciclo de Vida** (lifecycle) - Gestión de procesos
- **Analíticas** (analytics) - Reportes y métricas
- **Proyectos** (projects) - Gestión de proyectos
- **Equipo** (team) - Gestión de miembros
- **Configuración** (settings) - Ajustes del sistema

## 🛠️ Tecnologías y Dependencias

### Core:

- **React 19.2.0** - Framework de UI
- **TypeScript ~5.9.3** - Tipado estático
- **Vite 7.3.1** - Build tool y dev server
- **Tailwind CSS 4.1.18** - Framework de estilos

### UI y Componentes:

- **shadcn/ui** - Biblioteca de componentes base
- **@tabler/icons-react** - Iconos (dashboard, analytics, etc.)
- **Lucide React** - Iconos adicionales
- **Radix UI** - Primitivos de UI accesibles

### Funcionalidades:

- **Sonner** - Sistema de notificaciones/toast
- **@tanstack/react-table** - Tablas avanzadas
- **Recharts** - Gráficos y visualizaciones
- **@dnd-kit** - Drag and drop
- **Zod** - Validación de esquemas
- **Next Themes** - Gestión de temas
- **Class Variance Authority** - Utilidad para variantes CSS

### Herramientas de Desarrollo:

- **ESLint** - Linter de código
- **Bun** - Runtime y package manager
- **TypeScript ESLint** - Reglas de ESLint para TS

## 🎯 Próximos Pasos y Preparación

### Para Integrar Backend:

1. **Servicios API** - Implementar en [`services/`](src/services/) (carpeta preparada):
   - `api.ts` - Cliente HTTP base
   - `authService.ts` - Endpoints de autenticación
   - `projectService.ts` - APIs de proyectos
   - `teamService.ts` - APIs de equipo
   - `analyticsService.ts` - APIs de analíticas

2. **Autenticación Real**:
   - Actualizar [`useAuthLogic.ts`](src/hooks/useAuthLogic.ts) para usar APIs reales
   - Implementar JWT tokens y refresh tokens
   - Añadir interceptors HTTP para tokens automáticos

3. **Estado Real de Datos**:
   - Reemplazar [`dashboard/data.json`](src/app/dashboard/data.json) con llamadas API
   - Implementar loading states y error handling
   - Añadir cache y optimistic updates

### Para Escalabilidad:

1. **Estado Global Avanzado**:
   - Añadir `store/` para estado complejo (Zustand/Redux Toolkit)
   - Implementar state persistence
   - Gestión de estado de UI global

2. **Utilidades y Constantes**:
   - Crear `utils/` para funciones helper
   - Implementar `constants/` para valores constantes
   - Añadir validators con Zod

3. **Testing**:
   - Configurar Vitest para testing
   - Añadir `__tests__/` o archivos `.test.ts`
   - Testing de componentes con React Testing Library

4. **Performance**:
   - Implementar lazy loading de páginas
   - Optimización de bundles
   - Service Workers para offline support

### Estructura Lista para Producción:

```
src/
├── api/                 # (Próximo) Clientes API y endpoints
├── store/               # (Próximo) Estado global avanzado
├── utils/               # (Próximo) Funciones utilitarias
├── constants/           # (Próximo) Valores constantes
├── validators/          # (Próximo) Esquemas de validación
├── __tests__/          # (Próximo) Tests unitarios
└── workers/            # (Próximo) Service workers
```

## 📚 Recursos y Herramientas

### Documentación:

- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes base y patrones
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework de estilos
- **[Tabler Icons](https://tablericons.com/)** - Biblioteca de iconos
- **[Recharts](https://recharts.org/)** - Gráficos y visualizaciones
- **[React Table](https://tanstack.com/table)** - Tablas avanzadas

### Comandos Útiles:

```bash
# Desarrollo
bun dev                  # Iniciar servidor de desarrollo
bun build               # Build para producción
bun preview             # Preview del build

# Linting y calidad
bun lint                # Ejecutar ESLint
bun lint --fix          # Corregir errores automáticamente

# Dependencias
bun add <package>       # Instalar dependencia
bun add -d <package>    # Instalar dev dependency
```

### Estructura de Archivos por Funcionalidad:

#### 🔐 Autenticación:

- Tipos: [`types/auth.ts`](src/types/auth.ts)
- Lógica: [`hooks/useAuthLogic.ts`](src/hooks/useAuthLogic.ts), [`hooks/useAuth.ts`](src/hooks/useAuth.ts)
- Contexto: [`contexts/auth-context.ts`](src/contexts/auth-context.ts), [`contexts/AuthContext.tsx`](src/contexts/AuthContext.tsx)
- Componentes: [`components/ProtectedRoute.tsx`](src/components/ProtectedRoute.tsx), [`components/login-form.tsx`](src/components/login-form.tsx)

#### 🧭 Navegación:

- Configuración: [`config/sections.ts`](src/config/sections.ts)
- Contexto: [`contexts/DashboardNavigationContext.tsx`](src/contexts/DashboardNavigationContext.tsx)
- Hooks: [`hooks/useDashboardNavigation.ts`](src/hooks/useDashboardNavigation.ts), [`hooks/useNavigation.ts`](src/hooks/useNavigation.ts)
- Componentes: [`components/app-sidebar.tsx`](src/components/app-sidebar.tsx), [`components/nav-*.tsx`](src/components/)

#### 🔔 Notificaciones:

- Hook: [`hooks/useNotifications.ts`](src/hooks/useNotifications.ts)
- Implementado con **Sonner** toast library
- Configurado en [`App.tsx`](src/App.tsx) con `<Toaster>`

#### 📊 Dashboard:

- Página principal: [`app/dashboard/page.tsx`](src/app/dashboard/page.tsx)
- Datos: [`app/dashboard/data.json`](src/app/dashboard/data.json)
- Componente: [`components/DashboardContent.tsx`](src/components/DashboardContent.tsx)
- Páginas: [`app/pages/`](src/app/pages/) (inicio, analíticas, proyectos, etc.)

---

> 💡 **Tip**: El proyecto está estructurado para ser altamente mantenible y escalable. Cada módulo tiene responsabilidades claras y está preparado para integración con backend y funcionalidades avanzadas.

# 🔔 Sistema de Notificaciones Unificado

## 📋 Descripción

Sistema elegante y consistente de notificaciones usando Sonner toast para toda la aplicación Dropi Gestor.

## 🎯 Características

### ✅ **Hook `useNotifications`**

Hook personalizado que proporciona métodos unificados para mostrar notificaciones:

```typescript
import { useNotifications } from "@/hooks/useNotifications";

const { success, error, info, warning, confirm, loading } = useNotifications();
```

### 🎨 **Tipos de Notificaciones**

#### **1. Éxito** ✅

```typescript
success("¡Operación completada exitosamente!");
```

#### **2. Error** ❌

```typescript
error("Ocurrió un error al procesar la solicitud");
```

#### **3. Información** ℹ️

```typescript
info("Información importante para el usuario");
```

#### **4. Advertencia** ⚠️

```typescript
warning("Revisa los datos antes de continuar");
```

#### **5. Confirmación** 🤔

```typescript
confirm("¿Estás seguro de eliminar este elemento?", () => deleteItem(), {
  confirmLabel: "Eliminar",
  cancelLabel: "Cancelar",
  description: "Esta acción no se puede deshacer",
});
```

#### **6. Loading Promise** ⏳

```typescript
loading(
  "Guardando datos...",
  fetch("/api/save").then((res) => res.json()),
);
```

## 🎛️ **Configuración del Toaster**

En [App.tsx](src/App.tsx):

```tsx
<Toaster
  position="top-right"
  richColors // Colores mejorados
  expand // Expansión automática
  visibleToasts={3} // Máximo 3 toasts visibles
  closeButton // Botón de cerrar
  theme="system" // Tema automático
/>
```

## 🏗️ **Implementaciones Actuales**

### **Login Form**

- ✅ Error en campos vacíos
- ✅ Error en credenciales incorrectas
- ✅ Éxito al iniciar sesión

### **Dashboard Header**

- ✅ Confirmación elegante para logout
- ✅ Éxito al cerrar sesión

### **Sistema de Autenticación**

- ✅ Notificación de logout exitoso
- ✅ Manejo centralizado de estados

## 📱 **Ejemplos de Uso**

### **Formularios**

```typescript
const { success, error } = useNotifications();

const handleSubmit = async (data) => {
  try {
    await saveData(data);
    success("Datos guardados correctamente");
  } catch (err) {
    error("Error al guardar los datos");
  }
};
```

### **Operaciones Críticas**

```typescript
const { confirm } = useNotifications();

const handleDelete = () => {
  confirm("¿Eliminar registro?", () => deleteRecord(), {
    confirmLabel: "Sí, eliminar",
    description: "Esta acción es irreversible",
  });
};
```

### **Operaciones Asíncronas**

```typescript
const { loading } = useNotifications();

const handleUpload = (file) => {
  loading("Subiendo archivo...", uploadFile(file));
};
```

## 🎨 **Durations**

- **Success**: 4 segundos
- **Error**: 5 segundos
- **Info**: 4 segundos
- **Warning**: 4.5 segundos
- **Confirm**: 6 segundos
- **Loading**: Hasta completar promise

## 🚀 **Beneficios**

1. **Consistencia**: Mismo estilo en toda la app
2. **UX Mejorada**: Notificaciones elegantes sin `alert()`
3. **Configurabilidad**: Opciones personalizables
4. **Accesibilidad**: Soporte completo de a11y
5. **Performance**: Optimizado para múltiples toasts
6. **Responsive**: Se adapta a diferentes pantallas

## 📝 **Próximas Mejoras**

- [ ] Integración con sistema de logging
- [ ] Persistencia de notificaciones importantes
- [ ] Notificaciones push
- [ ] Templating avanzado
- [ ] Animaciones personalizadas
