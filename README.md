# Gestruni

Aplicación web para la gestión de un centro de formación desarrollada para la práctica obligatoria de Aplicaciones Web (UCM). Permite consultar cursos, docentes y aulas, gestionar matrículas de alumnos y administrar la oferta formativa mediante una API REST conectada a MariaDB.

## Estructura del proyecto

- `server.js`: punto de entrada que levanta el servidor HTTP en el puerto configurado (por defecto `3000`).
- `app.js`: configuración de Express, sesiones (`express-session`), motor de plantillas EJS, ficheros estáticos y rutas.
- `config/db.js`: configuración del pool de conexiones a MariaDB (`mysql2/promise`).
- `middlewares/`: middlewares de control de sesión y roles (`authMiddleware.js`) y validación de formularios en servidor (`validationMiddleware.js`).
- `routes/`: rutas de la aplicación (`authRoutes.js`, `cursosRoutes.js`, `docentesRoutes.js`, `aulasRoutes.js`, `matriculasRoutes.js`, `usuariosRoutes.js`, `adminRoutes.js`).
- `services/`: consultas SQL parametrizadas y lógica de negocio (control de aforo, solapamiento de aulas y reactivación de matrículas).
- `views/`: plantillas EJS (`index.ejs`, `cursos.ejs`, `detalles_cursos.ejs`, `docentes.ejs`, `aulas.ejs`, `matriculas.ejs`, `login.ejs`, `register.ejs`, `perfil.ejs`, `administracion.ejs`) y parciales en `views/partials/`.
- `public/`: recursos estáticos del cliente (`css/` con Bootstrap 5 y `style.css`, `js/` con las peticiones `fetch` y manipulación del DOM, `img/` y `bootstrap-icons/`).
- `.env.example`: plantilla con las variables de entorno necesarias para la conexión a la base de datos.

## Requisitos previos

- Node.js (v18 o superior) y npm.
- MariaDB o MySQL (por ejemplo, mediante XAMPP).

## Instalación y puesta en marcha

1. Clonar el repositorio o descomprimir el proyecto y entrar en su carpeta:

```bash
git clone https://github.com/Pablo2173/Gestruni
cd Gestruni
```

2. Instalar las dependencias definidas en `package.json`:

```bash
npm install
```

3. Preparar la base de datos en MariaDB:
   - Arrancar el servicio MySQL/MariaDB (desde XAMPP o el gestor local).
   - Importar el script oficial de la asignatura (`aw_practica.sql`) para crear las tablas y cargar los datos iniciales.

4. Configurar las variables de entorno:
   Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=aw_practica
SESSION_SECRET=gestruni_secret_2026
```

## Ejecución

Modo normal:

```bash
npm start
```

Modo desarrollo (reinicio automático con `nodemon`):

```bash
npm run dev
```

Una vez arrancado el servidor, abrir `http://localhost:3000` en el navegador.

## Perfiles de acceso

- **Visitante**: puede navegar por Inicio, Cursos, Docentes y Aulas, además de registrarse o iniciar sesión.
- **Alumno**: cualquier usuario registrado desde `/register` (se crea automáticamente con rol `alumno`). Puede matricularse, ver sus matrículas, cancelarlas o reactivarlas y editar su perfil.
- **Administrador**: usuario con rol `admin` en la tabla `usuarios`. Tiene acceso a la creación, edición y activación/desactivación de cursos, gestión global de matrículas y al panel de `/administracion`.