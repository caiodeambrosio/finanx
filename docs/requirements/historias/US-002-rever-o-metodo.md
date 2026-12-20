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
  Como usuário, quero rever a explicação do método a qualquer momento para lembrar o que entra em cada categoria na hora de registrar um gasto.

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

- O lugar de onde a explicação é aberta é definido na fase 3.
