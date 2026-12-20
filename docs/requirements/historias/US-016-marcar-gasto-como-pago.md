# US-016. Marcar um gasto como pago

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-12, RN-13, RN-14, RN-16
- Requisitos não funcionais: RNF-05

## História

Como usuário, quero marcar os gastos já pagos para conferir as contas do mês e separar os gastos avulsos feitos dos planejados.

## Critérios de aceite

```gherkin
Funcionalidade: Marcar um gasto como pago
  Como usuário, quero marcar os gastos já pagos para conferir as contas do mês e separar os gastos avulsos feitos dos planejados.

  Contexto:
    Dado que hoje é 10/01/2027

  Cenário: Marcar como pago
    Dado que "Energia", R$ 300,00, em Gastos Fixos de janeiro de 2027, está como não pago
    Quando o marco como pago no detalhe de Gastos Fixos
    Então ele aparece como pago
    E o gasto fixo de janeiro continua o mesmo

  Cenário: Desmarcar
    Dado que "Energia" está como pago
    Quando desmarco o pagamento
    Então ele volta a aparecer como não pago

  Cenário: Gasto avulso planejado que vira feito
    Dado que janeiro de 2027 tem R$ 150,00 de gastos avulsos feitos e R$ 130,00 de planejados
    Quando marco como pago o "Presente de aniversário", de R$ 130,00
    Então janeiro passa a ter R$ 280,00 de gastos avulsos feitos e R$ 0,00 de planejados

  Cenário: Contas que faltam pagar
    Dado que janeiro de 2027 tem 5 gastos fixos, dos quais 3 estão pagos
    Quando abro o detalhe de Gastos Fixos de janeiro
    Então vejo quais são os 2 gastos que ainda não foram pagos

  Cenário: A marcação não muda sozinha
    Dado que "Presente de aniversário" está planejado para 25/01/2027 e não está pago
    Quando chega o dia 26/01/2027
    Então ele continua como não pago
```

## Observações

- Na planilha atual, essa marcação é a coluna PAGO, usada em todos os lançamentos. Na entrevista de 2026-12-20, o responsável pelo produto decidiu que ela vale para todos os gastos, e não só para os avulsos.
- Nos gastos fixos e variáveis, a marcação serve de checklist e não muda os indicadores. Nos avulsos, ela separa os feitos dos planejados, o que muda a tendência do mês (RN-16).
