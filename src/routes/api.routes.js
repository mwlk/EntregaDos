const express = require("express");
const { productsController } = require("../controllers");

const router = express.Router();

//! rutoas para api

router.get("/products", productsController.getProductsAsync);

module.exports = router;
