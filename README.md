# Videogames API

API REST autenticada para gestionar un catálogo de videojuegos y sus estudios, desarrollada con Node.js, Express y PostgreSQL.

![Listado de videojuegos](docs/screenshots/07-list-games.png)

## Índice

- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos previos](#requisitos-previos)
- [Instalación](#instalación)
- [Modelo de datos](#modelo-de-datos)
- [Endpoints](#endpoints)
- [Autenticación](#autenticación)
- [Capturas de funcionamiento](#capturas-de-funcionamiento)
- [Códigos HTTP utilizados](#códigos-http-utilizados)
- [Decisiones técnicas](#decisiones-técnicas)

---

## Tecnologías

| Tecnología | Uso |
|------------|-----|
| Node.js + Express 5 | Servidor y enrutado de la API REST |
| PostgreSQL + `pg` | Persistencia con consultas parametrizadas |
| `jsonwebtoken` | Autenticación mediante JWT |
| `bcryptjs` | Hash de contraseñas |
| Zod | Validación de los cuerpos de las peticiones |
| dotenv | Variables de entorno |

## Estructura del proyecto

```
videogames-api/
├── sql/
│   └── init.sql              # Creación de tablas
├── src/
│   ├── controllers/          # Lógica de cada recurso
│   ├── db/pool.js            # Conexión a PostgreSQL
│   ├── middleware/           # auth (JWT), validate (Zod), errorHandler
│   ├── routes/               # Definición de rutas
│   ├── schemas/              # Esquemas de validación Zod
│   └── index.js              # Punto de entrada
├── docs/screenshots/         # Capturas usadas en este README
└── .env.example
```

## Requisitos previos

- Node.js v18 o superior
- PostgreSQL v14 o superior

## Instalación

1. Clona el repositorio e instala dependencias:

   ```bash
   git clone https://github.com/angelalop03/videogames-api.git
   cd videogames-api
   npm install
   ```

2. Crea el archivo `.env` basándote en `.env.example`:

   ```bash
   cp .env.example .env
   ```

3. Rellena las variables de entorno en `.env` con tus credenciales:

   | Variable | Descripción |
   |----------|-------------|
   | `DB_HOST` / `DB_PORT` | Host y puerto de PostgreSQL |
   | `DB_USER` / `DB_PASSWORD` | Credenciales de la base de datos |
   | `DB_NAME` | Nombre de la base de datos (`videogames_db`) |
   | `JWT_SECRET` | Secreto para firmar los tokens |
   | `PORT` | Puerto del servidor (por defecto `3000`) |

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

## Modelo de datos

```
users                 studios                 games
─────────────         ─────────────           ─────────────
id (PK)               id (PK)        1 ──┐    id (PK)
username (único)      name                │   title
email (único)         country             │   genre
password_hash         founded_year        │   release_year
created_at            created_at          └─N studio_id (FK)
                                              created_at
```

Un estudio puede tener muchos videojuegos; cada videojuego pertenece a un único estudio.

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

### Reglas de validación

| Recurso | Campo | Regla |
|---------|-------|-------|
| Usuario | `username` | 3–50 caracteres, solo alfanumérico |
| Usuario | `email` | Email válido |
| Usuario | `password` | Mínimo 8 caracteres, al menos una mayúscula y un número |
| Estudio | `name` | Obligatorio, máx. 255 caracteres |
| Estudio | `country` | Opcional, máx. 100 caracteres |
| Estudio | `founded_year` | Opcional, entero entre 1900 y 2100 |
| Videojuego | `title` | Obligatorio, máx. 255 caracteres |
| Videojuego | `genre` | Opcional, máx. 100 caracteres |
| Videojuego | `release_year` | Opcional, entero entre 1900 y 2100 |
| Videojuego | `studio_id` | Obligatorio, entero positivo |

---

## Autenticación

Los endpoints protegidos requieren el header:

```
Authorization: Bearer <token>
```

El token se obtiene haciendo POST a `/api/auth/login`. Expira en 24 horas.

---

## Capturas de funcionamiento

Peticiones reales ejecutadas contra la API en local.

### 1. Registro de usuario

Se crea el usuario y se devuelve sin el hash de la contraseña.

![Registro de usuario](docs/screenshots/01-register.png)

### 2. Validación de datos con Zod

Si el cuerpo no cumple el esquema, la API responde `400` con los errores de cada campo.

![Validación con Zod](docs/screenshots/02-register-validation.png)

### 3. Login y obtención del JWT

![Login](docs/screenshots/03-login.png)

### 4. Acceso a una ruta protegida sin token

![Ruta protegida sin token](docs/screenshots/04-no-token.png)

### 5. Crear un estudio (autenticado)

![Crear estudio](docs/screenshots/05-create-studio.png)

### 6. Crear un videojuego

![Crear videojuego](docs/screenshots/06-create-game.png)

### 7. Listado de videojuegos con el nombre del estudio

El listado hace un `JOIN` con `studios` para incluir `studio_name`.

![Listado de videojuegos](docs/screenshots/07-list-games.png)

### 8. Videojuegos de un estudio

![Videojuegos de un estudio](docs/screenshots/08-studio-games.png)

### 9. Actualizar un videojuego

![Actualizar videojuego](docs/screenshots/09-update-game.png)

### 10. Eliminar un estudio con videojuegos asociados

No se permite borrar un estudio que todavía tiene videojuegos: la API responde `409 Conflict`.

![Conflicto al eliminar estudio](docs/screenshots/10-delete-studio-conflict.png)

### 11. Recurso inexistente

![Recurso no encontrado](docs/screenshots/11-not-found.png)

### 12. Eliminar un videojuego

![Eliminar videojuego](docs/screenshots/12-delete-game.png)

---

## Códigos HTTP utilizados

| Código | Significado |
|--------|-------------|
| 200 | OK |
| 201 | Recurso creado |
| 400 | Datos de entrada inválidos |
| 401 | No autenticado o token inválido |
| 404 | Recurso no encontrado |
| 409 | Conflicto (ej: eliminar estudio con juegos asociados, usuario o email ya registrado) |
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
