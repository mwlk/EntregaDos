const express = require("express");
const { productManager } = require("../managers");
const router = express.Router();

router.get("/", async (_, res) => {
  try {
    const products = await productManager.getProducts();
    console.log("Productos encontrados:", products);
    res.render("index", { products });
  } catch (error) {
    console.error("Error:", error);
    res
      .status(500)
      .render("error", { message: "Error al cargar los productos" });
  }
});

router.get("/realtimeproducts", async (req, res) => {
  try {
    const products = await productManager.getProducts();
    res.render("realTimeProducts", { products }); // ✅ Corregido
  } catch (error) {
    console.error("Error:", error);
    res.status(500).render("error", { message: "Error al cargar productos" });
  }
});

module.exports = router;
