# US-012. Planejar um gasto avulso

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-08, RN-12, RN-13, RN-14
- Requisitos não funcionais: RNF-01, RNF-05

## História

Como usuário, quero registrar os gastos avulsos que ainda vou fazer, neste mês ou nos próximos, para saber quanto ainda posso gastar até o fim do mês.

## Critérios de aceite

```gherkin
Funcionalidade: Planejar um gasto avulso
  Como usuário, quero registrar os gastos avulsos que ainda vou fazer, neste mês ou nos próximos, para saber quanto ainda posso gastar até o fim do mês.

  Contexto:
    Dado que hoje é 10/01/2027

  Cenário: Planejar no mês atual
    Quando registro "Presente de aniversário", R$ 130,00, em Gastos Avulsos, com a data 25/01/2027
    Então o gasto fica marcado como não pago, ou seja, planejado
    E entra no gasto avulso de janeiro e no cálculo do disponível por dia

  Cenário: Planejar num mês futuro
    Quando registro "Material de construção", R$ 400,00, em Gastos Avulsos, com a data 15/03/2027
    Então o gasto entra em março de 2027 como planejado
    E a aba de março de 2027 aparece no painel

  Cenário: Planejado com data passada
    Quando registro "Farmácia", R$ 60,00, em Gastos Avulsos, com a data 05/01/2027, e desmarco "pago"
    Então o gasto fica como planejado

  Cenário: O gasto planejado acontece
    Dado que planejei "Presente de aniversário", R$ 130,00, para 25/01/2027
    Quando o marco como pago
    Então ele passa a ser um gasto avulso feito
    E o gasto avulso de janeiro continua o mesmo

  Cenário: O gasto planejado acontece com outro valor
    Dado que planejei "Presente de aniversário", R$ 130,00, para 25/01/2027
    Quando altero o valor para R$ 150,00 e o marco como pago
    Então o gasto avulso de janeiro aumenta R$ 20,00
```

## Observações

- O gasto planejado precisa de uma data. Quando o dia ainda não é conhecido, o usuário escolhe um dia do mês. A planilha atual guarda os gastos previstos do mês sem data, numa lista separada.
