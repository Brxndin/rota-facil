import { Encomenda } from '../Encomenda';
import { EncomendaState } from '../interfaces/EncomendaState';

export class EntregueState implements EncomendaState {
    descricao(): string {
        return 'Entregue';
    }

    enviar(encomenda: Encomenda) {
        console.log(`Não é possível enviar a encomenda ${encomenda.codigo} pois ela já foi entregue.`);
    }

    concluirEntrega(encomenda: Encomenda) {
        console.log(`Não é possível entregar a encomenda ${encomenda.codigo} pois ela já foi entregue.`);
    }
}
