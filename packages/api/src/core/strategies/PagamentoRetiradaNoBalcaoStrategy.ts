import { Pagamento } from '../interfaces/Pagamento.js';

export class PagamentoRetiradaNoBalcaoStrategy implements Pagamento {
    calcular(peso: number): number {
        // verificar se nesse caso fica de graça ou se tem uma taxa tipo de armazenamento
        // isso porque, por mais que não tenha entrega, é uma espécie de armazém/central de logística, então a encomenda pode vir de outro lugar
        return 30;
    }
}
