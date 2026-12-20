# US-022. Ver a duração da reserva

- Épico: Painel do mês
- Prioridade: Must
- Regras de negócio: RN-14, RN-18, RN-20, RN-21
- Requisitos não funcionais: RNF-03, RNF-14, RNF-15

## História

Como usuário, quero saber por quantos meses a minha reserva pagaria os meus gastos fixos para entender o quanto estou protegido numa emergência.

## Critérios de aceite

```gherkin
Funcionalidade: Duração da reserva
  Como usuário, quero saber por quantos meses a minha reserva pagaria os meus gastos fixos para entender o quanto estou protegido numa emergência.

  Contexto:
    Dado que o meu primeiro mês é dezembro de 2026

  Cenário: Três meses de histórico
    Dado que o gasto fixo foi de R$ 4.000,00 em dezembro de 2026, R$ 4.200,00 em janeiro e R$ 3.800,00 em fevereiro de 2027
    E que o montante da reserva ao fim de fevereiro de 2027 é R$ 14.000,00
    Quando abro o painel de fevereiro de 2027
    Então vejo a duração da reserva de 3,5 meses

  Cenário: Menos de três meses de histórico
    Dado que o gasto fixo foi de R$ 4.000,00 em dezembro de 2026 e R$ 4.400,00 em janeiro de 2027
    E que o montante da reserva ao fim de janeiro de 2027 é R$ 11.000,00
    Quando abro o painel de janeiro de 2027
    Então a média do gasto fixo considerada é R$ 4.200,00
    E vejo a duração da reserva de 2,6 meses

  Cenário: Sem arredondar para cima
    Dado que a média do gasto fixo de fevereiro de 2027 é R$ 4.000,00
    E que o montante da reserva ao fim de fevereiro é R$ 23.960,00
    Quando abro o painel de fevereiro de 2027
    Então vejo a duração da reserva de 5,9 meses

  Cenário: Sem gastos fixos
    Dado que nenhum dos meses considerados tem gastos fixos
    Quando abro o painel
    Então, no lugar da duração da reserva, vejo um convite para registrar os gastos fixos
```
