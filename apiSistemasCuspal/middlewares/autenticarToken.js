const { v4: uuidv4 } = require('uuid');
const dotenv = require('dotenv');

// Cargar las variables de entorno del archivo .env
dotenv.config({ path: '../env' });

const AUTHORIZATION_HEADER = process.env.AUTHORIZATION_HEADER; // Asegúrate de configurar esto en tu .env

function autenticarUUID(req, res, next) {
    const authHeader = req.header('Authorization');
    if (!authHeader) {
        return res.status(401).send('Acceso denegado. Se requiere un UUID.');
    }

    const token = authHeader.replace('Bearer ', '');
    // Aquí verificas que el token sea un UUID válido
    if (token !== AUTHORIZATION_HEADER) {
        console.log("Error al verificar el UUID: UUID inválido.");
        return res.status(400).send('UUID inválido.');
    }

    next();
}

module.exports = autenticarUUID;

