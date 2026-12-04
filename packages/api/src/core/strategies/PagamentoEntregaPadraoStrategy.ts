import { Pagamento } from '../interfaces/Pagamento.js';

export class PagamentoEntregaPadraoStrategy implements Pagamento {
    calcular(peso: number): number {
        // fazer com que o multiplicador do peso no expresso seja maior do que no padrão
        return 20;
    }
}
