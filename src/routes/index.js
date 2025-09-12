const express = require("express");
const productRoutes = require("./products.routes");
const apiRoutes = require("./api.routes");

const router = express.Router();

router.use("/", productRoutes);
router.use("/api", apiRoutes);

module.exports = router;
