class Bicicleta {
    constructor(id, color, modelo, ubicacion) {
        this.id = id;
        this.color = color;
        this.modelo = modelo;
        this.ubicacion = ubicacion;
    }

    static obtenerTodas() {
        return Bicicleta.allBicis;
    }

    static buscarPorId(id) {
        return Bicicleta.allBicis.find(
            bicicleta => bicicleta.id === id
        );
    }

    static agregar(color, modelo, ubicacion) {
        const bicicleta = new Bicicleta(
            Bicicleta.siguienteId++,
            color,
            modelo,
            ubicacion
        );

        Bicicleta.allBicis.push(bicicleta);

        return bicicleta;
    }

    static actualizar(id, color, modelo, ubicacion) {
        const bicicleta = Bicicleta.buscarPorId(id);

        if (!bicicleta) {
            return null;
        }

        bicicleta.color = color;
        bicicleta.modelo = modelo;
        bicicleta.ubicacion = ubicacion;

        return bicicleta;
    }

    static eliminar(id) {
        const index = Bicicleta.allBicis.findIndex(
            bicicleta => bicicleta.id === id
        );

        if (index === -1) {
            return false;
        }

        Bicicleta.allBicis.splice(index, 1);

        return true;
    }
}

Bicicleta.allBicis = [];
Bicicleta.siguienteId = 1;

Bicicleta.agregar(
    'Rojo',
    'Montaña',
    [15.5055, -88.0255]
);

Bicicleta.agregar(
    'Azul',
    'Urbana',
    [15.5090, -88.0290]
);

module.exports = Bicicleta;