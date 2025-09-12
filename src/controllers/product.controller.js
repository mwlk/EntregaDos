const { productManager } = require("../managers");

class ProductsController {
  //! GET /api/products
  async getProductsAsync(req, res) {
    try {
      const { limit } = req.query;
      const products = await productManager.getProducts();

      if (products && products.length > 0) {
        const result = limit ? products.slice(0, parseInt(limit)) : products;

        return res.status(200).json({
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
      res.status(500).json({
        status: "error",
        message: "Error interno del servidor",
      });
    }
  }

  //! GET /api/products/:pid
  async getProductByIdAsync(req, res) {
    try {
      const { pid } = req.params;

      if (!pid || pid.trim() === "") {
        return res.status(400).json({
          status: "error",
          message: "ID de producto requerido",
        });
      }

      const product = await productManager.getProductByIdAsync(pid);
      res.status(200).json({
        status: "success",
        data: { product },
      });
    } catch (error) {
      res.status(500).json({
        status: "error",
        message: "Error interno del servidor",
      });
    }
  }

  //!POST /api/products
  async createProductAsync(req, res) {
    try {
      const productData = req.body;

      const requiredFields = [
        "title",
        "description",
        "code",
        "price",
        "stock",
        "category",
      ];
      const missingFields = requiredFields.filter((field) => {
        const value = productData[field];
        return value === undefined || value === null || value === "";
      });

      if (missingFields.length > 0) {
        return res.status(400).json({
          status: "error",
          message: "Faltan campos requeridos",
          missing_fields: missingFields,
        });
      }
      if (typeof productData.price === "string") {
        productData.price = parseFloat(productData.price);
      }
      if (typeof productData.stock === "string") {
        productData.stock = parseInt(productData.stock);
      }

      if (isNaN(productData.price) || productData.price <= 0) {
        return res.status(400).json({
          status: "error",
          message: "El precio debe ser un número mayor a 0",
        });
      }

      if (isNaN(productData.stock) || productData.stock < 0) {
        return res.status(400).json({
          status: "error",
          message: "El stock debe ser un número mayor o igual a 0",
        });
      }

      if (productData.status === undefined) {
        productData.status = true;
      }
      if (!productData.thumbnails) {
        productData.thumbnails = [];
      }

      productData.title = productData.title.toString().trim();
      productData.description = productData.description.toString().trim();
      productData.code = productData.code.toString().trim().toUpperCase();
      productData.category = productData.category.toString().trim();

      const newProduct = await productManager.addProduct(productData);

      const io = req.app.get("io");
      if (io) {
        const products = await productManager.getProducts();
        io.emit("products-updated", products);
      }

      res.status(201).json({
        status: "success",
        message: "Producto creado exitosamente",
        data: { product: newProduct },
      });
    } catch (error) {
      if (error.message.includes("Ya existe un producto")) {
        res.status(400).json({
          status: "error",
          message: error.message,
        });
      } else {
        res.status(500).json({
          status: "error",
          message: "Error interno del servidor",
        });
      }
    }
  }

  //! PUT /api/products/:pid
  async updateProductAsync(req, res) {
    try {
      const { pid } = req.params;
      const updateData = req.body;

      if (!pid || pid.trim() === "") {
        return res.status(400).json({
          status: "error",
          message: "ID de producto requerido",
        });
      }

      const requiredFields = [
        "title",
        "description",
        "code",
        "price",
        "stock",
        "category",
      ];
      const missingFields = requiredFields.filter((field) => {
        const value = updateData[field];
        return value === undefined || value === null || value === "";
      });

      if (missingFields.length > 0) {
        return res.status(400).json({
          status: "error",
          message: "Faltan campos requeridos para actualización completa",
          missing_fields: missingFields,
        });
      }

      if (updateData.id) {
        delete updateData.id;
      }

      if (typeof updateData.price === "string") {
        updateData.price = parseFloat(updateData.price);
      }
      if (typeof updateData.stock === "string") {
        updateData.stock = parseInt(updateData.stock);
      }

      if (isNaN(updateData.price) || updateData.price <= 0) {
        return res.status(400).json({
          status: "error",
          message: "El precio debe ser un número mayor a 0",
        });
      }

      if (isNaN(updateData.stock) || updateData.stock < 0) {
        return res.status(400).json({
          status: "error",
          message: "El stock debe ser un número mayor o igual a 0",
        });
      }

      updateData.title = updateData.title.toString().trim();
      updateData.description = updateData.description.toString().trim();
      updateData.code = updateData.code.toString().trim().toUpperCase();
      updateData.category = updateData.category.toString().trim();

      const updatedProduct = await productManager.updateProduct(
        pid,
        updateData
      );

      const io = req.app.get("io");
      if (io) {
        const products = await productManager.getProducts();
        io.emit("products-updated", products);
      }

      res.status(200).json({
        status: "success",
        message: "Producto actualizado exitosamente",
        data: { product: updatedProduct },
      });
    } catch (error) {
      if (error.message.includes("not found")) {
        res.status(404).json({
          status: "error",
          message: "Producto no encontrado",
        });
      } else if (error.message.includes("Ya existe un producto")) {
        res.status(400).json({
          status: "error",
          message: error.message,
        });
      } else {
        res.status(500).json({
          status: "error",
          message: "Error interno del servidor",
        });
      }
    }
  }

  //! DELETE /api/producrts
  async deleteProductAsync(req, res) {
    try {
      const { pid } = req.params;

      if (!pid || pid.trim() === "") {
        return res.status(400).json({
          status: "error",
          message: "ID de producto requerido",
        });
      }

      await productManager.deleteProduct(pid);

      const io = req.app.get("io");
      if (io) {
        const products = await productManager.getProducts();
        io.emit("products-updated", products);
      }

      res.status(200).json({
        status: "success",
        message: "Producto eliminado exitosamente",
      });
    } catch (error) {
      if (error.message.includes("not found")) {
        res.status(404).json({
          status: "error",
          message: "Producto no encontrado",
        });
      } else {
        res.status(500).json({
          status: "error",
          message: "Error interno del servidor",
        });
      }
    }
  }
}

module.exports = new ProductsController();
