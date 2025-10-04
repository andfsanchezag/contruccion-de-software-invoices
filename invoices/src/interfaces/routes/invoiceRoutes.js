const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoiceController');

router.post('/', invoiceController.create);
router.put('/:id', invoiceController.update);
router.get('/', invoiceController.getAll);
router.get('/order/:orderId', invoiceController.getByOrderId);
router.get('/owner/:ownerId', invoiceController.getByOwnerId);
router.get('/pet/:petId', invoiceController.getByPetId);

module.exports = router;
