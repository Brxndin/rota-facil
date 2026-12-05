import { Encomenda } from '../Encomenda';
import { EncomendaState } from '../interfaces/EncomendaState';
import { EntregueState } from './EntregueState';

export class EmRotaState implements EncomendaState {
    descricao(): string {
        return 'Em Rota';
    }

    enviar(encomenda: Encomenda) {
        console.log(`Não é possível enviar a encomenda ${encomenda.codigo} pois ela já foi enviada.`);
    }

    concluirEntrega(encomenda: Encomenda) {
        encomenda.changeState(new EntregueState());

        encomenda.notificar(`Encomenda ${encomenda.codigo} entregue ao destinatário.`);
    }
}
