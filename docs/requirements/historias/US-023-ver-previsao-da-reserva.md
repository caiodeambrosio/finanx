# US-023. Ver a previsão da reserva de 6 meses

- Épico: Painel do mês
- Prioridade: Must
- Regras de negócio: RN-17, RN-18, RN-20, RN-22, RN-23
- Requisitos não funcionais: RNF-03, RNF-14, RNF-15

## História

Como usuário, quero saber em que mês a minha reserva chega a 6 meses de gastos fixos, se eu continuar guardando o que guardei neste mês, para planejar os meus próximos passos.

## Critérios de aceite

```gherkin
Funcionalidade: Previsão da reserva de 6 meses
  Como usuário, quero saber em que mês a minha reserva chega a 6 meses de gastos fixos, se eu continuar guardando o que guardei neste mês, para planejar os meus próximos passos.

  Contexto:
    Dado que a média do gasto fixo de fevereiro de 2027 é R$ 4.000,00

  Cenário: Previsão
    Dado que o montante da reserva ao fim de fevereiro de 2027 é R$ 14.000,00
    E que o valor reservado de fevereiro é R$ 2.000,00
    Quando abro o painel de fevereiro de 2027
    Então vejo a meta da reserva de R$ 24.000,00
    E vejo que, neste cenário, a reserva de 6 meses é alcançada em 5 meses, em julho de 2027

  Cenário: Meses arredondados para cima
    Dado que o montante da reserva ao fim de fevereiro de 2027 é R$ 14.000,00
    E que o valor reservado de fevereiro é R$ 3.000,00
    Quando abro o painel de fevereiro de 2027
    Então vejo que, neste cenário, a reserva de 6 meses é alcançada em 4 meses, em junho de 2027

  Cenário: Meta já alcançada
    Dado que o montante da reserva ao fim de fevereiro de 2027 é R$ 25.000,00
    Quando abro o painel de fevereiro de 2027
    Então vejo que a reserva de 6 meses foi alcançada

  Cenário: Mês sem aporte
    Dado que o montante da reserva ao fim de fevereiro de 2027 é R$ 14.000,00
    E que fevereiro não tem aportes
    Quando abro o painel de fevereiro de 2027
    Então, no lugar da previsão, vejo um convite para registrar o aporte do mês
```

## Observações

- A previsão usa o aporte do mês selecionado, como no "neste cenário" da descrição inicial (item 4.2.4). Foi decidido na entrevista de 2026-12-20.
- Sem gastos fixos, a meta não pode ser calculada. O painel mostra o mesmo convite da US-022.
