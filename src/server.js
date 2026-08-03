const { createServer } = require('./app');

const port = Number(process.env.PORT || 3000);
const server = createServer();

server.listen(port, '0.0.0.0', () => {
  console.log(`PaaS test service listening on port ${port}`);
});

function shutdown(signal) {
  console.log(`Received ${signal}; shutting down`);
  server.close((error) => {
    process.exit(error ? 1 : 0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
