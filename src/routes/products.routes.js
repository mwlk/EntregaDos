const express = require("express");
const productManager = require("../managers/product.manager");
const router = express.Router();

router.get("/", async (_, res) => {
  try {
    const products = await productManager.getProducts();
    console.log(products)
    res.render("home", { products });
  } catch (error) {
    res
      .status(500)
      .render("error", { message: "Error al cargar los productos" });
  }
});

router.get("/realtimeproducts", async (req, res) => {
  try {
    const products = await productManager.getProducts();
    res.render("realTimeProducts", products);
  } catch (error) {
    res.status(500).render("error", { message: "Error al cargar productos" });
  }
});

module.exports = router;
