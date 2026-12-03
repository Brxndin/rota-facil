import { Encomenda } from '../Encomenda';
import { EncomendaState } from '../interfaces/EncomendaState';
import { EmRotaState } from './EmRotaState';
import { EntregueState } from './EntregueState';

export class PendenteState implements EncomendaState {
    enviar(encomenda: Encomenda) {
        console.log('Encomenda a caminho do destinatário.');

        encomenda.changeState(new EmRotaState());
    }

    concluirEntrega(encomenda: Encomenda) {
        console.log('Encomenda entregue ao destinatário.');

        encomenda.changeState(new EntregueState());
    }
}
