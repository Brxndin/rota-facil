import { Encomenda } from '../Encomenda';

export interface EncomendaState {
    descricao(): string;
    enviar(encomenda: Encomenda): void;
    concluirEntrega(encomenda: Encomenda): void;
}
