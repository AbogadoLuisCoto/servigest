# ServiGest Backend (Autenticación, Roles y Usuarios)

API REST desarrollada con Node.js, Express, Prisma ORM y PostgreSQL 17 siguiendo arquitectura en capas.

## Estructura de carpetas

- `src/config`: variables de entorno, cliente Prisma y configuración Swagger.
- `src/routes`: definición de rutas `/api/auth`, `/api/usuarios` y `/api/roles`.
- `src/middlewares`: autenticación JWT, autorización por rol, validación con Zod y manejo centralizado de errores.
- `src/controllers`: manejo de petición/respuesta HTTP.
- `src/services`: reglas de negocio de autenticación, restablecimiento de contraseña y usuarios.
- `src/repositories`: acceso a datos mediante Prisma.
- `src/validators`: esquemas de validación con Zod.
- `src/utils`: utilidades de hash y errores operacionales.
- `prisma`: `schema.prisma` y `seed.js`.

## Variables de entorno

Copia `.env.example` a `.env` y configura:

- `DATABASE_URL`: cadena de conexión a la base `servigest` en PostgreSQL 17.
- `JWT_SECRET`: clave secreta para firmar tokens JWT.
- `JWT_EXPIRES_IN`: tiempo de expiración del token (ej. `8h`).
- `ADMIN_NOMBRE`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`: credenciales iniciales creadas por el seed.

## Instalación y migración

1. Instalar dependencias:
   `npm install`
2. Asegurar que exista la base de datos `servigest` en PostgreSQL 17 y ejecutar migraciones:
   `npx prisma migrate dev --name init`
3. Ejecutar seed de roles y administrador inicial:
   `npx prisma:seed`
4. Levantar el servidor:
   `npm run dev`

Documentación interactiva disponible en `http://localhost:3000/api/docs`.

## Ejemplos de endpoints

- `POST /api/auth/login` -> `{"email": "...", "password": "..."}`
- `POST /api/auth/logout` -> Requiere `Authorization: Bearer <token>`
- `GET /api/auth/perfil` -> Requiere `Authorization: Bearer <token>`
- `PATCH /api/auth/perfil` -> `{"nombre": "Nuevo Nombre"}` (requiere token)
- `POST /api/auth/recuperar` -> `{"email": "..."}` (devuelve `token` en entornos distintos a `production`)
- `POST /api/auth/restablecer` -> `{"token": "...", "nuevaPassword": "..."}`
- `GET /api/usuarios?page=1&limit=10&rol=TECNICO&q=ana` -> Solo `ADMINISTRADOR`
- `POST /api/usuarios` -> Solo `ADMINISTRADOR`
- `GET /api/usuarios/:id` -> Solo `ADMINISTRADOR`
- `PATCH /api/usuarios/:id` -> Solo `ADMINISTRADOR`
- `PATCH /api/usuarios/:id/estado` -> `{"activo": false}` (solo `ADMINISTRADOR`, sin borrado físico)
- `GET /api/roles` -> Solo `ADMINISTRADOR`
