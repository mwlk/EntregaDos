const express = require('express');
const productRoutes = require('./products.routes');

const router = express.Router();

router.use('/products', productRoutes);


module.exports = router;