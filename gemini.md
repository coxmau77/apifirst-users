# Bitácora del Arquitecto: Un Viaje Iterativo Full-Stack

Bienvenido, artesano. Adoptamos un enfoque iterativo. Cada clase es un paso atómico, seguro y funcional. Avanzamos con fluidez, en bloques de ~30 minutos, asegurando la calidad en cada commit.

---

## Módulo 0: El Blueprint (60 min)

*Sentamos las bases. Cada paso es un ladrillo fundamental en nuestra construcción.*

### Clase 0.0: Configuración Inicial y Repositorio
- **Objetivo:** Inicializar el repositorio de Git y configurarlo para un flujo de trabajo limpio.
- **Acciones:**
    1.  `git init` para inicializar el repositorio local.
    2.  Crear un archivo `.gitignore` en la raíz y añadir las entradas `backend/node_modules/` y `.env` para evitar que se suban al repositorio.
    3.  **Opcional (Recomendado):**
        - Crear un nuevo repositorio en GitHub (sin `README.md`, `.gitignore` o licencia).
        - Copiar la URL del repositorio remoto.
        - Ejecutar `git remote add origin <URL_DEL_REPOSITORIO>` para conectar el repositorio local con el remoto.
- **✅ Tarea Git:** `git commit -m "chore: initial project setup and git initialization"`

### Clase 0.1: Estructura de Directorios
- **Objetivo:** Crear la estructura de carpetas principal.
- **Acción:** Crear directorios `backend` y `frontend`.
- **✅ Tarea Git:** `git commit -m "chore: create backend and frontend directories"`

### Clase 0.2: Inicialización del Backend
- **Objetivo:** Configurar el `package.json` del backend.
- **Acción:** `cd backend`, `npm init -y`, añadir `"type": "module"`, y definir script `dev` como `"node --watch server.js"`.
- **✅ Tarea Git:** `git commit -m "chore(backend): initialize node project"`

---

## Módulo 1: El Contrato API (60 min)

*Definimos el lenguaje común. El contrato es la ley.*

### Clase 1.1: Definición Inicial de OpenAPI
- **Objetivo:** Crear el archivo de contrato con información básica.
- **Acción:** Crear `openapi.yaml` en la raíz con `openapi`, `info` y `servers`.
- **✅ Tarea Git:** `git commit -m "feat(api): add initial openapi spec"`

### Clase 1.2: Esquemas de Datos
- **Objetivo:** Definir los modelos de datos principales en la API.
- **Acción:** En `openapi.yaml`, definir los esquemas `User`, `LoginCredentials` y `Error`. El esquema `User` debe incluir todos los campos que definimos (`name`, `role`, `status`, `internalNotes`, etc.).
- **✅ Tarea Git:** `git commit -m "feat(api): define core data schemas"`

---

## Módulo 2: Backend - Cimientos (120 min)

*Construimos la sala de máquinas. Seguridad y configuración primero.*

### Clase 2.1: Servidor y Seguridad Básica
- **Objetivo:** Crear el servidor Express e instalar dependencias.
- **Acción:** En `backend/`, instalar `express`, `dotenv`, `helmet`, `express-mongo-sanitize`. Crear `server.js` y configurar los middlewares de seguridad.
- **✅ Tarea Git:** `git commit -m "feat(backend): setup express server with security middlewares"`

### Clase 2.2: Variables de Entorno
- **Objetivo:** Establecer una configuración de entorno segura y replicable.
- **Acción:** Crear `.env` (y añadirlo a `.gitignore`) y `.env.example` con `PORT`, `MONGODB_URI`, `JWT_SECRET`.
- **✅ Tarea Git:** `git commit -m "chore(backend): add environment configuration"`

### Clase 2.3: Conexión a Base de Datos
- **Objetivo:** Conectar el servidor a MongoDB.
- **Acción:** Instalar `mongoose`. Añadir la lógica de conexión a `server.js` usando la variable de entorno `MONGODB_URI`.
- **✅ Tarea Git:** `git commit -m "feat(backend): establish mongodb connection"`

### Clase 2.4: Modelo User
- **Objetivo:** Implementar el esquema de usuario en el código.
- **Acción:** Crear `src/models/user.model.js` con el esquema de Mongoose, incluyendo `timestamps: true`.
  - **Nota:** Mongoose nombra la colección automáticamente usando el plural del nombre del modelo (ej. el modelo 'User' usará la colección 'users'). Esta es la convención estándar y recomendada.
- **✅ Tarea Git:** `git commit -m "feat(backend): implement user model"`

---

