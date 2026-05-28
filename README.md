# Videogames API

API REST autenticada para gestionar un catálogo de videojuegos, desarrollada con Node.js, Express y PostgreSQL.

## Requisitos previos

- Node.js v18 o superior
- PostgreSQL v14 o superior

## Instalación

1. Clona el repositorio e instala dependencias:
```bash
   npm install
```

2. Crea el archivo `.env` basándote en `.env.example`:
```bash
   cp .env.example .env
```

3. Rellena las variables de entorno en `.env` con tus credenciales.

4. Crea la base de datos y las tablas:
```bash
   psql -U postgres -c "CREATE DATABASE videogames_db;"
   psql -U postgres -d videogames_db -f sql/init.sql
```

5. Arranca el servidor:
```bash
   npm run dev
```

El servidor estará disponible en `http://localhost:3000`.

---

## Endpoints

### Autenticación (públicos)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | /api/auth/register | Registrar nuevo usuario |
| POST | /api/auth/login | Iniciar sesión y obtener JWT |

### Estudios

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| GET | /api/studios | No | Obtener todos los estudios |
| GET | /api/studios/:id | No | Obtener estudio por ID |
| GET | /api/studios/:id/games | No | Obtener videojuegos de un estudio |
| POST | /api/studios | Sí | Crear nuevo estudio |
| PUT | /api/studios/:id | Sí | Actualizar estudio |
| DELETE | /api/studios/:id | Sí | Eliminar estudio |

### Videojuegos

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| GET | /api/games | No | Obtener todos los videojuegos (incluye nombre del estudio) |
| GET | /api/games/:id | No | Obtener videojuego por ID (incluye nombre del estudio) |
| POST | /api/games | Sí | Crear nuevo videojuego |
| PUT | /api/games/:id | Sí | Actualizar videojuego |
| DELETE | /api/games/:id | Sí | Eliminar videojuego |

---

## Autenticación

Los endpoints protegidos requieren un header:
Authorization:Bearer <token>
El token se obtiene haciendo POST a `/api/auth/login`. Expira en 24 horas.

---

## Códigos HTTP utilizados

| Código | Significado |
|--------|-------------|
| 200 | OK |
| 201 | Recurso creado |
| 400 | Datos de entrada inválidos |
| 401 | No autenticado o token inválido |
| 404 | Recurso no encontrado |
| 409 | Conflicto (ej: eliminar estudio con juegos asociados) |
| 500 | Error interno del servidor |

---

## Decisiones técnicas

- **Express**: framework minimalista y flexible para construir la API REST.
- **PostgreSQL + pg**: base de datos relacional con consultas parametrizadas para prevenir SQL injection.
- **JWT**: autenticación stateless mediante Bearer Token con expiración de 24h.
- **bcryptjs**: hashing seguro de contraseñas con salt automático.
- **Zod**: validación de esquemas en los endpoints POST y PUT con errores descriptivos.
- **dotenv**: gestión de variables de entorno separando configuración del código.
- **Estructura por capas**: separación en controllers, routes, middleware, schemas y db para mantener responsabilidades claras y código mantenible.