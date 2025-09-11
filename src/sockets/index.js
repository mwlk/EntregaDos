const handleProductEvents = require("./product.socket");

const configureSocket = (io) => {
  
  // Middleware global (se ejecuta antes de la conexión)
  io.use((socket, next) => {
    console.log(`Middleware: Socket ${socket.id} intentando conectar...`);
    next();
  });

  // Evento de conexión
  io.on("connection", (socket) => {
    console.info(`✅ Usuario conectado: ${socket.id}`);
    
    // AQUÍ es donde debes llamar a handleProductEvents
    // porque aquí ya tienes acceso al socket
    handleProductEvents(socket, io);
    
    // Eventos específicos de este socket
    socket.on("disconnect", (reason) => {
      console.info(`❌ Usuario desconectado: ${socket.id}, Razón: ${reason}`);
    });
    
    socket.on("error", (err) => {
      console.error(`🚨 Error en el socket ${socket.id}:`, err);
    });
  });

  return io;
};

module.exports = configureSocket;