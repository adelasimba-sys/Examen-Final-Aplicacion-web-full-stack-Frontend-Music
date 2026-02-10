[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/zV6b-ZXN)
# React: Pokédex

## Datos del estudiante
- **Nombre:** Jennifer Simba
- **Carrera:** Ing. Software 

## Descripción General
Este repositorio contiene el desarrollo de una aplicación para la gestión de un catálogo musical, construida de forma progresiva a través de tres laboratorios, utilizando React, Material UI y el consumo de una API REST desarrollada en Django.
---

## Laboratorio 9: Introducción a React, Componentes y MUI

### Objetivo
Construir la interfaz base de la aplicación de música. Se diseñaron componentes reutilizables como tarjetas de álbumes y encabezados utilizando la librería **Material UI** bajo una estética de modo oscuro.

### Requisitos previos
- Node.js y npm instalados
- Editor de código (recomendado: VS Code)
- Navegador actualizado (recomendado: Chrome)
- React (usar Vite)

### Requisitos técnicos
- Material UI (@mui/material, @emotion/react, @emotion/styled)
- Datos simulados (sin consumo de API)

### Estructura del proyecto
```
/src
  /components
    Header.jsx
    AlbumCard.jsx
  /pages
    App.jsx
  /data
    albums.js
  main.jsx
```

---

## Laboratorio 10: Llamadas a API REST con Axios

### Objetivo
Sincronizar el frontend con el backend de Django para listar artistas y álbumes dinámicamente, eliminando el uso de datos simulados (mock data).

### Requisitos técnicos
- Axios para realizar peticiones HTTP
- Variables de entorno (.env) para configurar URLs de API
- Servicios reutilizables para las llamadas a API

### Nuevas características
- Consumo de endpoints `/api/albums/` y `/api/artists/`.
- Configuración de URL base en archivo `.env`.
- Creación de `albumService.js` y `artistService.js`.

---
### Estructura actualizada
```
/src
  /components
    #### Tus componentes irán aquí
  /pages
    App.jsx
  /services
    #### Tus servicios irán aquí
  .env
  main.jsx
```

### Variables de entorno (.env)
```
VITE_API_BASE_URL=http://localhost:8000
VITE_API_MEDIA_URL=${VITE_API_BASE_URL}/media/
```

---

## Laboratorio 11: Llamadas a API REST con Axios y Gestión de Autorización

### Objetivo
Implementar un sistema de gestión musical completo que incluya autenticación, protección de rutas y la capacidad de subir archivos binarios (portadas de álbumes).

### Requisitos técnicos
- Autenticación OAuth con Django
- Gestión de tokens de acceso en localStorage
- Interceptores de Axios para agregar tokens a las peticiones
- Rutas protegidas con React Router
- Formulario de login y creación de Álbum

### Nuevas características
- Página de login con autenticación OAuth (`/login`)
- Página para agregar Álbum (`/add-Álbum`)
- Sistema de logout con revocación de token
- Protección de rutas basada en autenticación
- Conversión de imágenes a base64
- Interceptores de Axios para autorización

### Estructura actualizada
```
/src
  /components
    Header.jsx
    AlbumCard.jsx
  /pages
    App.jsx
    Login.jsx
    AddAlbum.jsx
  /services
    albumService.js
  .env
  main.jsx
```

### Variables de entorno (.env)
```
VITE_API_BASE_URL=http://localhost:8000
VITE_API_MEDIA_URL=${VITE_API_BASE_URL}/media/
VITE_API_CLIENT_ID=tu_client_id
VITE_API_CLIENT_SECRET=tu_client_secret
```

---

## Instalación del proyecto

1. **Clonar el repositorio** (este paso lo hará GitHub Classroom automáticamente).
2. Abrir en VS Code la carpeta de tu repositorio clonado
3. Instalar las dependencias base:
   ```bash
   npm install
   ```
4. Instalar Material UI y sus dependencias:
   ```bash
   npm install @mui/material @emotion/react @emotion/styled
   ```
5. Instalar Axios (necesario desde Laboratorio 10):
   ```bash
   npm install axios
   ```
6. Instalar React Router (necesario desde Laboratorio 11):
   ```bash
   npm install react-router-dom
   ```

### Comandos útiles
- Ejecutar el servidor de desarrollo
    ```bash
    npm run dev
    ```
- Comprobar versión de dependencias
    ```bash
    npm list
    ```
- Limpiar dependencias
    ```bash
    rm -rf node_modules
    npm install
    ```

### Comandos git
- Verificar los archivos modificados
    ```bash
    git status
    ```
- Agregar archivos al área de preparación
    ```bash
    git add .
    ```
- Realizar un commit
    ```bash
    git commit -m "Laboratorio [9/10/11]: descripción de cambios"
    ```
- Enviar los cambios a github
    ```bash
    git push
    ```
