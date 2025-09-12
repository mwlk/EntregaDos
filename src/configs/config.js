require("dotenv").config();

const path = require("path");
const exphbs = require("express-handlebars");

const PORT = process.env.PORT || 8080;
const HBS_EXTENSION = process.env.HBS_EXTENSION || ".hbs";
const DEFAULT_LAYOUT = process.env.DEFAULT_LAYOUT || "main";
const CURRENCY_LOCALE = process.env.CURRENCY_LOCALE || "es-AR";
const CURRENCY_CODE = process.env.CURRENCY_CODE || "ARS";

function getFilePath(file) {
  return path.join(__dirname, `../data/${file}`);
}

function setUpHandlebars(app) {
  app.engine(
    "hbs",
    exphbs.engine({
      extname: HBS_EXTENSION,
      defaultLayout: DEFAULT_LAYOUT,
      partialsDir: path.join(__dirname, "..", "template", "partials"),
      helpers: {
        gt: function (a, b) {
          return a > b;
        },

        eq: function (a, b) {
          return a === b;
        },

        currency: function (amount) {
          return new Intl.NumberFormat(CURRENCY_LOCALE, {
            style: "currency",
            currency: CURRENCY_CODE,
          }).format(amount);
        },
      },
    })
  );

  app.set("view engine", "hbs");
  app.set("views", path.join(__dirname, "..", "template"));
}

module.exports = {
  PORT,
  getFilePath,
  setUpHandlebars,
};
