import { Encomenda } from '../Encomenda';

export interface EncomendaState {
    enviar(encomenda: Encomenda): void;
    concluirEntrega(encomenda: Encomenda): void;
}
