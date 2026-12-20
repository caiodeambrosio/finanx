# US-025. Ver quanto ainda posso gastar por dia com avulsos

- Épico: Painel do mês
- Prioridade: Must
- Regras de negócio: RN-07, RN-09, RN-13, RN-15
- Requisitos não funcionais: RNF-02, RNF-03, RNF-14, RNF-15

## História

Como usuário, quero saber quanto ainda posso gastar por dia com avulsos até o fim do mês para decidir se posso fazer um gasto hoje.

## Critérios de aceite

```gherkin
Funcionalidade: Disponível por dia
  Como usuário, quero saber quanto ainda posso gastar por dia com avulsos até o fim do mês para decidir se posso fazer um gasto hoje.

  Contexto:
    Dado que o salário de dezembro de 2026 a março de 2027 é R$ 5.000,00

  Cenário: Mês atual
    Dado que hoje é 10/01/2027, e faltam 22 dias para o fim do mês, contando hoje
    E que janeiro tem R$ 150,00 de gastos avulsos feitos e R$ 130,00 de planejados
    Quando abro o painel de janeiro
    Então vejo o disponível por dia de R$ 10,00
    E vejo o recomendado diário de R$ 16,13

  Cenário: Recomendado ultrapassado
    Dado que hoje é 10/01/2027
    E que janeiro tem R$ 450,00 de gastos avulsos feitos e R$ 130,00 de planejados
    Quando abro o painel de janeiro
    Então vejo o disponível por dia de R$ 0,00
    E vejo que o recomendado foi ultrapassado em R$ 80,00

  Cenário: Último dia do mês
    Dado que hoje é 31/01/2027
    E que janeiro tem R$ 480,00 de gastos avulsos feitos e nenhum planejado
    Quando abro o painel de janeiro
    Então vejo o disponível por dia de R$ 20,00

  Cenário: Mês futuro
    Dado que hoje é 10/01/2027
    E que março de 2027 tem R$ 190,00 de gastos avulsos planejados
    Quando abro o painel de março
    Então vejo o disponível por dia de R$ 10,00

  Cenário: Mês que já terminou
    Dado que hoje é 10/01/2027
    E que dezembro de 2026 terminou com R$ 620,00 de gasto avulso
    Quando abro o painel de dezembro
    Então, no lugar do disponível por dia, vejo a média diária de R$ 20,00
    E vejo o recomendado diário de R$ 16,13
```

## Observações

- O disponível por dia responde à pergunta "posso gastar isso hoje?", citada no Documento de Visão. A fórmula foi decidida na entrevista de 2026-12-20.
