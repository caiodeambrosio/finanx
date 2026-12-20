# US-019. Navegar entre os meses

- Épico: Painel do mês
- Prioridade: Must
- Regras de negócio: RN-03, RN-04, RN-08
- Requisitos não funcionais: RNF-03, RNF-16

## História

Como usuário, quero alternar entre os meses no painel para ver a situação de cada um, inclusive dos meses que estou planejando.

## Critérios de aceite

```gherkin
Funcionalidade: Navegar entre os meses
  Como usuário, quero alternar entre os meses no painel para ver a situação de cada um, inclusive dos meses que estou planejando.

  Cenário: Primeiro acesso
    Dado que acabei de informar o salário e a reserva, em 20/12/2026
    Quando o painel abre
    Então vejo só a aba de dezembro de 2026, sem lançamentos

  Cenário: Uma aba por mês com lançamentos
    Dado que hoje é 10/01/2027
    E que tenho lançamentos em dezembro de 2026, janeiro de 2027 e março de 2027
    Quando abro o app
    Então vejo as abas de dezembro de 2026, janeiro de 2027 e março de 2027, nessa ordem
    E a aba de janeiro de 2027 fica selecionada

  Cenário: Mês atual sem lançamentos
    Dado que hoje é 01/02/2027 e fevereiro de 2027 não tem lançamentos
    Quando abro o app
    Então a aba de fevereiro de 2027 aparece e fica selecionada

  Cenário: Trocar de mês
    Dado que estou vendo o painel de janeiro de 2027
    Quando escolho a aba de março de 2027
    Então todos os indicadores passam a ser de março de 2027
```

## Observações

- Um mês sem lançamentos, que não é o mês atual, não tem aba. Para registrar nele, o usuário escolhe uma data desse mês no registro do lançamento (US-011).
