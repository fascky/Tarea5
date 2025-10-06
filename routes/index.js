
const express = require('express');
const router = express.Router();
const citasController = require('../controllers/citasController');
const usuariosController = require('../controllers/usuariosController');
const medicosController = require('../controllers/medicosController');

router.use('/citas', citasController);
router.use('/usuarios', usuariosController);
router.use('/medicos', medicosController);

module.exports = router;
