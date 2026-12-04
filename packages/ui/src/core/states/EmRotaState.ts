import { Encomenda } from '../Encomenda';
import { EncomendaState } from '../interfaces/EncomendaState';
import { EntregueState } from './EntregueState';

export class EmRotaState implements EncomendaState {
    descricao(): string {
        return 'Em Rota';
    }

    enviar(encomenda: Encomenda) {
        console.log('Não é possível enviar uma encomenda que já foi enviada.');
    }

    concluirEntrega(encomenda: Encomenda) {
        console.log('Encomenda entregue ao destinatário.');

        encomenda.changeState(new EntregueState());
    }
}
