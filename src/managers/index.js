const ProductManager = require("./product.manager");
const { getFilePath } = require("../configs/config");

const productManager = new ProductManager(getFilePath("products.json"));

module.exports = {
  productManager,
};
