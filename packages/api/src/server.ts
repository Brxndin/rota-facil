import cors from 'cors';
import express, { Application } from 'express';
import helmet from 'helmet';
import { PagamentoController } from './core/controllers/PagamentoController.js';

export class Server {
    private app: Application;

    constructor() {
        this.app = express();
        this.app.use(helmet());
        this.app.use(cors({ origin: 'http://localhost:5173' }));

        this.app.use(express.json());
    }

    public setupRoutes() {
        const pagamentoController = new PagamentoController();

        // sem esse formato para chamar a controller, o "this" da erro
        this.app.post('/api/calcular', (req, res) => pagamentoController.validar(req, res));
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
