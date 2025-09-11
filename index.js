const http = require("http");
const { Server } = require("socket.io");
const server = require("./src/server");
const configs = require("./src/configs/config");
const configureSocket = require("./src/sockets");

const PORT = configs.PORT;

const appServer = http.createServer(server);

const io = new Server(appServer);
configureSocket(io);

server.set("io", io);

appServer.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto: ${PORT}`);
  console.log(`📄 Vista estática: http://localhost:${PORT}/`);
  console.log(
    `⚡ Vista en tiempo real: http://localhost:${PORT}/realtimeproducts`
  );
});
