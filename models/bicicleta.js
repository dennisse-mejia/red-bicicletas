const mongoose = require('mongoose');

const bicicletaSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    color: {
        type: String,
        required: true,
        trim: true
    },
    modelo: {
        type: String,
        required: true,
        trim: true
    },
    ubicacion: {
        type: [Number],
        required: true,
        validate: {
            validator: function (valor) {
                return (
                    Array.isArray(valor) &&
                    valor.length === 2 &&
                    valor.every(Number.isFinite) &&
                    Math.abs(valor[0]) <= 90 &&
                    Math.abs(valor[1]) <= 180
                );
            },
            message: 'Las coordenadas no son válidas'
        }
    }
}, {
    collection: 'bicicletas',
    versionKey: false,
    id: false
});

const contadorSchema = new mongoose.Schema({
    _id: String,
    secuencia: {
        type: Number,
        default: 0
    }
}, {
    collection: 'contadores',
    versionKey: false
});

const Contador = mongoose.model('Contador', contadorSchema);

// Obtener todas las bicicletas
bicicletaSchema.statics.obtenerTodas = function () {
    return this.find().sort({ id: 1 });
};

// Buscar una bicicleta por ID
bicicletaSchema.statics.buscarPorId = function (id) {
    return this.findOne({ id: id });
};

// Agregar una bicicleta
bicicletaSchema.statics.agregar = async function (
    color,
    modelo,
    ubicacion
) {
    const contador = await Contador.findOneAndUpdate(
        { _id: 'bicicletas' },
        { $inc: { secuencia: 1 } },
        {
            upsert: true,
            new: true,
            setDefaultsOnInsert: false
        }
    );

    return this.create({
        id: contador.secuencia,
        color: color,
        modelo: modelo,
        ubicacion: ubicacion
    });
};

// Actualizar una bicicleta
bicicletaSchema.statics.actualizar = function (
    id,
    color,
    modelo,
    ubicacion
) {
    return this.findOneAndUpdate(
        { id: id },
        {
            color: color,
            modelo: modelo,
            ubicacion: ubicacion
        },
        {
            new: true,
            runValidators: true
        }
    );
};

// Eliminar una bicicleta
bicicletaSchema.statics.eliminar = async function (id) {
    const resultado = await this.deleteOne({ id: id });

    return resultado.deletedCount > 0;
};

module.exports = mongoose.model(
    'Bicicleta',
    bicicletaSchema
);