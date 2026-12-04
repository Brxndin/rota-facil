import { TIPO_ENTREGA_ID } from '@rota-facil/shared';
import { Request, Response } from 'express';
import { PagamentoEntregaExpressaStrategy } from '../strategies/PagamentoEntregaExpressaStrategy.js';
import { PagamentoEntregaPadraoStrategy } from '../strategies/PagamentoEntregaPadraoStrategy.js';
import { PagamentoRetiradaNoBalcaoStrategy } from '../strategies/PagamentoRetiradaNoBalcaoStrategy.js';

export class PagamentoController {
    public strategies = [
        { id: TIPO_ENTREGA_ID.PADRAO, class: new PagamentoEntregaPadraoStrategy() },
        { id: TIPO_ENTREGA_ID.EXPRESSA, class: new PagamentoEntregaExpressaStrategy() },
        { id: TIPO_ENTREGA_ID.RETIRADA_BALCAO, class: new PagamentoRetiradaNoBalcaoStrategy() },
    ];

    validar(req: Request, res: Response) {
        try {
            const { tipoEntrega, peso } = req.body;

            const tipoEntregaTratado = Number(tipoEntrega);
            const pesoTratado = Number(peso);

            if (!tipoEntrega || Number.isNaN(tipoEntregaTratado)) {
                throw new Error('O Tipo de Entrega precisa ser um número.');
            }

            if (!peso || Number.isNaN(pesoTratado)) {
                throw new Error('O Peso precisa ser um número.');
            }

            const strategy = this.strategies.find((strategy) => tipoEntregaTratado === strategy.id) ?? null;

            if (strategy) {
                const valor = strategy.class.calcular(pesoTratado);

                res.status(200).json({
                    message: 'Valor calculado com sucesso.',
                    data: {
                        valor: valor,
                    },
                });
            } else {
                throw new Error('Erro ao buscar a estratégia de pagamento.');
            }
        } catch (error) {
            res.status(500).json({
                message: (error as Error).message || 'Erro desconhecido.',
                error: error,
            });
        }
    }
}
