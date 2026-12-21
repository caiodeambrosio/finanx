# US-021. Acompanhar o aporte do mês e o montante da reserva

- Épico: Painel do mês
- Prioridade: Must
- Regras de negócio: RN-07, RN-17, RN-18
- Requisitos não funcionais: RNF-03, RNF-14, RNF-15

## História

Como usuário, quero ver quanto guardei no mês, comparado ao recomendado, e o montante da reserva, para saber se estou formando a reserva no ritmo do método.

## Critérios de aceite

```gherkin
Funcionalidade: Aporte do mês e montante da reserva
  Como usuário, quero ver quanto guardei no mês, comparado ao recomendado, e o montante da reserva, para saber se estou formando a reserva no ritmo do método.

  Contexto:
    Dado que hoje é 10/01/2027
    E que o salário de janeiro e de fevereiro de 2027 é R$ 5.000,00
    E que o montante da reserva informado no cadastro, em 20/12/2026, é R$ 10.000,00
    E que registrei um aporte de R$ 1.000,00 em janeiro de 2027

  Cenário: Aporte e montante atualizado no mês
    Dado que informei o montante de R$ 11.000,00 em 10/01/2027
    Quando abro o painel de janeiro de 2027
    Então vejo o valor reservado de R$ 1.000,00 de R$ 1.250,00 recomendados
    E vejo o montante da reserva de R$ 11.000,00

  Cenário: Montante não atualizado no mês
    Dado que não informei o montante em janeiro de 2027
    Quando abro o painel de janeiro de 2027
    Então vejo o montante da reserva de R$ 10.000,00
    E vejo o aviso de que o montante não foi atualizado neste mês

  Cenário: Mês futuro
    Dado que informei o montante de R$ 11.000,00 em 10/01/2027
    E que registrei um aporte de R$ 1.250,00 em fevereiro de 2027
    Quando abro o painel de fevereiro de 2027
    Então vejo o valor reservado de R$ 1.250,00 de R$ 1.250,00 recomendados
    E vejo o montante da reserva de R$ 11.000,00, o da última atualização
```

## Observações

- O montante é o informado pelo usuário (US-029), que já inclui os rendimentos e os resgates. O app não calcula rendimentos nem controla resgates.
