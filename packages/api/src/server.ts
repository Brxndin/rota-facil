import cors from 'cors';
import express, { Application } from 'express';
import helmet from 'helmet';

export class Server {
    private app: Application;

    constructor() {
        this.app = express();
        this.app.use(helmet());
        this.app.use(cors());

        this.app.use(express.json());
    }

    public setupRoutes() {
        // to do
        // construção das rotas e controllers
    }

    public async start(): Promise<void> {
        this.setupRoutes();

        const PORT = 8080;

        const server = this.app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

        return new Promise((resolve) => server.on('error', resolve));
    }
}

const server = new Server();

server.start().catch((error) => {
    console.error('Erro ao iniciar o servidor:', error);

    process.exit(1);
});
