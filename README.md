# RotaFácil

Sistema fictício de entregas e logística. Feito para uma atividade da cadeira de Padrões de Projetos de Software (Design Patterns).

<img src="examples/example_rota_facil.png">

## Tecnologias usadas

- TypeScript

### Server
- Express

### Client
- Preact
- Vite

## Como instalar

Nesse projeto usei monorepo, então algumas dependências são compartilhadas (por ser tudo typescript) e o comando de instalação também:

```bash
npm i
```

Para rodar os dois projetos (server e client), o comando também é compartilhado:

```bash
npm run dev
```

É possível rodar os dois separadamente caso queira.

Para o server/API, estando na pasta raiz, os comandos são:

```bash
cd packages/api
npm run dev
```

Para o client/UI, estando na pasta raiz, os comandos são:

```bash
cd packages/ui
npm run dev
```

Após isso, o server estará disponível em `http://localhost:8080` e o client em `http://localhost:5173`.

## Como testar

Para testar o funcionamento do sistema, após o projeto etsar rodando, acesse `http://localhost:5173`. Após acessar, será possível ver a interface separada em duas metades: uma com um formulário de cadastro de entregas/encomendas e a outra com a listagem desses cadastros.

- No formulário, preencha os campos obrigatórios com as informações pedidas. É possível testar cenários de erro e de sucesso. Também é possível informar dois campos opcionais (e-mail e telefone), que vão servir para uma funconalidade que falarei depois. Após enviar, esses dados serão usados para criar um item na tabela de registros. Nesse passo é enviado ao servidor o peso e o tipo de entrega escolhido para calcular o valor da entrega/frete usando o padrão Strategy.
- Na lista de registros, cada uma terá o status inicial `Pendente`, além de dois botões de ações: Enviar e Entregar. Ao clicar em um deles, serão feitas as funções criadas com o padrão State, fazendo validações para cada cenário e status.
- Após executar uma das ações em algum registro, serão enviadas notificações usando o padrão Observer. Eu simulei o envio por e-mail e SMS usando o console do navegador. Além disso, essa notificação só aparece caso tenha sido informado e-mail e/ou telefone no formulário. Além dessas duas notificações, também foi criado um `CustomObserver` que usei para integrar funcionalidades do Preact (que usam `useState`) com o sistema de notificações, mostrando a mesma mensagem que vai para o e-mail e SMS de forma visual na interface (num balão de feedback da listagem).
