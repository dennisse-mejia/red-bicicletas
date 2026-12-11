const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../app');
const Bicicleta = require('../../models/bicicleta');

const URI_TEST =
    'mongodb://127.0.0.1:27017/red_bicicletas_test';

describe('API REST de Bicicletas', function () {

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

    it('GET debe devolver todas las bicicletas', async function () {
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

        const respuesta = await request(app)
            .get('/api/bicicletas');

        expect(respuesta.status).toBe(200);
        expect(respuesta.body.length).toBe(2);
    });

    it('GET debe devolver una bicicleta por ID', async function () {
        const bicicleta = await Bicicleta.agregar(
            'Rojo',
            'Montaña',
            [15.5055, -88.0255]
        );

        const respuesta = await request(app)
            .get(`/api/bicicletas/${bicicleta.id}`);

        expect(respuesta.status).toBe(200);
        expect(respuesta.body.id).toBe(bicicleta.id);
        expect(respuesta.body.color).toBe('Rojo');
    });

    it('POST debe crear una bicicleta', async function () {
        const respuesta = await request(app)
            .post('/api/bicicletas')
            .send({
                color: 'Verde',
                modelo: 'Deportiva',
                ubicacion: [15.5030, -88.0220]
            });

        expect(respuesta.status).toBe(201);
        expect(respuesta.body.color).toBe('Verde');
        expect(respuesta.body.modelo).toBe('Deportiva');

        const guardada = await Bicicleta.buscarPorId(
            respuesta.body.id
        );

        expect(guardada).not.toBeNull();
    });

    it('PUT debe actualizar una bicicleta', async function () {
        const bicicleta = await Bicicleta.agregar(
            'Rojo',
            'Montaña',
            [15.5055, -88.0255]
        );

        const respuesta = await request(app)
            .put(`/api/bicicletas/${bicicleta.id}`)
            .send({
                color: 'Negro',
                modelo: 'Urbana',
                ubicacion: [15.5040, -88.0230]
            });

        expect(respuesta.status).toBe(200);
        expect(respuesta.body.color).toBe('Negro');
        expect(respuesta.body.modelo).toBe('Urbana');

        const actualizada = await Bicicleta.buscarPorId(
            bicicleta.id
        );

        expect(actualizada.color).toBe('Negro');
    });

    it('DELETE debe eliminar una bicicleta', async function () {
        const bicicleta = await Bicicleta.agregar(
            'Azul',
            'Urbana',
            [15.5090, -88.0290]
        );

        const respuesta = await request(app)
            .delete(`/api/bicicletas/${bicicleta.id}`);

        expect(respuesta.status).toBe(200);

        const eliminada = await Bicicleta.buscarPorId(
            bicicleta.id
        );

        expect(eliminada).toBeNull();
    });

    it('GET debe devolver 404 si no existe la bicicleta', async function () {
        const respuesta = await request(app)
            .get('/api/bicicletas/999999');

        expect(respuesta.status).toBe(404);
        expect(respuesta.body.mensaje).toBe(
            'Bicicleta no encontrada'
        );
    });

    it('POST debe devolver 400 con datos inválidos', async function () {
        const respuesta = await request(app)
            .post('/api/bicicletas')
            .send({
                color: '',
                modelo: 'Montaña',
                ubicacion: []
            });

        expect(respuesta.status).toBe(400);

        const bicicletas = await Bicicleta.obtenerTodas();

        expect(bicicletas.length).toBe(0);
    });

});