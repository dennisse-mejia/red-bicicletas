const mongoose = require('mongoose');

const URI = 'mongodb://127.0.0.1:27017/red_bicicletas';

async function conectarDB() {
    try {
        await mongoose.connect(URI);

        console.log('MongoDB conectado correctamente');
        console.log('Base de datos: red_bicicletas');

    } catch (error) {
        console.error('Error de conexión:', error.message);
        throw error;
    }
}

module.exports = conectarDB;