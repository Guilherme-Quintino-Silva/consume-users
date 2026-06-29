# consume-users

Este projeto é uma aplicação React + TypeScript criada com Vite para consumir e exibir uma lista de usuários da API pública do JsonPlaceholder.

## O que o projeto faz

A aplicação inicia com a tela principal, renderiza um título e chama o componente de lista de usuários. Esse componente faz uma requisição HTTP para a API, mostra uma mensagem de carregamento enquanto a resposta não chega, exibe os dados quando a busca é concluída e apresenta uma mensagem de erro caso a requisição falhe.

## Estrutura do projeto

- src/App.tsx: componente principal da aplicação.
- src/components/UserList.tsx: componente responsável por buscar e exibir a lista de usuários.
- src/services/userService.ts: camada de serviço para encapsular a chamada à API.
- src/components/feedback/Feedback.tsx: componente reutilizável para mensagens de feedback.
- src/types/User.tsx: definição do tipo de usuário retornado pela API.

## Como executar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Acesse a aplicação no navegador através da URL informada pelo Vite.

## Como buildar

Para gerar a versão de produção:

```bash
npm run build
```

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Sass

