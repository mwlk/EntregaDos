const { productManager } = require("../managers");

const handleProductEvents = (socket, io) => {
  // Agregar producto
  socket.on("add-product", async (productData) => {
    try {
      console.log("Agregando producto:", productData);
      await productManager.addProduct(productData);
      const products = await productManager.getProducts();

      // Emitir a todos los clientes conectados
      io.emit("products-updated", products);

      // Confirmar al cliente que envió
      socket.emit("product-added", { success: true });
    } catch (error) {
      console.error("Error al agregar producto:", error);
      socket.emit("product-error", { message: "Error al agregar producto" });
    }
  });

  // Eliminar producto
  socket.on("delete-product", async (productId) => {
    try {
      console.log("Eliminando producto:", productId);
      const products = await productManager.deleteProduct(productId);

      // Emitir a todos los clientes conectados
      io.emit("products-updated", products);

      // Confirmar al cliente que envió
      socket.emit("product-deleted", { success: true });
    } catch (error) {
      console.error("Error al eliminar producto:", error);
      socket.emit("product-error", { message: "Error al eliminar producto" });
    }
  });

  // Obtener productos (para sincronización inicial)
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