## Módulo 3: Frontend - Primeras Vistas (60 min)

*Damos cara a nuestro proyecto. Creamos las primeras interfaces estáticas.*

### Clase 3.1: Estructura y Estilos Base
- **Objetivo:** Crear la estructura de archivos del frontend y los estilos globales.
- **Acción:** Crear `frontend/pages`, `styles`, `scripts`. Crear `styles/variables.css` y `styles/main.css`.
- **✅ Tarea Git:** `git commit -m "feat(frontend): setup initial file structure and base styles"`

### Clase 3.2: Formularios de Autenticación
- **Objetivo:** Construir las páginas de registro e inicio de sesión.
- **Acción:** Crear `pages/signup.html` y `pages/signin.html` con formularios semánticos y accesibles.
  - **Nota:** Al enlazar archivos CSS y JS, es una buena práctica usar rutas absolutas desde la raíz (ej. `/styles/main.css`) en lugar de relativas (ej. `../styles/main.css`) para asegurar que los recursos se encuentren correctamente sin importar la anidación de las páginas.
- **✅ Tarea Git:** `git commit -m "feat(frontend): build authentication forms pages"`

---

## Módulo 4: Backend - Lógica de Autenticación (90 min)

*Implementamos la lógica que da vida al registro y login.*

### Clase 4.1: Controlador de Registro
- **Objetivo:** Crear la función para registrar nuevos usuarios.
- **Acción:** Instalar `bcrypt`. Crear `src/controllers/auth.controller.js` con una función `signup` que hashea la contraseña y guarda el nuevo usuario.
- **✅ Tarea Git:** `git commit -m "feat(backend): implement signup controller"`

### Clase 4.2: Controlador de Login
- **Objetivo:** Crear la función para autenticar usuarios y generar tokens.
- **Acción:** Instalar `jsonwebtoken`. Añadir la función `login` al controlador, que verifica la contraseña y genera un JWT.
- **✅ Tarea Git:** `git commit -m "feat(backend): implement login controller and JWT generation"`

### Clase 4.3: Rutas y Validación de API
- **Objetivo:** Exponer los controladores a través de rutas y validarlas contra el contrato.
- **Acción:** Instalar `express-openapi-validator`. Crear `src/routes/auth.routes.js`. Configurar el middleware de validación en `server.js`.
  - **Nota de Arquitectura:** Es una buena práctica agrupar todas las rutas de la API bajo un prefijo común (ej. `/api`). Esto evita colisiones con las rutas del frontend (archivos estáticos) y organiza mejor la aplicación.
- **✅ Tarea Git:** `git commit -m "feat(backend): add auth routes and openapi validation"`

---

## Módulo 5: Conexión Frontend-Backend (60 min)

*El puente se construye. El frontend aprende a hablar con el backend.*

### Clase 5.1: Lógica de Registro de Cliente
- **Objetivo:** Hacer que el formulario de registro funcione.
- **Acción:** En `frontend/scripts`, crear `api.js` y `auth.js`. Implementar la lógica para enviar el formulario de `signup` y mostrar feedback visual (carga/error/éxito).
- **✅ Tarea Git:** `git commit -m "feat(frontend): implement client-side signup logic with visual feedback"`

### Clase 5.2: Lógica de Login de Cliente
- **Objetivo:** Hacer que el formulario de login funcione y gestionar la sesión.
- **Acción:** Añadir la lógica de `login` a `auth.js`. Al recibir el JWT, guardarlo en `localStorage` y redirigir al usuario a una futura página de perfil.
- **✅ Tarea Git:** `git commit -m "feat(frontend): implement client-side login logic and session management"`

### Clase 5.3: UI Dinámica y Seguridad en Frontend
- **Objetivo:** Refinar la interfaz para que reaccione al estado de autenticación del usuario y proteger las vistas del cliente.
- **Acciones:**
    1.  Crear una función auxiliar para decodificar el JWT en el frontend y leer el rol del usuario.
    2.  Implementar un script global que se ejecute en todas las páginas para gestionar la visibilidad de los elementos de navegación (Login, Logout, Admin) basándose en la existencia y el contenido del token.
    3.  Añadir una guarda de ruta en el script de la página de administración (`admin.js`) para restringir el acceso solo a roles autorizados y mostrar un mensaje de "Acceso Denegado" si no se cumplen los permisos.
- **✅ Tarea Git:** `git commit -m "feat(frontend): implement dynamic UI and client-side route protection"`

---

## Módulo 6: Autorización por Roles (90 min)

*Implementamos guardianes que controlan el acceso basado en privilegios.*

