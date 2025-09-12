const { productManager } = require("../managers");

class ProductsController {
  //! GET
  async getProductsAsync(req, res) {
    try {
      const { limit } = req.query;
      const products = await productManager.getProducts();

      if (products && products.length > 0) {
        const result = limit ? products.slice(0, parseInt(limit)) : products;

        return res.status(200).json({
          // ← Agregar 'return'
          status: "success",
          data: {
            products: result,
            total: products.length,
            showing: result.length,
          },
        });
      }

      res.status(404).json({
        status: "not-found",
        message: "Sin resultados para mostrar",
      });
    } catch (error) {
      console.error("Error:", error);
      res.status(500).json({
        status: "error",
        message: "Error interno del servidor",
      });
    }
  }
}

module.exports = new ProductsController();
