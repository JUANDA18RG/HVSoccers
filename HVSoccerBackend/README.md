# 🚀 Dropi Gestor Backend

Backend API desarrollado con NestJS para el sistema de gestión Dropi Gestor. Proporciona autenticación, gestión de usuarios y configuración de integración con Dropi.

## 📋 Características

- ✅ **Autenticación JWT** - Login y registro de usuarios
- ✅ **Gestión de usuarios** - Perfiles y configuración
- ✅ **Integración Dropi** - API Key, configuración de tienda
- ✅ **Base de datos PostgreSQL** - Con TypeORM
- ✅ **Validación de datos** - Con class-validator
- ✅ **CORS habilitado** - Para conectar con frontend
- ✅ **Arquitectura modular** - Estructura escalable de NestJS

## 🛠️ Tecnologías

- **NestJS** - Framework backend
- **TypeScript** - Lenguaje de programación  
- **PostgreSQL** - Base de datos principal
- **TypeORM** - ORM para base de datos
- **JWT** - Autenticación basada en tokens
- **bcryptjs** - Hashing de contraseñas
- **class-validator** - Validación de DTOs

## 📁 Estructura del Proyecto

```
src/
├── auth/                    # Módulo de autenticación
│   ├── dto/                # Data Transfer Objects
│   │   ├── login.dto.ts    # DTO para login
│   │   ├── register.dto.ts # DTO para registro
│   │   └── update-settings.dto.ts # DTO para configuración
│   ├── auth.controller.ts  # Controlador REST
│   ├── auth.service.ts     # Lógica de negocio
│   └── auth.module.ts      # Configuración del módulo
├── entities/               # Entidades de base de datos
│   ├── user.entity.ts      # Entidad Usuario
│   └── index.ts           # Exportaciones
├── app.controller.ts      # Controlador principal
├── app.service.ts         # Servicio principal
├── app.module.ts          # Módulo principal
└── main.ts               # Punto de entrada
```

## 🚦 Endpoints API

### Autenticación

| Método | Endpoint | Descripción | Body |
|--------|----------|-------------|------|
| `POST` | `/api/v1/auth/register` | Registro de usuario | `RegisterDto` |
| `POST` | `/api/v1/auth/login` | Inicio de sesión | `LoginDto` |
| `GET` | `/api/v1/auth/me` | Obtener perfil | Header: `Authorization` |
| `PUT` | `/api/v1/auth/settings` | Actualizar configuración | `UpdateUserSettingsDto` |

## 🔧 Instalación y Configuración

### 1. Prerrequisitos
- Node.js >= 18
- PostgreSQL >= 12
- npm o yarn

### 2. Instalación
```bash
# Instalar dependencias
npm install

# Copiar archivo de configuración
cp .env.example .env
```

### 3. Configuración de Base de Datos

Edita el archivo `.env`:
```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=tu_usuario
DATABASE_PASSWORD=tu_password
DATABASE_NAME=dropi_gestor

JWT_SECRET=tu-secret-key-super-seguro
JWT_EXPIRES_IN=1d

PORT=3001
NODE_ENV=development

FRONTEND_URL=http://localhost:5173
```

### 4. Ejecutar el Proyecto

#### Desarrollo
```bash
npm run start:dev
```

#### Producción
```bash
npm run build
npm run start:prod
```

## 🗃️ Base de Datos

### Entidad Usuario
La tabla `users` incluye campos específicos para la integración con Dropi:

- **Información básica**: email, firstName, lastName, password, role, status
- **Configuración Dropi**: dropiApiKey, dropiStoreName, dropiStoreUrl
- **Configuración avanzada**: dropiSettings (JSON con currency, language, notifications, integrations)
- **Metadatos**: createdAt, updatedAt, lastLoginAt

## 🔒 Seguridad

- **Contraseñas hasheadas** con bcrypt (salt rounds: 12)
- **JWT tokens** con expiración configurable
- **Validación de entrada** en todos los endpoints
- **CORS** configurado para dominios específicos
- **Campos sensibles** excluidos de las respuestas

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run start:dev        # Servidor con hot reload
npm run start:debug      # Modo debug

# Producción
npm run build           # Compilar TypeScript
npm run start:prod      # Servidor producción

# Testing
npm run test           # Tests unitarios
npm run test:e2e       # Tests end-to-end
npm run test:cov       # Coverage

# Linting
npm run lint           # Verificar código
npm run lint:fix       # Corregir automáticamente
```

## 🤝 Integración con Frontend

El backend está configurado para conectar con el frontend en `http://localhost:5173`. 

### Headers requeridos:
- `Content-Type: application/json`
- `Authorization: Bearer {token}` (para endpoints protegidos)

### Respuestas API:
- **200/201**: Éxito
- **400**: Datos inválidos
- **401**: No autorizado
- **409**: Conflicto (email duplicado)
- **500**: Error del servidor

---

> 💡 **Tip**: Este backend está diseñado para ser modular y escalable. Cada nueva funcionalidad debe seguir la estructura de módulos de NestJS para mantener el código organizado y mantenible.
