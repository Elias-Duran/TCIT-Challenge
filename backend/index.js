const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de middlewares
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Verificar funcionamiento de la API
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'API TCIT funcionando correctamente'
    });
});

// GET - Obtener todas las publicaciones
app.get('/posts', async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT id, nombre, descripcion FROM posts ORDER BY id ASC'
        );

        res.status(200).json(resultado.rows);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            mensaje: 'Error al obtener las publicaciones'
        });
    }
});

// POST - Crear una publicación
app.post('/posts', async (req, res) => {
    try {
        const { nombre, descripcion } = req.body || {};

        // Validar campos obligatorios
        if (
            typeof nombre !== 'string' ||
            typeof descripcion !== 'string' ||
            !nombre.trim() ||
            !descripcion.trim()
        ) {
            return res.status(400).json({
                mensaje: 'Nombre y descripción son obligatorios'
            });
        }

        // Validar longitud del nombre
        if (Array.from(nombre.trim()).length > 255) {
            return res.status(400).json({
                mensaje: 'El nombre no puede superar los 255 caracteres'
            });
        }

        // Insertar publicación en PostgreSQL
        const resultado = await pool.query(
            `INSERT INTO posts (nombre, descripcion)
             VALUES ($1, $2)
             RETURNING id, nombre, descripcion`,
            [nombre.trim(), descripcion.trim()]
        );

        res.status(201).json(resultado.rows[0]);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            mensaje: 'Error al crear la publicación'
        });
    }
});

// DELETE - Eliminar una publicación
app.delete('/posts/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        // Validar identificador
        if (
            !/^[1-9]\d*$/.test(req.params.id) ||
            !Number.isSafeInteger(id) ||
            id > 2147483647
        ) {
            return res.status(400).json({
                mensaje: 'ID inválido'
            });
        }

        // Eliminar publicación de PostgreSQL
        const resultado = await pool.query(
            `DELETE FROM posts
             WHERE id = $1
             RETURNING id, nombre, descripcion`,
            [id]
        );

        // Validar existencia
        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Publicación no encontrada'
            });
        }

        res.status(200).json(resultado.rows[0]);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            mensaje: 'Error al eliminar la publicación'
        });
    }
});

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada'
    });
});

// Manejo de errores
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            mensaje: 'El formato JSON es inválido'
        });
    }

    console.error(error.message);

    res.status(error.status || 500).json({
        mensaje: 'Error al procesar la solicitud'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});