# API REST - Sistema de Gestión de Biblioteca 📚

API RESTful desarrollada en Node.js con Express y MySQL para administrar un sistema de biblioteca. Incluye arquitectura modular, controladores independientes y respuestas HTTP estandarizadas.

---

## 🛠️ Tecnologías Utilizadas

* **Node.js**: Entorno de ejecución para JavaScript.
* **Express.js**: Framework para la creación de la API REST.
* **MySQL**: Base de datos relacional.
* **mysql2**: Conector para la gestión de consultas SQL.

---

## 📁 Estructura del Proyecto

```text
api-biblioteca/
├── src/
│   ├── config/
│   │   └── db.js                 # Conexión a la base de datos MySQL
│   ├── controllers/
│   │   ├── libros.controller.js  # Lógica de negocio para Libros
│   │   └── usuarios.controller.js# Lógica de negocio para Usuarios
│   ├── data/
│   │   ├── libros.data.js        # Almacenamiento local de prueba
│   │   └── usuarios.data.js      # Almacenamiento local de prueba
│   └── routes/
│       ├── libros.routes.js      # Definición de rutas de Libros
│       └── usuarios.routes.js    # Definición de rutas de Usuarios
├── index.js                      # Punto de entrada de la aplicación
├── package.json                  # Dependencias del proyecto
└── README.md                     # Documentación principal