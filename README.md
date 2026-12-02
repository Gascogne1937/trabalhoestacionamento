# Estacionamento Condomínio

Aplicação em React para controle das vagas de estacionamento de um condomínio.

## Telas

- **Vagas Disponíveis** (`/`): lista as vagas livres. O botão "Cadastrar" abre o cadastro com a vaga já escolhida.
- **Cadastro de Veículo** (`/cadastro`): formulário de reserva da vaga e lista dos veículos estacionados, com opção de remover.

Os dados ficam salvos no `localStorage` do navegador, já que o projeto não tem back-end.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── components/   componentes visuais reutilizáveis
├── pages/        telas ligadas às rotas
├── hooks/        estado da aplicação (useVeiculos)
├── services/     regras e acesso aos dados (listar, salvar, remover)
└── utils/        funções de formatação
```

## Tecnologias

- React 19
- React Router
- Vite

## Créditos

Imagem de fundo: [Parliament House underground car park, Canberra](https://commons.wikimedia.org/wiki/File:Parliament_House_underground_car_park,_Canberra,_2022,_02.jpg), por Kgbo, licença [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).
