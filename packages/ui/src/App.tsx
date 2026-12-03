import { TIPO_ENTREGA } from '@rota-facil/shared';

export function App() {
    return (
        <>
            <header>
                <h1>RotaFácil</h1>
                <p>A sua melhor escolha para entregas com velocidade e segurança!</p>
            </header>

            <div class="form-container">
                <h2>Cadastro de Entrega</h2>

                <form method="POST">
                    <div class="form-group">
                        <label for="codigo">Código da Entrega</label>
                        <input id="codigo" name="codigo" type="text" required placeholder="Ex: RF-20231201" />
                    </div>

                    <div class="form-group">
                        <label for="cliente">Nome do Cliente</label>
                        <input id="cliente" name="cliente" type="text" required placeholder="Insira o nome completo" />
                    </div>

                    <div class="form-group">
                        <label for="endereco_origem">Endereço de Origem</label>
                        <input id="endereco_origem" name="endereco_origem" type="text" required placeholder="Rua, Número, Cidade" />
                    </div>

                    <div class="form-group">
                        <label for="endereco_destino">Endereço de Destino</label>
                        <input id="endereco_destino" name="endereco_destino" type="text" required placeholder="Rua, Número, Cidade" />
                    </div>

                    <div class="form-group">
                        <label for="peso">Peso da Carga (Kg)</label>
                        <input id="peso" name="peso" type="number" min="0" step="0.1" required placeholder="0.0" />
                    </div>

                    <div class="form-group">
                        <label for="valor">Valor Estimado (R$)</label>
                        <input id="valor" name="valor" type="number" min="0" step="0.01" required placeholder="0.00" />
                    </div>

                    <div class="form-group">
                        <label for="tipo_entrega">Tipo de Entrega</label>
                        <select id="tipo_entrega" name="tipo_entrega" required>
                            <option value="" disabled selected>
                                Selecione o tipo de entrega
                            </option>
                            {TIPO_ENTREGA.map((tipo) => {
                                return <option value={tipo.id}>{tipo.texto}</option>;
                            })}
                        </select>
                    </div>

                    <button type="submit">Registrar Entrega</button>
                </form>
            </div>
        </>
    );
}
