
# AguaFix - Frontend

Aplicación web para el registro y seguimiento de reportes relacionados con problemas de agua. Permite a los usuarios crear una cuenta, iniciar sesión, registrar incidencias con fotografías y consultar los reportes enviados.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- CSS
- Lucide React
- API REST
- JSON Web Token (JWT)
- Amazon S3 para almacenamiento de fotografías

## Funcionalidades

- Registro de usuarios.
- Inicio y cierre de sesión.
- Autenticación mediante JWT.
- Persistencia de sesión utilizando localStorage.
- Creación de reportes de incidencias.
- Captura de dirección, descripción, nivel de severidad y teléfono.
- Carga de fotografías.
- Vista previa de imágenes antes de enviar.
- Consulta de reportes registrados.
- Visualización de fotografías almacenadas mediante URLs de Amazon S3.
- Indicadores de reportes por nivel de severidad.

## Conexión con la API

La aplicación consume la siguiente API:

`http://aguafix-512.ddnsking.com`

Endpoints utilizados:

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/` | Verificar el estado de la API |
| POST | `/api/auth/register` | Registrar usuarios |
| POST | `/api/auth/login` | Iniciar sesión |
| POST | `/api/reports` | Crear reportes |
| GET | `/api/reports` | Consultar reportes |

Las solicitudes protegidas utilizan un token JWT mediante el encabezado Authorization.

## Instalación y ejecución

### Requisitos

- Node.js
- npm
- Git

### 1. Clonar el repositorio

```bash
git clone https://github.com/issababas/AguaFix-Frontend.git
```

### 2. Entrar al proyecto

```bash
cd AguaFix-Frontend
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

Vite mostrará la dirección local para abrir la aplicación en el navegador.

### 5. Generar compilación de producción

```bash
npm run build
```

## Estructura del proyecto

```text
AGUAFIX_FRONT/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   │   ├── Auth.jsx
│   │   ├── Reports.jsx
│   │   └── Reports.css
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Almacenamiento y seguridad

- La autenticación utiliza tokens JWT proporcionados por la API.
- Las fotografías de los reportes se envían mediante `FormData`.
- Las imágenes se almacenan en Amazon S3 a través del backend.
- El token de autenticación se conserva en el almacenamiento local del navegador.
- No se deben subir contraseñas, credenciales privadas ni archivos `.env` con secretos al repositorio.

## Estado del proyecto

El frontend se encuentra integrado con la API y se han probado los flujos de registro, inicio de sesión, creación de reportes y consulta de reportes con sus fotografías.

La recepción del correo automático de notificación queda pendiente de confirmación por parte del equipo responsable del backend.
