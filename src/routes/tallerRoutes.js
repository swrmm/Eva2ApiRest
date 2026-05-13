const express = require('express');
const router = express.Router();
const tallerController = require('../controllers/tallerController');

router.post('/', tallerController.createTaller);
router.get('/', tallerController.getTalleres);
router.get('/:id', tallerController.getTallerById);
router.put('/:id', tallerController.updateTaller);
router.delete('/:id', tallerController.deleteTaller);

module.exports = router;
