# Manifiesto de Contribución: Creando una Experiencia Full-Stack

¡Gracias por tu interés en contribuir\! Este documento es el manifiesto de nuestro compromiso con la calidad, la artesanía y las buenas prácticas en el desarrollo de nuestra aplicación full-stack.

## 📋 Tabla de Contenidos

1.  [Nuestra Filosofía](https://www.google.com/search?q=%23nuestra-filosof%C3%ADa)
2.  [Stack Tecnológico](https://www.google.com/search?q=%23stack-tecnol%C3%B3gico)
3.  [Estructura del Proyecto](https://www.google.com/search?q=%23estructura-del-proyecto)
4.  [Metodología API First](https://www.google.com/search?q=%23metodolog%C3%ADa-api-first)
5.  [Flujo de Trabajo con Git](https://www.google.com/search?q=%23flujo-de-trabajo-con-git)
6.  [Convenciones de Código](https://www.google.com/search?q=%23convenciones-de-c%C3%B3digo)
7.  [Control de Calidad y Principio de "Cero Código Basura"](https://www.google.com/search?q=%23control-de-calidad-y-principio-de-cero-c%C3%B3digo-basura)
8.  [Pruebas y Documentación](https://www.google.com/search?q=%23pruebas-y-documentaci%C3%B3n)

---

## Nuestra Filosofía

- **Artesanía del Software:** Escribimos código del que estamos orgullosos. Es limpio, legible, eficiente y mantenible.
- **Fundamentos Sólidos:** Dominamos las herramientas base. Construimos sobre la plataforma web estándar para garantizar rendimiento y longevidad.
- **Accesibilidad por Defecto:** Creamos experiencias para todos. La accesibilidad no es una ocurrencia tardía, es un requisito fundamental.

---

## Stack Tecnológico

Este proyecto se construye con un enfoque **"vanilla"**, utilizando tecnologías fundamentales de manera moderna y profesional.

### Backend

- **Entorno:** Node.js
- **Framework:** Express.js
- **Base de Datos:** MongoDB con Mongoose
- **Módulos:** ES Modules (`import`/`export`) exclusivamente.

### Frontend

- **Frameworks:** **Ninguno.** Construimos directamente sobre la plataforma web.
- **Maquetación:** HTML semántico y accesible. Cada etiqueta se elige por su significado.
- **Estilos:** CSS moderno. Se usa Flexbox y CSS Grid para la maquetación. Se definen las variables CSS (custom properties) en el seudocódigo :root para gestionar de forma centralizada colores, tipografía y espaciado. Además, se sigue un enfoque mobile-first y metodologías como BEM o CUBE CSS para mantener el código modular y escalable.
- **Lógica:** JavaScript puro (Vanilla JS) con ES Modules. Sin jQuery, sin React, sin atajos.

---

## 🏗️ Estructura del Proyecto

Adoptamos una estructura de **monorepo** para mantener el código organizado y escalable.

```
api-first-users/
├── backend/
│   ├── server.js             # Punto de entrada del backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── ...
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── pages/                # Archivos HTML (ej: index.html, signin.html)
│   ├── styles/               # Hojas de estilo CSS (ej: main.css, variables.css)
│   └── scripts/              # Lógica de cliente en Vanilla JS (ej: auth.js, api.js)
│
├── openapi.yaml              # Contrato API (Nuestra Fuente de Verdad)
└── contributing.md           # Nuestro Manifiesto (este archivo)
```

---

## 🎯 Metodología API First

1.  **El Contrato es la Ley:** `openapi.yaml` es la fuente única de verdad para toda la aplicación.
2.  **Diseñar Antes de Codificar:** Los endpoints, modelos y seguridad se definen en OpenAPI _antes_ de escribir una sola línea de código de implementación.
3.  **Desarrollo en Paralelo:** El contrato permite al frontend simular la API y desarrollarse en paralelo con el backend.
4.  **Validación Automática:** El backend usa `express-openapi-validator` para garantizar que la implementación se adhiera rigurosamente al contrato.

---

## 🔄 Flujo de Trabajo con Git

Para mantener la colaboración ágil en esta etapa inicial del proyecto, seguiremos un flujo de trabajo simple y directo a la rama principal (`main`). No se requiere el uso de ramas de desarrollo o _Pull Requests_ por el momento.

- **Prefijos de _Commit_**: Utiliza los siguientes prefijos para organizar el historial de cambios de manera clara y estandarizada:

  - `feat:` para nuevas funcionalidades.
  - `fix:` para corregir errores.
  - `docs:` para cambios en la documentación.
  - `refactor:` para mejoras en el código sin cambios de funcionalidad.
  - `chore:` para tareas de mantenimiento del proyecto.
  - `style:` para cambios de formato (espacios, comas, etc.).
  - `test:` para añadir o modificar pruebas.

- **Proceso**:
  1.  **Sincroniza**: Antes de empezar, actualiza tu repositorio local con la rama `main` del remoto (`git pull origin main`).
  2.  **Añade y Confirma**: Una vez que termines una tarea, agrega los archivos modificados (`git add .`) y haz un _commit_ con un mensaje descriptivo que incluya el prefijo adecuado (`git commit -m "feat: [tu mensaje]" `).
  3.  **Sube**: Envía tus cambios directamente a la rama `main` (`git push origin main`).

Este método nos permite una iteración rápida. A medida que el proyecto y el equipo crezcan, implementaremos un flujo más robusto con ramas y revisiones de código, lo cual se comunicará oportunamente.

---

## 💻 Convenciones de Código

- **Consistencia:** El estilo del código debe ser consistente en todo el proyecto y mantener una lógica contextual.
- **Nomenclatura:**
  - **JavaScript:** Usa **`camelCase`** para variables y funciones. Emplea **`PascalCase`** exclusivamente para clases de JavaScript.
  - **CSS y HTML:** Usa **`kebab-case`** para clases (`.user-card`) y para IDs (`#user-profile`).
- **Asincronía:** **`async/await`** es el estándar para operaciones asíncronas.
- **Control de errores:** Utiliza **`try...catch`** para manejar errores y asegura que los mensajes sean claros y útiles para el desarrollo.
- **Comentarios:** El código debe ser auto-explicativo. Usa comentarios solo para explicar el _porqué_ de una lógica compleja, no el _qué_.

---

## 🛡️ Control de Calidad y Principio de "Cero Código Basura"

El **código basura** (o **bad code**) es inaceptable. Esto incluye, pero no se limita a:

- Código duplicado.
- Código que no se utiliza.
- Nombres de variables o funciones confusos.
- Funciones que hacen demasiadas cosas.
- Código comentado sin razón.
- Atajos que comprometen la legibilidad o el rendimiento.
- Ignorar las pautas de accesibilidad web.

### Checklist Pre-Commit

- [ ] ¿Mi código sigue el stack tecnológico definido (Vanilla, ES Modules)?
- [ ] ¿He seguido la estructura de archivos y las convenciones de nombrado?
- [ ] ¿Mi HTML es semántico y accesible?
- [ ] ¿Mi CSS es moderno, modular y responsivo?
- [ ] ¿Mi código (frontend y backend) es limpio, legible y está libre de "código basura"?
- [ ] ¿Las respuestas de la API cumplen con la especificación de `openapi.yaml`?
- [ ] ¿He creado la documentación necesaria para mis cambios?

---

## Pruebas y Documentación

- **Pruebas:** Aunque el proyecto inicie sin un marco de pruebas, el objetivo es implementar **pruebas unitarias y de integración** para asegurar la estabilidad del código.
- **Documentación:** El código debe ser legible por sí mismo. Para lógica compleja, utiliza comentarios (`JSDoc`) y mantén el archivo `README.md` actualizado con instrucciones claras de instalación y uso.

---

**¡Gracias por unirte a esta misión y comprometerte con la calidad\! 🎉**
