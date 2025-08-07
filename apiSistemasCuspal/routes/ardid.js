const dotenv = require("dotenv");

// Asegúrate de especificar la ruta correcta si tu archivo .env no está en el directorio raíz
dotenv.config({ path: "../.env" });
const axios = require("axios");
const CryptoJS = require("crypto-js");
const express = require("express");
const router = express.Router();
const pool = require("../db");
const autenticarToken = require("../middlewares/autenticarToken"); // Asegúrate de que no use desestructuración
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const upload = require("../middlewares/multerConfig");
const fs = require("fs");
const path = require("path");

//########################## ESTA RUTA ES PUBLICA ##########################
// Ruta para descargar un archivo por nombre
router.get("/descargar/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  const ruta = path.join("/var/www/uploads", nombre);

  // Verifica que el archivo exista
  if (!fs.existsSync(ruta)) {
    return res.status(404).send("Archivo no encontrado");
  }

  res.download(ruta, nombre, (err) => {
    if (err) {
      console.error("Error al descargar:", err.message);
      res.status(500).send("Error al descargar el archivo");
    }
  });
});

//##########################################################################

// Uso del middleware para proteger todas las rutas (A PARTIR DE AQUI SON PRIVADAS)
router.use(autenticarToken);

// Registro de nuevo usuario
router.post("/register", async (req, res) => {
  try {
    const { username, password, email } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const guardarUsuario = await pool.query(
      "INSERT INTO usuarios (username, password, email) VALUES ($1, $2, $3) RETURNING *",
      [username, hashedPassword, email]
    );
    //res.status(201).json(guardarUsuario.rows[0]);
    const result = await pool.query("SELECT * FROM usuarios WHERE email = $1", [
      email,
    ]);
    const user = result.rows[0];

    const token = jwt.sign({ id: user.id, username: user.username }, "secret", {
      expiresIn: "1h",
    });
    await pool.query(
      "INSERT INTO auth_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)",
      [user.id, token, new Date(Date.now() + 3600000)]
    );
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      token: token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error en el servidor");
  }
});

// Login de usuario
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query("SELECT * FROM usuarios WHERE email = $1", [
      email,
    ]);
    if (result.rows.length === 0)
      return res.status(404).send("Usuario no encontrado");

    const user = result.rows[0];

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(401).send("Contraseña incorrecta");

    const token = jwt.sign({ id: user.id, username: user.username }, "secret", {
      expiresIn: "1h",
    });
    await pool.query(
      "INSERT INTO auth_tokens (user_id, token, expires_at) VALUES ($1, $2, $3)",
      [user.id, token, new Date(Date.now() + 3600000)]
    );
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      token: token,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error en el servidor");
  }
});

// Logout de usuario
router.post("/logout", async (req, res) => {
  try {
    const { userId } = req.body;

    await pool.query("DELETE FROM auth_tokens WHERE user_id = $1", [userId]);

    res.send("Sesión cerrada correctamente");
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error al cerrar sesión");
  }
});

//######## SISTEMA DE PUNTO DE CUENTA #######################

