# API de Gestión de Tareas

API REST completa con **Express.js 5**, **TypeScript strict** y **Supabase** como base de datos PostgreSQL en la nube.

## Stack

| Tecnología | Versión | Rol |
|---|---|---|
| Express.js | 5.x | Framework HTTP |
| TypeScript | 5.x (strict) | Tipado estático |
| Supabase | latest | PostgreSQL + Auth |
| Zod | 3.x | Validación de schemas |
| Jest + Supertest | 29.x | Testing |
| Docker | multistage | Deploy |

## Estructura

```
src/
├── config/         # Supabase client, validación de env
├── controllers/    # Handlers HTTP
├── middleware/     # Auth, logger, validación, rate limiting
├── models/         # Interfaces TypeScript
├── routes/         # Definición de rutas
├── schemas/        # Validaciones Zod
├── services/       # Lógica de negocio
├── types/          # Extensión de tipos Express
└── __tests__/      # Tests de integración
```

## Setup

### 1. Clonar e instalar dependencias

```bash
git clone <repo-url>
cd api-tasks
npm install
```

### 2. Configurar Supabase

1. Crear proyecto en [supabase.com](https://supabase.com)
2. Ir a **SQL Editor** y ejecutar el contenido de `supabase-schema.sql`
3. Copiar las credenciales desde **Project Settings → API**

### 3. Variables de entorno

```bash
cp .env.example .env
# Editar .env con tus credenciales de Supabase
```

### 4. Correr en desarrollo

```bash
npm run dev
```

El servidor inicia en `http://localhost:3000`

## Endpoints

| Método | Ruta | Descripción | Auth |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Registrar usuario | No |
| POST | `/api/v1/auth/login` | Login → JWT | No |
| GET | `/api/v1/tasks` | Listar tareas | Sí |
| GET | `/api/v1/tasks/:id` | Obtener tarea | Sí |
| POST | `/api/v1/tasks` | Crear tarea | Sí |
| PATCH | `/api/v1/tasks/:id` | Actualizar tarea | Sí |
| DELETE | `/api/v1/tasks/:id` | Eliminar tarea | Sí |
| GET | `/health` | Health check | No |

## Uso de la API

### Registrar usuario

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "usuario@email.com", "password": "mipassword"}'
```

### Login

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "usuario@email.com", "password": "mipassword"}'
# Guarda el token retornado
```

### Crear tarea

```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"title": "Mi primera tarea", "priority": "high"}'
```

## Scripts

```bash
npm run dev      # Desarrollo con hot-reload
npm run build    # Compilar TypeScript
npm start        # Producción (requiere build previo)
npm test         # Tests con cobertura
npm run lint     # Verificar tipos TypeScript
```

## Docker

```bash
# Build
docker build -t api-tasks .

# Run
docker run -p 3000:3000 --env-file .env api-tasks
```

## Deploy en Railway

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

Agregar las variables de entorno en el dashboard de Railway.
