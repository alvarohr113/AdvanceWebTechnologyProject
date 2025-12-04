# Aplicación Web de Comercio Electrónico

Este proyecto es una aplicación completa de comercio electrónico que consta de tres partes principales: Frontend (Tienda), Backend (API y Base de Datos) y Panel de Administración.

## Estructura del Proyecto

El proyecto está organizado en tres carpetas principales:

- **frontend/**: La aplicación de cara al cliente donde los usuarios pueden ver productos, añadirlos al carrito y realizar compras.
- **backend/**: El servidor API que gestiona la lógica de negocio, la conexión con la base de datos MongoDB y la autenticación.
- **admin/**: El panel de administración para gestionar los productos (añadir, listar, eliminar).

## Tecnologías Utilizadas

- **Frontend**: React.js, CSS
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT (JSON Web Tokens), Multer (subida de imágenes)
- **Admin**: React.js (Vite)

## Configuración e Instalación

### Requisitos Previos
- Node.js instalado
- MongoDB (Atlas o local)

### 1. Configuración del Backend

1. Navega a la carpeta `backend`:
   ```bash
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Crea un archivo `.env` en la carpeta `backend` y añade tu cadena de conexión a MongoDB:
   ```env
   MONGODB_URI=tu_cadena_de_conexion_mongodb
   ```
4. Inicia el servidor:
   ```bash
   node index.js
   ```
   El servidor se ejecutará en el puerto 4000.

### 2. Configuración del Frontend

1. Navega a la carpeta `frontend`:
   ```bash
   cd frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia la aplicación:
   ```bash
   npm start
   ```

### 3. Configuración del Panel de Administración

1. Navega a la carpeta `admin`:
   ```bash
   cd admin
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia la aplicación:
   ```bash
   npm run dev
   ```

## Funcionalidades Principales

- **Autenticación de Usuarios**: Registro e inicio de sesión.
- **Catálogo de Productos**: Visualización de productos por categorías (Hombres, Mujeres, Niños).
- **Carrito de Compras**: Añadir y eliminar productos, ver el total.
- **Gestión de Productos (Admin)**: Subir nuevos productos con imágenes y detalles, listar todos los productos disponibles.
- **Subida de Imágenes**: Almacenamiento de imágenes de productos en el servidor.

## Notas Adicionales

- La conexión a la base de datos se ha asegurado utilizando variables de entorno.
- El backend sirve las imágenes estáticas subidas en la carpeta `upload/images`.
