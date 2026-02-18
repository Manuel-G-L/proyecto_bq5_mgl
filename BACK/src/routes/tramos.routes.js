/* Importación de Express para gestionar el sistema de enrutamiento */
const express = require("express");

/* Creación de un objeto router para definir endpoints específicos de forma modular */
const router = express.Router();

/* Importación de la función de conexión desde nuestro archivo de configuración de base de datos */
const { getConnection } = require("../db");

/* Definición de la ruta raíz (GET /) para obtener todo el catálogo de tramos */
router.get("/", async (req, res) => {
  
  /* Variable para gestionar la instancia de la conexión */
  let conn;
  try {
    
    /* Establece comunicación con la base de datos Oracle XE */
    conn = await getConnection();
    
    /* Ejecución de sentencia SQL mediante el driver oracledb */
    /* Selecciona todos los campos (NOMBRE, IMAGEN, DESCRIPCION, etc.) de la tabla TRAMOS */
    const result = await conn.execute(`SELECT * FROM TRAMOS`);
    
    /* Envío de resultados al cliente (Angular) en formato JSON */
    /* result.rows contiene el array de objetos gracias a OUT_FORMAT_OBJECT */
    res.json(result.rows);

  } catch (e) {
    res.status(500).json({ error: e.message });

  } finally {
    
    /* Cierre de conexión obligatorio. Libera los recursos del servidor de Oracle (Pool) */
    if (conn) {
      try {
        await conn.close();
      } catch (err) {
        console.error("Error al cerrar conexión:", err);
      }
    }
  }
});

/* Permite que app.js use este grupo de rutas bajo el prefijo /api/tramos */
module.exports = router;