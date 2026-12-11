const mapa = L.map('map').setView(
    [15.5062, -88.0249],
    14
);

L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }
).addTo(mapa);

async function cargarBicicletas() {
    const contador = document.getElementById('contador');

    try {
        const respuesta = await fetch('/api/bicicletas');

        if (!respuesta.ok) {
            throw new Error('Error al consultar bicicletas');
        }

        const bicicletas = await respuesta.json();

        bicicletas.forEach(function (bicicleta) {
            const marcador = L.marker(
                bicicleta.ubicacion
            ).addTo(mapa);

            const contenido = document.createElement('div');

            const titulo = document.createElement('strong');
            titulo.textContent = `Bicicleta #${bicicleta.id}`;

            const color = document.createElement('p');
            color.textContent = `Color: ${bicicleta.color}`;

            const modelo = document.createElement('p');
            modelo.textContent = `Modelo: ${bicicleta.modelo}`;

            contenido.append(titulo, color, modelo);

            marcador.bindPopup(contenido);
        });

        contador.textContent =
            `${bicicletas.length} bicicletas registradas`;

    } catch (error) {
        contador.textContent =
            'No se pudieron cargar las bicicletas';

        console.error(error);
    }
}

cargarBicicletas();