### Clase 6.1: Middleware de Autenticación
- **Objetivo:** Crear un middleware que verifique la validez de un JWT.
- **Acción:** Crear `backend/src/middlewares/auth.middleware.js` que decodifica el token y adjunta los datos del usuario al objeto `request`.
- **✅ Tarea Git:** `git commit -m "feat(backend): create JWT authentication middleware"`

### Clase 6.2: Middleware de Autorización
- **Objetivo:** Crear un middleware que verifique roles de usuario.
- **Acción:** Crear `backend/src/middlewares/authorization.middleware.js` que compruebe si el rol del usuario autenticado está en la lista de roles permitidos para una ruta.
- **✅ Tarea Git:** `git commit -m "feat(backend): create role authorization middleware"`

### Clase 6.3: Protección de Rutas
- **Objetivo:** Aplicar los middlewares para proteger rutas y datos.
- **Acción:** Crear una ruta protegida de ejemplo (ej: `GET /users/profile`) y aplicarle ambos middlewares.
- **✅ Tarea Git:** `git commit -m "feat(backend): protect sample route with auth middlewares"`

---

## Módulo 7: Panel de Administración (120 min)

*Construimos el centro de mando para la gestión de usuarios.*

### Clase 7.1: API de Administración
- **Objetivo:** Definir y crear los endpoints para el CRUD de usuarios.
- **Acción:** En `openapi.yaml`, definir los endpoints de admin. En el backend, crear las rutas y controladores correspondientes, protegidos por el middleware de autorización (ej: solo para roles `admin` y `super`).
- **✅ Tarea Git:** `git commit -m "feat(backend): implement admin API endpoints"`

### Clase 7.2: Vista del Panel (Frontend)
- **Objetivo:** Construir la interfaz del panel de administración.
- **Acción:** Crear `frontend/pages/admin.html`. Añadir una tabla para listar usuarios y formularios para las acciones de gestión.
- **✅ Tarea Git:** `git commit -m "feat(frontend): build admin panel view"`

### Clase 7.3: Lógica del Panel (Frontend)
- **Objetivo:** Conectar la vista del panel con la API de administración.
- **Acción:** Crear `frontend/scripts/admin.js`. Implementar la lógica para obtener la lista de usuarios y mostrarla. Añadir manejadores de eventos para los botones de editar, cambiar estado, etc.
- **✅ Tarea Git:** `git commit -m "feat(frontend): implement admin panel logic"`

### Clase 7.4: Refinamiento del Panel
- **Objetivo:** Añadir la funcionalidad de notas internas y borrado.
- **Acción:** Implementar la lógica (frontend y backend) para añadir y ver notas internas. Asegurarse de que el botón de eliminar solo sea visible y funcional para el rol `super`.
- **✅ Tarea Git:** `git commit -m "feat: implement internal notes and super admin features"`

### Clase 7.5: Refactorización de Edad a Fecha de Nacimiento
- **Objetivo:** Mejorar la robustez del modelo de datos del usuario, reemplazando un campo volátil (`age`) por uno persistente (`birthDate`).
- **Acciones:**
    1.  **Backend:** Modificar el `user.model.js` para almacenar `birthDate` (Fecha) y exponer `age` (Edad) como un campo virtual calculado.
    2.  **API:** Actualizar `openapi.yaml` para que las peticiones de creación/actualización de usuario requieran `birthDate`.
    3.  **Frontend:** Reemplazar los campos de entrada de edad por selectores de fecha en los formularios de `signup.html` y `admin.html`.
- **✅ Tarea Git:** `git commit -m "refactor(user): replace age with birthDate and virtual age"`

---

## Módulo 8: Pulido Final y Despliegue (60 min)

*Preparamos nuestra creación para el mundo.*

### Clase 8.1: Preparación para Despliegue
- **Objetivo:** Configurar la aplicación para un entorno de producción.
- **Acción:** Revisar todas las variables de entorno. Añadir un script `start` en `package.json` para producción. Verificar que la aplicación se construye y ejecuta correctamente.
- **✅ Tarea Git:** `git commit -m "chore: prepare application for deployment"`

### Clase 8.2: Documentación Final
- **Objetivo:** Crear una documentación completa y útil.
- **Acción:** Crear un `README.md` detallado en la raíz del proyecto con la descripción, arquitectura, y guías de instalación, ejecución y despliegue.
- **✅ Tarea Git:** `git commit -m "docs: create final project readme"`cripción, arquitectura, y guías de instalación, ejecución y despliegue.
- **✅ Tarea Git:** `git commit -m "docs: create final project readme"`