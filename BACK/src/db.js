/* Importación del driver oficial de Oracle para Node.js */
const oracledb = require("oracledb");

/* Establece que los resultados de las consultas SQL sean objetos JSON (clave: valor) 
   en lugar de simples arrays, facilitando su envío al frontend de Angular */
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

/* Define la lógica para establecer comunicación con la base de datos Oracle */
async function getConnection() {
  return oracledb.getConnection({

    /* Usuario de la base de datos creado específicamente para el proyecto */
    user: process.env.DB_USER,
    
    /* Contraseña gestionada de forma segura desde el archivo .env */
    password: process.env.DB_PASSWORD,
    
    /* Cadena de conexión que incluye el host, puerto y el nombre del servicio (SID/PDB) de Oracle XE */
    connectString: process.env.DB_CONNECT_STRING,
  });
}

/* Permite que esta función de conexión sea reutilizada en los controladores o rutas de la API */
module.exports = { getConnection };