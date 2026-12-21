# US-013. Registrar uma compra parcelada

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-04, RN-08, RN-10, RN-11, RN-12
- Requisitos não funcionais: RNF-05, RNF-14

## História

Como usuário, quero registrar uma compra parcelada uma única vez para que cada parcela apareça no mês certo.

## Critérios de aceite

```gherkin
Funcionalidade: Registrar uma compra parcelada
  Como usuário, quero registrar uma compra parcelada uma única vez para que cada parcela apareça no mês certo.

  Contexto:
    Dado que o meu primeiro mês é dezembro de 2026
    E que hoje é 10/01/2027

  Cenário: Compra nova
    Quando registro "Sofá" em Gastos Variáveis, com parcela de R$ 300,00, em 10 parcelas, com a data 10/01/2027
    Então são criadas 10 parcelas de R$ 300,00, uma por mês, da 1/10 em 10/01/2027 até a 10/10 em 10/10/2027
    E a parcela 1/10 fica marcada como paga, e as outras, como não pagas

  Cenário: Financiamento em andamento
    Quando registro "Financiamento" em Gastos Fixos, com parcela de R$ 1.500,00, em 48 parcelas, a partir da parcela 5, com a data 20/12/2026
    Então são criadas as parcelas de 5/48 a 48/48, uma por mês, de dezembro de 2026 a julho de 2030
    E as parcelas de 1/48 a 4/48 não são criadas

  Cenário: Dia que não existe em todos os meses
    Quando registro uma compra em 3 parcelas com a data 31/01/2027
    Então as parcelas ficam com as datas 31/01/2027, 28/02/2027 e 31/03/2027

  Cenário: Número de parcelas fora do limite
    Quando informo 1 parcela ou 421 parcelas
    Então a compra não é registrada
    E vejo que o número de parcelas vai de 2 a 420

  Cenário: Parcela inicial maior que o total
    Quando informo 10 parcelas a partir da parcela 11
    Então a compra não é registrada
    E vejo que a parcela inicial não pode passar do total

  Cenário: Parcelas no detalhe da categoria
    Dado que registrei o "Sofá" em 10 parcelas a partir de janeiro de 2027
    Quando abro o detalhe de Gastos Variáveis de março de 2027
    Então vejo a parcela "Sofá 3/10", de R$ 300,00
```

## Observações

- O usuário informa o valor da parcela, e não o total da compra, porque é o valor que aparece na fatura e porque assim não há diferenças de arredondamento entre as parcelas. Decidido na validação de 2026-12-20.
- A parcela inicial permite registrar compras e financiamentos que começaram antes do primeiro mês, como o financiamento do exemplo.
- Editar e excluir parcelas está nas US-017 e US-018.
