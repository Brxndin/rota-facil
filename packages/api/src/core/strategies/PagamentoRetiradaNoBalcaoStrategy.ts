import { Pagamento } from '../interfaces/Pagamento.js';

export class PagamentoRetiradaNoBalcaoStrategy implements Pagamento {
    calcular(peso: number): number {
        // aqui existe um preço pois, na teoria, a encomenda chegou de outro lugar
        // ou seja, há o custo de guardar no armazém até o cliente buscar a encomenda
        return peso * 0.5;
    }
}
