const express = require('express');
const router = express.Router();
const Bicicleta = require('../models/bicicleta');

function datosValidos({ color, modelo, ubicacion }) {
    return (
        typeof color === 'string' &&
        color.trim() !== '' &&
        typeof modelo === 'string' &&
        modelo.trim() !== '' &&
        Array.isArray(ubicacion) &&
        ubicacion.length === 2 &&
        ubicacion.every(Number.isFinite) &&
        Math.abs(ubicacion[0]) <= 90 &&
        Math.abs(ubicacion[1]) <= 180
    );
}

function manejarErrores(error, res) {
    if (error.name === 'ValidationError' ||
        error.name === 'CastError') {
        return res.status(400).json({
            mensaje: 'Datos no válidos'
        });
    }

    console.error(error);

    return res.status(500).json({
        mensaje: 'Error interno del servidor'
    });
}

// GET: Obtener todas las bicicletas
router.get('/', async function (req, res) {
    try {
        const bicicletas = await Bicicleta.obtenerTodas();

        res.status(200).json(bicicletas);

    } catch (error) {
        manejarErrores(error, res);
    }
});

// GET: Obtener una bicicleta por ID
router.get('/:id', async function (req, res) {
    try {
        const id = Number(req.params.id);

        const bicicleta = await Bicicleta.buscarPorId(id);

        if (!bicicleta) {
            return res.status(404).json({
                mensaje: 'Bicicleta no encontrada'
            });
        }

        res.status(200).json(bicicleta);

    } catch (error) {
        manejarErrores(error, res);
    }
});

// POST: Agregar una bicicleta
router.post('/', async function (req, res) {
    try {
        const { color, modelo, ubicacion } = req.body || {};

        if (!datosValidos({ color, modelo, ubicacion })) {
            return res.status(400).json({
                mensaje: 'Los datos de la bicicleta no son válidos'
            });
        }

        const bicicleta = await Bicicleta.agregar(
            color,
            modelo,
            ubicacion
        );

        res.status(201).json(bicicleta);

    } catch (error) {
        manejarErrores(error, res);
    }
});

// PUT: Actualizar una bicicleta
router.put('/:id', async function (req, res) {
    try {
        const id = Number(req.params.id);

        const { color, modelo, ubicacion } = req.body || {};

        if (!datosValidos({ color, modelo, ubicacion })) {
            return res.status(400).json({
                mensaje: 'Los datos de la bicicleta no son válidos'
            });
        }

        const bicicleta = await Bicicleta.actualizar(
            id,
            color,
            modelo,
            ubicacion
        );

        if (!bicicleta) {
            return res.status(404).json({
                mensaje: 'Bicicleta no encontrada'
            });
        }

        res.status(200).json(bicicleta);

    } catch (error) {
        manejarErrores(error, res);
    }
});

// DELETE: Eliminar una bicicleta
router.delete('/:id', async function (req, res) {
    try {
        const id = Number(req.params.id);

        const eliminada = await Bicicleta.eliminar(id);

        if (!eliminada) {
            return res.status(404).json({
                mensaje: 'Bicicleta no encontrada'
            });
        }

        res.status(200).json({
            mensaje: 'Bicicleta eliminada correctamente'
        });

    } catch (error) {
        manejarErrores(error, res);
    }
});

module.exports = router;