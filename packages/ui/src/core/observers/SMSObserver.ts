import { Observer } from '../interfaces/Observer';

export class SMSObserver implements Observer {
    private numero: string;

    constructor(numero: string) {
        this.numero = numero;
    }

    atualizar(mensagem: string): void {
        console.log(`Enviando SMS para "${this.numero}". Mensagem: ${mensagem}`);
    }
}
