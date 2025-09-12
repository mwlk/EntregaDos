const { productManager } = require("../managers");

const handleProductEvents = (socket, io) => {
  socket.on("add-product", async (productData) => {
    try {
      await productManager.addProduct(productData);
      const products = await productManager.getProducts();

      io.emit("products-updated", products);

      socket.emit("product-added", { success: true });
    } catch (error) {
      console.error("Error al agregar producto:", error);
      socket.emit("product-error", { message: "Error al agregar producto" });
    }
  });

  socket.on("delete-product", async (productId) => {
    try {
      await productManager.deleteProduct(productId);

      const products = await productManager.getProducts();

      io.emit("products-updated", products);

      socket.emit("product-deleted", { success: true });
    } catch (error) {
      console.error("Error al eliminar producto:", error);
      socket.emit("product-error", { message: "Error al eliminar producto" });
    }
  });

  socket.on("get-products", async () => {
    try {
      const products = await productManager.getProducts();
      socket.emit("products-updated", products);
    } catch (error) {
      console.error("Error al obtener productos:", error);
      socket.emit("product-error", { message: "Error al obtener productos" });
    }
  });
};

module.exports = handleProductEvents;
