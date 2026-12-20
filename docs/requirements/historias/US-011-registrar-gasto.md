# US-011. Registrar um gasto

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-02, RN-04, RN-08, RN-10, RN-12, RN-14
- Requisitos não funcionais: RNF-01, RNF-05, RNF-14

## História

Como usuário, quero registrar um gasto na hora em que ele acontece para que o painel do mês mostre sempre a minha situação real.

## Critérios de aceite

```gherkin
Funcionalidade: Registrar um gasto
  Como usuário, quero registrar um gasto na hora em que ele acontece para que o painel do mês mostre sempre a minha situação real.

  Contexto:
    Dado que o meu primeiro mês é dezembro de 2026
    E que hoje é 10/01/2027

  Cenário: Gasto de hoje
    Dado que o painel de janeiro de 2027 está aberto
    Quando registro "Lanchonete", R$ 25,00, em Gastos Avulsos, sem mudar a data
    Então o gasto fica com a data 10/01/2027 e marcado como pago
    E o gasto avulso de janeiro aumenta R$ 25,00

  Cenário: Gasto com data futura
    Quando registro "Energia", R$ 300,00, em Gastos Fixos, com a data 20/01/2027
    Então o gasto fica marcado como não pago
    E o gasto fixo de janeiro aumenta R$ 300,00

  Cenário: Data sugerida em outro mês
    Dado que o painel de março de 2027 está aberto
    Quando abro o registro de um gasto
    Então a data sugerida é 01/03/2027

  Cenário: Data em um mês sem aba
    Dado que fevereiro de 2027 ainda não tem lançamentos
    Quando registro um gasto com a data 15/02/2027
    Então o gasto entra em fevereiro de 2027
    E a aba de fevereiro de 2027 aparece no painel

  Cenário: Compra no cartão de crédito
    Quando registro uma compra no cartão feita em 28/01/2027, cuja fatura vence em fevereiro, com a data da compra
    Então o gasto conta em janeiro de 2027

  Cenário: Campos obrigatórios
    Quando tento registrar um gasto sem descrição, sem valor ou sem categoria
    Então o gasto não é registrado
    E vejo qual campo falta

  Cenário: Valor inválido
    Quando informo o valor R$ 0,00
    Então o gasto não é registrado
    E vejo que o valor precisa ser maior que zero

  Cenário: Data antes do primeiro mês
    Quando informo a data 30/11/2026
    Então o gasto não é registrado
    E vejo que só é possível registrar lançamentos a partir de dezembro de 2026
```

## Observações

- O formulário pede descrição, valor, categoria, data e a marcação de pago. A compra parcelada está na US-013.
- O RNF-01 mede o tempo do registro: menos de 15 segundos a partir do painel do mês.
