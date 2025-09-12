const express = require("express");
const { productsController } = require("../controllers");

const router = express.Router();

//! rutoas para api
router.get("/products", productsController.getProductsAsync);
router.get("/products/:pid", productsController.getProductByIdAsync);

router.post("/products", productsController.createProductAsync);

router.put("/products/:pid", productsController.updateProductAsync);

router.delete("/products/:pid", productsController.deleteProductAsync);

// Info de la API
router.get("/", (_, res) => {
  res.status(200).json({
    status: "success",
    message: "Products API - Coderhouse Project",
    endpoints: {
      "GET /api/products": "Obtener todos los productos",
      "GET /api/products/:pid": "Obtener producto específico",
      "POST /api/products": "Crear nuevo producto",
      "PUT /api/products/:pid": "Actualizar producto completo",
      "DELETE /api/products/:pid": "Eliminar producto",
    },
  });
});

module.exports = router;
