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

// GET: Obtener todas las bicicletas
router.get('/', function (req, res) {
    res.json(Bicicleta.obtenerTodas());
});

// GET: Obtener una bicicleta por ID
router.get('/:id', function (req, res) {
    const bicicleta = Bicicleta.buscarPorId(
        Number(req.params.id)
    );

    if (!bicicleta) {
        return res.status(404).json({
            mensaje: 'Bicicleta no encontrada'
        });
    }

    res.json(bicicleta);
});

// POST: Crear una bicicleta
router.post('/', function (req, res) {
    const { color, modelo, ubicacion } = req.body || {};

    if (!datosValidos({ color, modelo, ubicacion })) {
        return res.status(400).json({
            mensaje: 'Los datos de la bicicleta no son válidos'
        });
    }

    const bicicleta = Bicicleta.agregar(
        color,
        modelo,
        ubicacion
    );

    res.status(201).json(bicicleta);
});

// PUT: Actualizar una bicicleta
router.put('/:id', function (req, res) {
    const { color, modelo, ubicacion } = req.body || {};

    if (!datosValidos({ color, modelo, ubicacion })) {
        return res.status(400).json({
            mensaje: 'Los datos de la bicicleta no son válidos'
        });
    }

    const bicicleta = Bicicleta.actualizar(
        Number(req.params.id),
        color,
        modelo,
        ubicacion
    );

    if (!bicicleta) {
        return res.status(404).json({
            mensaje: 'Bicicleta no encontrada'
        });
    }

    res.json(bicicleta);
});

// DELETE: Eliminar una bicicleta
router.delete('/:id', function (req, res) {
    const eliminada = Bicicleta.eliminar(
        Number(req.params.id)
    );

    if (!eliminada) {
        return res.status(404).json({
            mensaje: 'Bicicleta no encontrada'
        });
    }

    res.json({
        mensaje: 'Bicicleta eliminada correctamente'
    });
});

module.exports = router;