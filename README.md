# RotaFácil

Sistema fictício de entregas e logística. Feito para uma atividade da cadeira de Padrões de Projetos de Software (Design Patterns).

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

É possível rodar os dois separadamente caso queria.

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
