/* Importación del framework Express para construir la API REST */
const express = require("express");

/* Importación de CORS para permitir que tu Front de Angular (puerto 4200) 
   pueda consultar esta API (puerto 3000) sin bloqueos de seguridad */
const cors = require("cors");

/* Importación del archivo de rutas donde se definen los endpoints (GET de tramos) */
const tramosRoutes = require("./routes/tramos.routes");

/* Módulo nativo de Node para gestionar rutas de archivos y carpetas de forma segura */
const path = require('path');

/* Inicialización de la aplicación Express */
const app = express();

/* Activa la política de intercambio de recursos de origen cruzado (CORS) */
app.use(cors());

/* Permite que el servidor entienda y procese datos en formato JSON en las peticiones */
app.use(express.json());

/* Ruta para las imamgenes de los tramos a usar */
app.use('/img', express.static(path.join(__dirname, '..', 'public', 'img')));

/* Definición de la ruta base para los endpoints de los tramos */
app.use("/api/tramos", tramosRoutes);

/* Exporta la configuración para que server.js pueda levantar el servidor */
module.exports = app;