import { TipoEntrega } from '@rota-facil/shared';
import { EncomendaState } from './interfaces/EncomendaState';
import { PendenteState } from './states/PendenteState';

export class Encomenda {
    private currentState: EncomendaState;

    public codigo: string;
    public cliente: string;
    public enderecoOrigem: string;
    public enderecoDestino: string;
    public peso: number;
    public valor: number;
    public tipoEntrega: TipoEntrega;

    constructor(codigo: string, cliente: string, enderecoOrigem: string, enderecoDestino: string, peso: number, valor: number, tipoEntrega: TipoEntrega) {
        this.currentState = new PendenteState();

        this.codigo = codigo;
        this.cliente = cliente;
        this.enderecoOrigem = enderecoOrigem;
        this.enderecoDestino = enderecoDestino;
        this.peso = peso;
        this.valor = valor;
        this.tipoEntrega = tipoEntrega;
    }

    public changeState(state: EncomendaState): void {
        this.currentState = state;
    }

    public getCurrentState(): EncomendaState {
        return this.currentState;
    }

    public enviar(): void {
        this.currentState.enviar(this);
    }

    public concluirEntrega(): void {
        this.currentState.concluirEntrega(this);
    }
}
