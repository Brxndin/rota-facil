import { Pagamento } from '../interfaces/Pagamento.js';

export class PagamentoEntregaExpressaStrategy implements Pagamento {
    calcular(peso: number): number {
        // o multiplicador é maior do que na entrega padrão
        return peso * 1.8;
    }
}
