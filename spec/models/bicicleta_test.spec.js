const mongoose = require('mongoose');
const Bicicleta = require('../../models/bicicleta');

const URI_TEST =
    'mongodb://127.0.0.1:27017/red_bicicletas_test';

describe('Modelo Bicicleta con persistencia', function () {

    beforeAll(async function () {
        await mongoose.connect(URI_TEST);
        await Bicicleta.init();
    }, 15000);

    beforeEach(async function () {
        await Bicicleta.deleteMany({});
    });

    afterAll(async function () {
        await mongoose.disconnect();
    });

    it('Debe guardar una bicicleta en MongoDB', async function () {
        const bicicleta = await Bicicleta.agregar(
            'Rojo',
            'Montaña',
            [15.5055, -88.0255]
        );

        const guardada = await Bicicleta.findOne({
            id: bicicleta.id
        });

        expect(guardada).not.toBeNull();
        expect(guardada.color).toBe('Rojo');
        expect(guardada.modelo).toBe('Montaña');
        expect(guardada.ubicacion).toEqual([
            15.5055,
            -88.0255
        ]);
    });

    it('Debe obtener todas las bicicletas', async function () {
        await Bicicleta.agregar(
            'Rojo',
            'Montaña',
            [15.5055, -88.0255]
        );

        await Bicicleta.agregar(
            'Azul',
            'Urbana',
            [15.5090, -88.0290]
        );

        const bicicletas = await Bicicleta.obtenerTodas();

        expect(bicicletas.length).toBe(2);
    });

    it('Debe encontrar una bicicleta por ID', async function () {
        const bicicleta = await Bicicleta.agregar(
            'Azul',
            'Urbana',
            [15.5090, -88.0290]
        );

        const encontrada = await Bicicleta.buscarPorId(
            bicicleta.id
        );

        expect(encontrada).not.toBeNull();
        expect(encontrada.id).toBe(bicicleta.id);
        expect(encontrada.color).toBe('Azul');
    });

    it('Debe actualizar una bicicleta', async function () {
        const bicicleta = await Bicicleta.agregar(
            'Rojo',
            'Montaña',
            [15.5055, -88.0255]
        );

        await Bicicleta.actualizar(
            bicicleta.id,
            'Negro',
            'Deportiva',
            [15.5040, -88.0230]
        );

        const actualizada = await Bicicleta.buscarPorId(
            bicicleta.id
        );

        expect(actualizada.color).toBe('Negro');
        expect(actualizada.modelo).toBe('Deportiva');
        expect(actualizada.ubicacion).toEqual([
            15.5040,
            -88.0230
        ]);
    });

    it('Debe eliminar una bicicleta', async function () {
        const bicicleta = await Bicicleta.agregar(
            'Verde',
            'Deportiva',
            [15.5030, -88.0220]
        );

        const eliminada = await Bicicleta.eliminar(
            bicicleta.id
        );

        const encontrada = await Bicicleta.buscarPorId(
            bicicleta.id
        );

        expect(eliminada).toBeTrue();
        expect(encontrada).toBeNull();
    });

    it('Debe conservar los datos después de reconectar MongoDB', async function () {
        const bicicleta = await Bicicleta.agregar(
            'Blanco',
            'Urbana',
            [15.5062, -88.0249]
        );

        await mongoose.disconnect();
        await mongoose.connect(URI_TEST);

        const encontrada = await Bicicleta.buscarPorId(
            bicicleta.id
        );

        expect(encontrada).not.toBeNull();
        expect(encontrada.color).toBe('Blanco');

    }, 15000);

});