import { EncomendaState } from './interfaces/EncomendaState';
import { PendenteState } from './states/PendenteState';

export class Encomenda {
    private currentState: EncomendaState;

    public codigo: string;
    public cliente: string;
    public endereco_origem: string;
    public endereco_destino: string;
    public peso: number;
    public valor: number;

    constructor(codigo: string, cliente: string, endereco_origem: string, endereco_destino: string, peso: number, valor: number) {
        this.currentState = new PendenteState();

        this.codigo = codigo;
        this.cliente = cliente;
        this.endereco_origem = endereco_origem;
        this.endereco_destino = endereco_destino;
        this.peso = peso;
        this.valor = valor;
    }

    public changeState(state: EncomendaState): void {
        this.currentState = state;
    }

    public enviar(): void {
        this.currentState.enviar(this);
    }

    public concluirEntrega(): void {
        this.currentState.concluirEntrega(this);
    }
}
