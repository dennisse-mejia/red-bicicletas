Red de Bicicletas

Este proyecto consiste en una aplicación web desarrollada con Node.js y Express que permite visualizar y administrar bicicletas mediante un mapa interactivo.

En la primera etapa se implementó una API REST con almacenamiento de bicicletas en memoria, utilizando Leaflet y OpenStreetMap para representar sus ubicaciones.

En la segunda etapa se incorporó MongoDB como base de datos local y Mongoose para administrar la persistencia de la información.

La aplicación permite consultar, registrar, actualizar y eliminar bicicletas.

También se implementaron pruebas automatizadas utilizando Jasmine y Supertest para verificar el funcionamiento del modelo Bicicleta y de los endpoints de la API.

La base de datos principal se llama red_bicicletas y la base de datos utilizada para las pruebas se llama red_bicicletas_test.

Para instalar las dependencias se utiliza npm install.

Para iniciar el servidor se utiliza npm start o npm run devstart.

Para ejecutar las pruebas automatizadas se utiliza npm test.

La aplicación está disponible en http://localhost:3000.

El control de versiones del proyecto se realiza mediante Git y GitHub.