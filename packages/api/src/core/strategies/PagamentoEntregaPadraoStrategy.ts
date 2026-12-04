import { Pagamento } from '../interfaces/Pagamento.js';

export class PagamentoEntregaPadraoStrategy implements Pagamento {
    calcular(peso: number): number {
        // o multiplicador é menor do que na entrega expressa
        return peso * 1.4;
    }
}
