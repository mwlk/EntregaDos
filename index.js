const http = require("http");
const server = require("./src/server");
const configs = require("./src/configs/config");

const PORT = configs.PORT;

const appServer = http.createServer(server);

appServer.listen(PORT, () => {
  console.log(`Listen server in port:${PORT}`);
});
