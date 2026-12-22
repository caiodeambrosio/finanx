# US-002. Rever a explicação do método

- Épico: Boas-vindas
- Prioridade: Could
- Regras de negócio: RN-01
- Requisitos não funcionais: RNF-15, RNF-23

## História

Como usuário, quero rever a explicação do método a qualquer momento para lembrar o que entra em cada categoria na hora de registrar um gasto.

## Critérios de aceite

```gherkin
Funcionalidade: Rever o método

  Cenário: Abrir a explicação
    Dado que estou autenticado
    Quando abro a explicação do método pelo app
    Então vejo as quatro categorias com o percentual recomendado e os exemplos de cada uma, como nas boas-vindas

  Cenário: Fechar a explicação
    Dado que abri a explicação do método a partir do painel do mês
    Quando a fecho
    Então volto ao painel do mês
```

## Observações

- A explicação abre por um ícone de ajuda no painel do mês. Decidido na validação de 2026-12-21, na [especificação de UX/UI](../../design/especificacao-de-ux.md).
