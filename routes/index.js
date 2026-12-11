const express = require('express');
const router = express.Router();

router.get('/', function (req, res) {
    res.render('index', {
        title: 'Red de Bicicletas'
    });
});

module.exports = router;