import { CustomFunction } from '../interfaces/CustomFunction';
import { Observer } from '../interfaces/Observer';

export class CustomObserver implements Observer {
    private funcao: CustomFunction;

    constructor(funcao: CustomFunction) {
        this.funcao = funcao;
    }

    atualizar(mensagem: string): void {
        this.funcao(mensagem);
    }
}
