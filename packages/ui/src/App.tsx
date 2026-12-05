import { TipoEntrega, TIPOS_ENTREGA } from '@rota-facil/shared';
import { useState } from 'preact/hooks';
import { Encomenda } from './core/Encomenda';
import { EmailObserver } from './core/observers/EmailObserver';
import { CustomObserver } from './core/observers/CustomObserver';
import { SMSObserver } from './core/observers/SMSObserver';

export function App() {
    const [encomendas, setEncomendas] = useState<Encomenda[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [feedback, setFeedback] = useState<string | null>(null);

    async function criarEntrega(event: Event) {
        event.preventDefault();

        setError(null);

        const form = event.currentTarget as HTMLFormElement;
        const formData = new FormData(form);

        const codigo = String(formData.get('codigo') ?? '').trim();
        const cliente = String(formData.get('cliente') ?? '').trim();
        const enderecoOrigem = String(formData.get('endereco_origem') ?? '').trim();
        const enderecoDestino = String(formData.get('endereco_destino') ?? '').trim();
        const email = String(formData.get('email') ?? '').trim();
        const numeroTelefone = String(formData.get('numero_telefone') ?? '').trim();

        const peso = Number(formData.get('peso'));
        const tipoEntregaId = Number(formData.get('tipo_entrega'));

        const tipoEntrega = TIPOS_ENTREGA.find((tipo) => tipo.id === tipoEntregaId) ?? null;

        if (!codigo || !cliente || !enderecoOrigem || !enderecoDestino || !peso || !tipoEntrega) {
            setError('É preciso informar todos os dados obrigatórios!');
            return;
        }

        const res = await fetch('http://localhost:8080/api/calcular', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ peso, tipoEntrega: tipoEntrega.id }),
        });

        const data = await res.json();

        if (!res.ok) {
            setError(`Erro na requisição para calcular o valor: ${data.message}`);
            return;
        }

        const valor = data?.data?.valor;

        if (!valor) {
            setError('Erro ao calcular o valor.');
            return;
        }

        const encomenda = new Encomenda(codigo, cliente, enderecoOrigem, enderecoDestino, peso, valor, tipoEntrega);

        encomenda.subscribe(
            new CustomObserver((mensagem: string) => {
                setFeedback(mensagem);
            })
        );

        if (email) {
            encomenda.subscribe(new EmailObserver(email));
        }

        if (numeroTelefone) {
            encomenda.subscribe(new SMSObserver(numeroTelefone));
        }

        setEncomendas((prev) => [...prev, encomenda]);

        form.reset();
    }

    function executarAcao(encomenda: Encomenda, acao: 'enviar' | 'entregar') {
        setFeedback(null);

        const estadoAnterior = encomenda.getCurrentState().descricao();

        if (acao === 'enviar') {
            encomenda.enviar();
        } else {
            encomenda.concluirEntrega();
        }

        const estadoAtual = encomenda.getCurrentState().descricao();

        if (estadoAnterior === estadoAtual) {
            setFeedback(`Ação "${acao === 'enviar' ? 'Enviar' : 'Entregar'}" bloqueada no estado "${estadoAtual}" para a encomenda ${encomenda.codigo}. Veja o console para detalhes.`);
        }
    }

    return (
        <div class="page-wrapper">
            <header>
                <h1>RotaFácil</h1>
                <p>A sua melhor escolha para entregas com velocidade e segurança!</p>
            </header>

            <main class="split-layout">
                <section class="panel form-panel">
                    <div class="form-container">
                        <h2>Cadastro de Entrega</h2>

                        {error && <p class="error-banner">{error}</p>}

                        <form onSubmit={criarEntrega}>
                            <div className="form-row">
                                <div class="form-group">
                                    <label for="codigo">
                                        Código da Entrega <span class="required-asterisk">*</span>
                                    </label>
                                    <input id="codigo" name="codigo" type="text" placeholder="Ex: RF-20231201" />
                                </div>

                                <div class="form-group">
                                    <label for="peso">
                                        Peso da Carga (Kg) <span class="required-asterisk">*</span>
                                    </label>
                                    <input id="peso" name="peso" type="number" min="0" step="0.1" placeholder="0.0" />
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="cliente">
                                    Nome do Cliente <span class="required-asterisk">*</span>
                                </label>
                                <input id="cliente" name="cliente" type="text" placeholder="Insira o nome completo" />
                            </div>

                            <div className="form-row">
                                <div class="form-group">
                                    <label for="email">E-mail do Cliente</label>
                                    <input id="email" name="email" type="email" placeholder="Insira o e-mail do cliente" />
                                </div>

                                <div class="form-group">
                                    <label for="numero_telefone">Número de Telefone do Cliente</label>
                                    <input id="numero_telefone" name="numero_telefone" type="text" placeholder="Ex: +5554999999999" />
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="endereco_origem">
                                    Endereço de Origem <span class="required-asterisk">*</span>
                                </label>
                                <input id="endereco_origem" name="endereco_origem" type="text" placeholder="Rua, Número, Cidade" />
                            </div>

                            <div class="form-group">
                                <label for="endereco_destino">
                                    Endereço de Destino <span class="required-asterisk">*</span>
                                </label>
                                <input id="endereco_destino" name="endereco_destino" type="text" placeholder="Rua, Número, Cidade" />
                            </div>

                            <div class="form-group">
                                <label for="tipo_entrega">
                                    Tipo de Entrega <span class="required-asterisk">*</span>
                                </label>
                                <select id="tipo_entrega" name="tipo_entrega" defaultValue="">
                                    <option value="" disabled selected>
                                        Selecione o tipo de entrega
                                    </option>
                                    {TIPOS_ENTREGA.map((tipo: TipoEntrega) => (
                                        <option key={tipo.id} value={tipo.id}>
                                            {tipo.texto}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <p class="required-hint">
                                Campos com <span class="required-asterisk">*</span> são obrigatórios para o cadastro.
                            </p>

                            <button type="submit">Registrar Entrega</button>
                        </form>
                    </div>
                </section>

                <section class="panel table-panel">
                    <div class="table-container">
                        <h2>Encomendas Registradas</h2>

                        {feedback && <p class="feedback-banner">{feedback}</p>}

                        {encomendas.length === 0 ? (
                            <p class="empty-state">Nenhuma encomenda cadastrada ainda.</p>
                        ) : (
                            <div class="table-responsive">
                                <table>
                                    <thead>
                                        <tr>
                                            {/* Não coloquei todas as informações pois ia ficar muito grande */}
                                            <th>Código</th>
                                            <th>Status</th>
                                            <th>Cliente</th>
                                            <th>Tipo</th>
                                            <th>Peso</th>
                                            <th>Valor</th>
                                            <th>Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {encomendas.map((encomenda) => (
                                            <tr key={encomenda.codigo}>
                                                <td>{encomenda.codigo}</td>
                                                <td>
                                                    <span class="status-badge">{encomenda.getCurrentState().descricao()}</span>
                                                </td>
                                                <td>{encomenda.cliente}</td>
                                                <td>{encomenda.tipoEntrega.texto}</td>
                                                <td>
                                                    {new Intl.NumberFormat('pt-BR', {
                                                        minimumFractionDigits: 1,
                                                        maximumFractionDigits: 2,
                                                    }).format(encomenda.peso)}{' '}
                                                    kg
                                                </td>
                                                <td>
                                                    {new Intl.NumberFormat('pt-BR', {
                                                        style: 'currency',
                                                        currency: 'BRL',
                                                    }).format(encomenda.valor)}
                                                </td>
                                                <td>
                                                    <div class="action-buttons">
                                                        <button type="button" class="btn-action btn-enviar" onClick={() => executarAcao(encomenda, 'enviar')}>
                                                            Enviar
                                                        </button>
                                                        <button type="button" class="btn-action btn-entregar" onClick={() => executarAcao(encomenda, 'entregar')}>
                                                            Entregar
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}
