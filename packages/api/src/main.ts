import { Server } from './core/Server.js';

const server = new Server();

server.start().catch((error) => {
    console.error('Erro ao iniciar o servidor:', error);

    process.exit(1);
});
