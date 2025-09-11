const express = require("express");
const configuration = require("./configs/config");
const path = require("path");
const routes = require("./routes");

const app = express();

configuration.setUpHandlebars(app);

app.use(express.static(path.join(__dirname, "..", "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", routes);

module.exports = app;