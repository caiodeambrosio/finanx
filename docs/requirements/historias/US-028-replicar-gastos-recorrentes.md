# US-028. Replicar os gastos fixos e variáveis para outro mês

- Épico: Replicar
- Prioridade: Must
- Regras de negócio: RN-11, RN-12, RN-24
- Requisitos não funcionais: RNF-18

## História

Como usuário, quero copiar os gastos fixos e variáveis de um mês para o mês atual ou um mês futuro para não registrar as mesmas contas todo mês.

## Critérios de aceite

```gherkin
Funcionalidade: Replicar os gastos recorrentes

  Contexto:
    Dado que hoje é 10/01/2027
    E que janeiro de 2027 tem estes lançamentos:
      | Descrição      | Categoria        | Valor       | Data       | Pago |
      | Aluguel        | Gastos Fixos     | R$ 2.000,00 | 10/01/2027 | sim  |
      | Academia       | Gastos Variáveis | R$ 120,00   | 31/01/2027 | não  |
      | Geladeira 2/10 | Gastos Variáveis | R$ 300,00   | 05/01/2027 | sim  |
    E que março de 2027 tem estes lançamentos:
      | Descrição      | Categoria          | Valor       | Data       |
      | Energia        | Gastos Fixos       | R$ 300,00   | 20/03/2027 |
      | Lanchonete     | Gastos Avulsos     | R$ 40,00    | 12/03/2027 |
      | Aporte         | Reserva Financeira | R$ 1.250,00 | 10/03/2027 |
      | Geladeira 4/10 | Gastos Variáveis   | R$ 300,00   | 05/03/2027 |

  Cenário: Replicar para um mês com lançamentos
    Quando, no painel de janeiro, peço para replicar para março de 2027 e confirmo
    Então março passa a ter "Aluguel", R$ 2.000,00, em 10/03/2027, e "Academia", R$ 120,00, em 31/03/2027, os dois não pagos
    E "Energia" é apagada de março
    E "Lanchonete", o aporte e a parcela "Geladeira 4/10" continuam em março como estavam
    E a parcela "Geladeira 2/10" não é copiada

  Cenário: Dia que não existe no mês destino
    Quando, no painel de janeiro, peço para replicar para fevereiro de 2027 e confirmo
    Então "Academia" é copiada com a data 28/02/2027

  Cenário: Confirmação
    Quando, no painel de janeiro, peço para replicar para março de 2027
    Então, antes de confirmar, vejo que 1 gasto de março será apagado e 2 gastos serão copiados
    E, se eu cancelar, nada muda

  Cenário: Meses que podem ser destino
    Quando, no painel de janeiro, peço para replicar
    Então posso escolher qualquer mês a partir de fevereiro de 2027, com ou sem lançamentos
    E não posso escolher dezembro de 2026 nem janeiro de 2027

  Cenário: Replicar para o mês atual
    Dado que hoje é 01/02/2027 e fevereiro de 2027 não tem gastos fixos nem variáveis, além de parcelas
    Quando, no painel de janeiro, peço para replicar para fevereiro de 2027 e confirmo
    Então fevereiro passa a ter "Aluguel", em 10/02/2027, e "Academia", em 28/02/2027, os dois não pagos

  Cenário: Atalho no mês sem gastos fixos e variáveis
    Dado que hoje é 01/02/2027 e fevereiro de 2027 não tem gastos fixos nem variáveis, além de parcelas
    Quando abro o painel de fevereiro
    Então vejo um atalho para replicar os gastos de janeiro
    E, quando toco nele, vejo a confirmação da replicação de janeiro para fevereiro de 2027

  Cenário: Mês destino sem lançamentos
    Quando, no painel de janeiro, peço para replicar para abril de 2027 e confirmo
    Então abril passa a ter "Aluguel" e "Academia"
    E a aba de abril de 2027 aparece no painel

  Cenário: Origem sem gastos recorrentes
    Dado que fevereiro de 2027 só tem gastos avulsos e parcelas
    Quando, no painel de fevereiro, peço para replicar
    Então vejo que não há gastos fixos ou variáveis para replicar
    E nada muda

  Cenário: As cópias são independentes
    Dado que repliquei janeiro para março de 2027
    Quando altero o valor do "Aluguel" de março
    Então o "Aluguel" de janeiro continua R$ 2.000,00
```

## Observações

- As parcelas não são copiadas nem apagadas porque já existem em cada mês da compra (RN-11). Copiá-las duplicaria a parcela no mês destino. Decidido na validação de 2026-12-20.
- As cópias chegam não pagas, mesmo quando o destino é o mês atual, porque só o usuário sabe quais contas já pagou. Decidido na validação de 2026-12-20.
- O destino pode ser o mês atual para quem abre o app no começo do mês, com o painel vazio, trazer as contas do mês anterior. Decidido na validação de 2026-12-21.
- O atalho no painel do mês sem gastos fixos e variáveis foi decidido na validação de 2026-12-22, na [especificação de UX/UI](../../design/especificacao-de-ux.md).
