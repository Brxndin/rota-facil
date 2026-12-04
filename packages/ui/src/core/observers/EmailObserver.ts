import { Observer } from '../interfaces/Observer';

export class EmailObserver implements Observer {
    private email: string;

    constructor(email: string) {
        this.email = email;
    }

    atualizar(mensagem: string): void {
        console.log(`Enviando e-mail para "${this.email}". Mensagem: ${mensagem}`);
    }
}
