import { TIPO_ENTREGA_ID } from '@rota-facil/shared';
import { Encomenda } from '../Encomenda';
import { EncomendaState } from '../interfaces/EncomendaState';
import { EmRotaState } from './EmRotaState';
import { EntregueState } from './EntregueState';

export class PendenteState implements EncomendaState {
    descricao(): string {
        return 'Pendente';
    }

    enviar(encomenda: Encomenda) {
        if (encomenda.tipoEntrega.id === TIPO_ENTREGA_ID.RETIRADA_BALCAO) {
            console.log('Não é possível enviar a encomenda ao destinatário. O tipo de entrega é Retirada no Balcão.');
        } else {
            console.log('Encomenda a caminho do destinatário.');
    
            encomenda.changeState(new EmRotaState());
        }
    }

    concluirEntrega(encomenda: Encomenda) {
        if (encomenda.tipoEntrega.id !== TIPO_ENTREGA_ID.RETIRADA_BALCAO) {
            console.log('Não é possível entregar a encomenda ao destinatário. O tipo de entrega não é Retirada no Balcão.');
        } else {
            console.log('Encomenda entregue ao destinatário.');

            encomenda.changeState(new EntregueState());
        }
    }
}
