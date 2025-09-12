const http = require("http");
const { Server } = require("socket.io");
const app = require("./src/app");
const configs = require("./src/configs/config");
const configureSocket = require("./src/sockets");

const PORT = configs.PORT;

const appServer = http.createServer(app);

const io = new Server(appServer);
configureSocket(io);

app.set("io", io);

appServer.listen(PORT, () => {
  console.info(`🚀 Servidor corriendo en puerto: ${PORT}`);
  console.info(`📄 Vista estática: http://localhost:${PORT}/`);
  console.info(
    `⚡ Vista en tiempo real: http://localhost:${PORT}/realtimeproducts`
  );
});
