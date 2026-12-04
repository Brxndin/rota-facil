// esse arquivo é para algum caso de código compartilhado entre os projetos
export const TIPO_ENTREGA_ID = {
    PADRAO: 1,
    EXPRESSA: 2,
    RETIRADA_BALCAO: 3,
} as const;

export type TipoEntregaId = (typeof TIPO_ENTREGA_ID)[keyof typeof TIPO_ENTREGA_ID];

export interface TipoEntrega {
    id: TipoEntregaId;
    texto: string;
}

export const TIPOS_ENTREGA: TipoEntrega[] = [
    { id: TIPO_ENTREGA_ID.PADRAO, texto: 'Padrão' },
    { id: TIPO_ENTREGA_ID.EXPRESSA, texto: 'Expressa' },
    { id: TIPO_ENTREGA_ID.RETIRADA_BALCAO, texto: 'Retirada no Balcão' },
];
