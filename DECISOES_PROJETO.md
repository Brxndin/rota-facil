# Decisões de Projeto — RotaFácil

## 1. Funcionalidades Implementadas
- [x] Cadastro de encomendas
- [x] Listagem / consulta de encomendas
- [x] Atualização de status
- [x] Regras / ações implementadas (descreva brevemente) => Foram implementadas as ações de cadastro de encomendas/entregas, cálculo de valor (pelo servidor), listagem dos cadastros, ações de troca de status e notificações.

## 2. Como Executar e Testar

### Passos para rodar a API e a UI:

Primeiro, é preciso instalar as dependências do projeto para depois rodar. Como usei monorepo, é possível instalar tudo com um comando só e depois rodar os dois apps juntos (server e client) com um comando também.

- Para instalar as dependências, estando na pasta raiz, rode o comando `npm i` no terminal.
- Após isso, para rodar os projetos, execute o comando `npm run dev` no terminal.

O client estará rodando em `http://localhost:5173` e o server estará rodando em `http://localhost:8080`.

### Roteiro rápido de teste (2 a 3 passos para validar o fluxo):

Ao abrir a interface em `http://localhost:5173`, será possível visualizar duas metades da tela: uma com um formulário de encomendas/entregas e outra com a listagem do que já foi cadastrado.

- Passo 1: Cadastre uma entrega/encomenda no formulário. Ali é possível testar cenários de sucesso e de erros (como, por exemplo, informações em branco) e também será onde ocorre a conexão com a camada do servidor para calcular o valor da entrega/frete com o padrão Strategy, pois é depois de enviar as informações do formulário que isso acontece.
- Passo 2: Após cadastrar, o resultado irá aparecer na listagem. Ali, tem dois botões de ações: Enviar e Entregar. Ao clicar em qualquer um, é possível testar a dinâmica de mudança de status com o padrão State.
- Passo 3: Após clicar nas ações para mudança dos status, é possível conferir na própria listagem e também no console do navegador as notificações enviadas usando o padrão Observer. Eu simulei o envio de e-mail e de SMS (que aparecem no console do navegador e só aparecem caso seja informado e-mail e/ou número de telefone), mas a mensagem que é enviada lá é a mesma que aparece no espaço de feedback/mensagem da listagem, que eu chamei de `CustomObserver` por aceitar funções customizadas, que foi o caso do feedback já que ele usa o `useState` do Preact.

## 3. Padrões de Projeto Escolhidos (3 padrões)

### Padrão 1: Strategy (Comportamental)
- **Onde foi aplicado:** Foi aplicado na camada Server/API (servidor). Os arquivos que contêm a regra são: `PagamentoController.ts` na pasta `/packages/api/src/core`, no arquivo `Pagamento.ts` na pasta `/packages/api/src/interfaces` e nos arquivos `PagamentoEntregaExpressaStrategy.ts`, `PagamentoEntregaPadraoStrategy.ts` e `PagamentoRetiradaNoBalcaoStrategy.ts` na pasta `/packages/api/src/strategies`.
- **Problema / variação que resolve:** Resolveu o problema que eu teria com uma estrutura grande e complexa de ifs que poderia se tornar ainda maior com o passar do tempo, além de correr o risco de afetar algum cálculo caso eu editasse errado.
- **Por que essa escolha (e não um `if/else` ou código direto)?:** Mantendo assim separado, as regras ficam atômicas e o único ponto de encontro é a controller, ou seja, editar uma delas (ou criar novas) não altera a regra original de outro tipo de pagamento. Além disso, ao invés de `if/else`, usei uma estrutura de array na controller para ser uma lista de strategies, escolhendo a correta com base no tipo de entrega informado pelo usuário, que faz a mesma coisa que um `if/else` mas de forma mais otimizada, facilitando a manutenção ou criação de novas regras sem precisar alterar a função principal.

### Padrão 2: Observer (Comportamental)
- **Onde foi aplicado:** Foi aplicado na camada Client/UI (interface). Os arquivos que contêm a regra são: `Encomenda.ts` na pasta `/packages/ui/src/core`, no arquivo `Observer.ts` na pasta `/packages/ui/src/core/interfaces` e nos arquivos `CustomObserver.ts`, `EmailObserver.ts` e `SMSObserver.ts` na pasta `/packages/ui/src/core/observers`.
- **Problema / variação que resolve:** Resolveu o problema de precisar notificar cada parte envolvida separadamente. Usando a função `subscribe`, eu tenho uma lista pronta logo no início e eles sempre serão notificados sem eu me preocupar em chamar a função `notificar` para cada caso.
- **Por que essa escolha:** Foi o ideal pois, além de ter observers separados, remover ou adicionar um não impacta os outros e todos recebem a mesma mensagem. O código fica organizado e não é necessário usar uma grande estrutura cada vez que vai notificar por algum canal, algo que seria de difícil manutenção e que repetiria código quando o sistema crescesse e tivesse mais funcionalidades.

### Padrão 3: State (Comportamental)
- **Onde foi aplicado:** Foi aplicado na camada Client/UI (interface). Os arquivos que contêm a regra são: `Encomenda.ts` na pasta `/packages/ui/src/core`, no arquivo `EncomendaState.ts` na pasta `/packages/ui/src/core/interfaces` e nos arquivos `EmRotaState.ts`, `EntregueState.ts` e `PendenteState.ts` na pasta `/packages/ui/src/core/states`.
- **Problema / variação que resolve:** Resolveu o problema de ter uma estrutura mais complexa para a troca de status, já que deveria considerar todas as possibilidades em todos os casos. Com cada classe sendo um status, foi mais fácil criar as regras e as transições entre esses status.
- **Por que essa escolha:** Além de ser muito mais organizado, ao alterar uma regra, impede que as outras regras sejam influenciadas negativamente, já as classes estão isoladas e as regras mais individualizadas.
