import { TipoEntrega } from '@rota-facil/shared';
import { EncomendaState } from './interfaces/EncomendaState';
import { PendenteState } from './states/PendenteState';
import { Observer } from './interfaces/Observer';

export class Encomenda {
    private currentState: EncomendaState;
    private observers: Observer[] = [];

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

    public subscribe(observer: Observer): void {
        this.observers.push(observer)
    }

    public unsubscribe(observer: Observer): void {
        this.observers = this.observers.filter(o => o !== observer)
    }

    public notificar(mensagem: string): void {
        this.observers.forEach((observer) => {
            observer.atualizar(mensagem);
        });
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
