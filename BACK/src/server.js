/* Carga la configuración de variables de entorno desde el archivo .env */
require("dotenv").config();

/* Importa la configuración de Express (rutas de Oracle...) definida en app.js */
const app = require("./app");

/* Define el puerto de escucha. Usa la variable de entorno PORT o el 3000 por defecto para desarrollo */
const PORT = process.env.PORT || 3000;

/* El servidor comienza a escuchar peticiones HTTP entrantes */
app.listen(PORT, () => {
  
  /* Feedback en consola para confirmar que la conexión con el puerto es exitosa */
  console.log(`Touge Master corriendo en http://localhost:${PORT}`);

});