// Obtener los tipos y estatus de los documentos
router.get("/datos_maestro", async (req, res) => {
  try {
    const { str_tipo } = req.query;

    const result = await pool.query(
      'SELECT id, str_nombre	FROM "ardid".datos_maestro where str_tipo = $1 ORDER BY id DESC',
      [str_tipo]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error en el servidor");
  }
});

// Guardar un documento
router.post(
  "/documentos/upload",
  upload.single("archivo"),
  async (req, res) => {
    try {
      const {
        str_titulo,
        correlativo_doc,
        tipo_id,
        estatus_id,
        str_descripcion,
        fecha_documento,
        usuario_id,
      } = req.body;
      const archivo = req.file;

      if (!archivo) {
        return res.status(400).send("Archivo inválido o no enviado");
      }

      const rutaRelativa = `/var/www/uploads/${archivo.filename}`;

      const ano = fecha_documento.slice(0, 4);
      //Busco el correlativo del tipo de documento y año
      let correlativo = await pool.query(
        'SELECT id, id_tipo, ano, correlativo FROM "ardid".correlativos WHERE ano = $1 and id_tipo = $2',
        [ano, tipo_id]
      );
      //completo con ceros a la izquierda el correlativo para que sea de 4 digitos
      let numCorrelativo = correlativo.rows[0].correlativo
        .toString()
        .padStart(4, "0");
      const result = await pool.query(
        `INSERT INTO "ardid".documentos 
        (str_titulo, tipo_id, str_descripcion, fecha_documento, usuario_id, correlativo, correlativo_doc) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING *`,
        [
          str_titulo,
          tipo_id,
          str_descripcion,
          fecha_documento,
          usuario_id,
          ano + "-" + numCorrelativo,
          correlativo_doc,
        ]
      );

      //Guardo la ruta del archivo en esta tabla:
      const archivos = await pool.query(
        `INSERT INTO "ardid".documento_archivos(documento_id, estatus_id, str_ruta_archivo, usuario_id)
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
        [result.rows[0].id, estatus_id, rutaRelativa, usuario_id]
      );

      // Actualizo el correlativo en la base de datos al siguiente valor
      await pool.query(
        `UPDATE "ardid".correlativos SET correlativo=correlativo + 1 WHERE id_tipo=$1 and ano=$2`,
        [tipo_id, ano]
      );

      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error("Error al subir documento:", err.message);
      res.status(500).send("Error en el servidor al subir el documento");
    }
  }
);

//Agregar nuevo archivo al documento
router.post(
  "/subirDocumentos/upload",
  upload.single("archivo"),
  async (req, res) => {
    try {
      const { documento_id, estatus_id, usuario_id } = req.body;
      const archivo = req.file;

      //console.log(documento_id, estatus_id);

      if (!archivo) {
        return res.status(400).send("Archivo inválido o no enviado");
      }

      const rutaRelativa = `/var/www/uploads/${archivo.filename}`;

      //Guardo la ruta del archivo en esta tabla:
      const result = await pool.query(
        `INSERT INTO "ardid".documento_archivos(documento_id, estatus_id, str_ruta_archivo, usuario_id)
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
        [documento_id, estatus_id, rutaRelativa, usuario_id]
      );

      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error("Error al subir documento:", err.message);
      res.status(500).send("Error en el servidor al subir el documento");
    }
  }
);

//Agregar anexos al documento
router.post("/anexar/upload", upload.single("archivo"), async (req, res) => {
  try {
    const { documento_id, usuario_id, observacion } = req.body;
    const archivo = req.file;

    if (!archivo) {
      return res.status(400).send("Archivo inválido o no enviado");
    }

    const rutaRelativa = `/var/www/uploads/${archivo.filename}`;

    //Guardo la ruta del archivo en esta tabla:
    const result = await pool.query(
      `INSERT INTO "ardid".documento_anexos(documento_id, str_ruta_archivo, usuario_id, str_observacion)
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [documento_id, rutaRelativa, usuario_id, observacion]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error al subir anexo:", err.message);
    res.status(500).send("Error en el servidor al subir el anexo");
  }
});

// Obtener todos los documentos
router.get("/documentos", async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM "ardid".view_documentos order by id desc'
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error en el servidor");
  }
});

// Obtener todos los archivos asociados a un documento
router.get("/archivos_documentos", async (req, res) => {
  try {
    const { documento_id } = req.query;

    let result = await pool.query(
      `select row_number() OVER (ORDER BY ar.id) AS id, 

id as documento_id, archivo_id, correlativo, titulo, tipo_id, tipo, estatus_id, estatus, str_ruta_archivo, descripcion, fecha_documento, fecha_creacion, usuario, observacion
from (
        SELECT * FROM "ardid".view_documentos_archivos where id = $1
      ) as ar`,
      [documento_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error en el servidor");
  }
});

// Obtener todos los archivos asociados a un documento
router.get("/archivos_anexos", async (req, res) => {
  try {
    const { documento_id } = req.query;

    let result = await pool.query(
      `select row_number() OVER (ORDER BY ar.id) AS id, 

id as documento_id, archivo_id, correlativo, titulo, str_ruta_archivo, descripcion, fecha_documento, fecha_creacion, usuario, observacion
from (
        SELECT * FROM "ardid".view_documentos_anexos where id = $1
      ) as ar`,
      [documento_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error en el servidor");
  }
});

// Actualizar un documento y su archivo asociado
router.put("/documentos/:id", async (req, res) => {
  const documentoId = req.params.id;
  const {
    str_titulo,
    correlativo_doc,
    str_descripcion,
    fecha_documento,
    archivo_id,
    estatus_id,
    str_observacion,
  } = req.body;

  try {
    // Actualizar datos del documento
    await pool.query(
      'UPDATE "ardid".documentos SET str_titulo = $1, str_descripcion = $2, fecha_documento = $3, correlativo_doc= $5 WHERE id = $4',
      [
        str_titulo,
        str_descripcion,
        fecha_documento,
        documentoId,
        correlativo_doc,
      ]
    );

    // Actualizar datos del archivo asociado

    await pool.query(
      'UPDATE "ardid".documento_archivos SET estatus_id = $1, str_observacion = $2 WHERE id = $3',
      [estatus_id, str_observacion, archivo_id]
    );

    res.send("Documento actualizado correctamente");
  } catch (err) {
    console.error("Error al actualizar documento:", err.message);
    res.status(500).send("Error en el servidor al actualizar el documento");
  }
});

// Eliminar un documento y su archivo asociado
router.delete("/documentos/:id", async (req, res) => {
  const { id } = req.params;

  try {
    // 1. Obtener la ruta del archivo desde la base de datos
    const result = await pool.query(
      'SELECT id, str_ruta_archivo FROM "ardid".view_documentos_archivos WHERE archivo_id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).send("Documento no encontrado");
    }

    const rutaArchivo = result.rows[0].str_ruta_archivo;
    const documento_id = result.rows[0].id;

    // 2. Eliminar el archivo del sistema de archivos
    if (fs.existsSync(rutaArchivo)) {
      // Crear carpeta 'eliminados' si no existe
      const carpetaEliminados = path.join("/var/www/uploads", "eliminados");
      if (!fs.existsSync(carpetaEliminados)) {
        fs.mkdirSync(carpetaEliminados, { recursive: true });
      }
      // Copiar el archivo a la carpeta 'eliminados' manteniendo el mismo nombre
      const nombreArchivo = path.basename(rutaArchivo);
      const destino = path.join(carpetaEliminados, nombreArchivo);
      let destinoFinal = destino;
      if (fs.existsSync(destinoFinal)) {
        const ext = path.extname(nombreArchivo);
        const base = path.basename(nombreArchivo, ext);
        const fecha = new Date().toISOString().replace(/[:.]/g, "-");
        destinoFinal = path.join(carpetaEliminados, `${base}_${fecha}${ext}`);
      }
      try {
        fs.copyFileSync(rutaArchivo, destinoFinal);
        //console.log(`Archivo copiado a: ${destinoFinal}`);
      } catch (err) {
        console.error(
          `Error al copiar el archivo a eliminados: ${err.message}`
        );
        return res
          .status(500)
          .send(
            "No se pudo copiar el archivo a la carpeta eliminados. No se elimina el registro ni el archivo original."
          );
      }
      // Eliminar el archivo original solo si la copia fue exitosa
      try {
        fs.unlinkSync(rutaArchivo);
        //console.log(`Archivo original eliminado: ${rutaArchivo}`);
      } catch (err) {
        console.error(`Error al eliminar el archivo original: ${err.message}`);
        return res
          .status(500)
          .send("No se pudo eliminar el archivo original después de copiarlo.");
      }
    } else {
      console.warn(`Archivo no encontrado en el sistema: ${rutaArchivo}`);
    }

    // 3. Actualizar a true bol_eliminado
    await pool.query(
      'UPDATE "ardid".documento_archivos SET bol_eliminado = true WHERE id = $1',
      [id]
    );

    // 4. Eliminar el registro de la base de datos
    await pool.query('DELETE FROM "ardid".documento_archivos WHERE id = $1', [
      id,
    ]);

    const countFiles = await pool.query(
      "SELECT count(documento_id) as total FROM ardid.documento_archivos where documento_id = $1",
      [documento_id]
    );

    if (countFiles.rows[0].total == 0) {
      await pool.query('DELETE FROM "ardid".documentos WHERE id = $1', [
        documento_id,
      ]);
      res.send("Documento eliminado");
    } else {
      res.send("Archivo eliminado");
    }
  } catch (err) {
    console.error("Error al eliminar documento:", err.message);
    res.status(500).send("Error en el servidor al eliminar el documento");
  }
});

// Eliminar un anexo de un documento
router.delete("/anexo/:id", async (req, res) => {
  const { id } = req.params;

  try {
    // 1. Obtener la ruta del archivo desde la base de datos
    const result = await pool.query(
      'SELECT id, str_ruta_archivo FROM "ardid".view_documentos_anexos WHERE archivo_id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).send("Anexo no encontrado");
    }

    const rutaArchivo = result.rows[0].str_ruta_archivo;
    const documento_id = result.rows[0].id;

    // 2. Eliminar el archivo del sistema de archivos
    if (fs.existsSync(rutaArchivo)) {
      // Crear carpeta 'eliminados' si no existe
      const carpetaEliminados = path.join("/var/www/uploads", "eliminados");
      if (!fs.existsSync(carpetaEliminados)) {
        fs.mkdirSync(carpetaEliminados, { recursive: true });
      }
      // Copiar el archivo a la carpeta 'eliminados' manteniendo el mismo nombre
      const nombreArchivo = path.basename(rutaArchivo);
      const destino = path.join(carpetaEliminados, nombreArchivo);
      let destinoFinal = destino;
      if (fs.existsSync(destinoFinal)) {
        const ext = path.extname(nombreArchivo);
        const base = path.basename(nombreArchivo, ext);
        const fecha = new Date().toISOString().replace(/[:.]/g, "-");
        destinoFinal = path.join(carpetaEliminados, `${base}_${fecha}${ext}`);
      }
      try {
        fs.copyFileSync(rutaArchivo, destinoFinal);
        //console.log(`Archivo copiado a: ${destinoFinal}`);
      } catch (err) {
        console.error(
          `Error al copiar el archivo a eliminados: ${err.message}`
        );
        return res
          .status(500)
          .send(
            "No se pudo copiar el archivo a la carpeta eliminados. No se elimina el registro ni el archivo original."
          );
      }
      // Eliminar el archivo original solo si la copia fue exitosa
      try {
        fs.unlinkSync(rutaArchivo);
        //console.log(`Archivo original eliminado: ${rutaArchivo}`);
      } catch (err) {
        console.error(`Error al eliminar el archivo original: ${err.message}`);
        return res
          .status(500)
          .send("No se pudo eliminar el archivo original después de copiarlo.");
      }
    } else {
      console.warn(`Archivo no encontrado en el sistema: ${rutaArchivo}`);
    }

    // 3. Actualizar a true bol_eliminado
    await pool.query(
      'UPDATE "ardid".documento_anexos SET bol_eliminado = true WHERE id = $1',
      [id]
    );

    // 4. Eliminar el registro de la base de datos
    await pool.query('DELETE FROM "ardid".documento_anexos WHERE id = $1', [
      id,
    ]);

    res.send("Anexo eliminado");
  } catch (err) {
    console.error("Error al eliminar documento:", err.message);
    res.status(500).send("Error en el servidor al eliminar el documento");
  }
});

module.exports = router;
