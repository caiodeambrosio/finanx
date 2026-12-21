# US-026. Ver a tendência do mês

- Épico: Painel do mês
- Prioridade: Should
- Regras de negócio: RN-07, RN-13, RN-16
- Requisitos não funcionais: RNF-03, RNF-14, RNF-15

## História

Como usuário, quero saber se, no ritmo atual, meus gastos avulsos vão fechar o mês dentro ou fora do recomendado para corrigir o rumo a tempo.

## Critérios de aceite

```gherkin
Funcionalidade: Tendência do mês
  Como usuário, quero saber se, no ritmo atual, meus gastos avulsos vão fechar o mês dentro ou fora do recomendado para corrigir o rumo a tempo.

  Contexto:
    Dado que o salário de dezembro de 2026 a março de 2027 é R$ 5.000,00

  Cenário: Tendência de fechar fora
    Dado que hoje é 10/01/2027, o 10º dia de um mês de 31 dias
    E que janeiro tem R$ 150,00 de gastos avulsos feitos e R$ 130,00 de planejados
    Quando abro o painel de janeiro
    Então vejo que o mês tende a fechar fora do recomendado, com R$ 595,00 de gastos avulsos, R$ 95,00 acima

  Cenário: Tendência de fechar dentro
    Dado que hoje é 10/01/2027
    E que janeiro tem R$ 100,00 de gastos avulsos feitos e R$ 130,00 de planejados
    Quando abro o painel de janeiro
    Então vejo que o mês tende a fechar dentro do recomendado, com R$ 440,00 de gastos avulsos

  Cenário: Mês que já terminou
    Dado que hoje é 10/01/2027
    E que dezembro de 2026 terminou com R$ 620,00 de gastos avulsos
    Quando abro o painel de dezembro
    Então vejo que o mês fechou fora do recomendado, R$ 120,00 acima

  Cenário: Mês futuro
    Dado que hoje é 10/01/2027
    E que março de 2027 tem R$ 190,00 de gastos avulsos planejados
    Quando abro o painel de março
    Então vejo que o mês tende a fechar dentro do recomendado, com R$ 190,00 de gastos avulsos
```

## Observações

- A projeção pelo ritmo foi decidida na entrevista de 2026-12-20. No começo do mês, com poucos dias decorridos, a projeção varia muito a cada gasto. A fase 3 pode avaliar como mostrar isso.
- A prioridade Should foi confirmada na validação de 2026-12-20: o painel já mostra o gasto avulso comparado ao recomendado (US-024) e o disponível por dia (US-025), e o MVP faz sentido sem a tendência.
