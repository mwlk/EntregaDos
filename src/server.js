const express = require("express");
const configuration = require("./configs/config");
const path = require("path");
const productRoutes = require("./routes/products.routes")

const app = express();

configuration.setUpHandlebars(app);

app.use(express.static(path.join(__dirname, "public")));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
app.use("/", productRoutes)
module.exports = app;
