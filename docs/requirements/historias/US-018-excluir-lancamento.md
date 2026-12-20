# US-018. Excluir um lançamento

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-11, RN-14, RN-18, RN-19
- Requisitos não funcionais: RNF-05, RNF-18

## História

Como usuário, quero excluir um lançamento registrado por engano, ou que não vai mais acontecer, para que ele deixe de contar nos indicadores.

## Critérios de aceite

```gherkin
Funcionalidade: Excluir um lançamento
  Como usuário, quero excluir um lançamento registrado por engano, ou que não vai mais acontecer, para que ele deixe de contar nos indicadores.

  Cenário: Excluir um gasto
    Dado que "Lanchonete", R$ 25,00, está em Gastos Avulsos de janeiro de 2027
    Quando peço para excluí-lo e confirmo
    Então ele deixa de aparecer
    E o gasto avulso de janeiro diminui R$ 25,00

  Cenário: Desistir da exclusão
    Quando peço para excluir um lançamento e cancelo
    Então nada muda

  Cenário: Excluir esta parcela e as seguintes
    Dado que o "Financiamento" tem as parcelas de 5/48 a 48/48
    Quando peço para excluir a parcela 20/48, escolho "esta e as seguintes" e confirmo
    Então as parcelas de 20/48 a 48/48 são excluídas
    E as parcelas de 5/48 a 19/48 continuam

  Cenário: Excluir só uma parcela
    Dado que a compra "Geladeira" tem 10 parcelas
    Quando peço para excluir a parcela 4/10, escolho "só esta parcela" e confirmo
    Então só a parcela 4/10 é excluída

  Cenário: Último lançamento de um mês futuro
    Dado que hoje é 10/01/2027 e março de 2027 tem um único lançamento
    Quando excluo esse lançamento
    Então a aba de março de 2027 deixa de aparecer no painel

  Cenário: Exclusão que deixaria a reserva negativa
    Dado que a reserva inicial é R$ 10.000,00
    E que registrei um aporte de R$ 1.000,00 em janeiro de 2027 e um resgate de R$ 10.500,00 em fevereiro de 2027
    Quando peço para excluir o aporte de janeiro
    Então o aporte não é excluído
    E vejo que o montante da reserva de fevereiro de 2027 ficaria negativo
```

## Observações

- A exclusão de "esta parcela e as seguintes" é o caso da quitação antecipada de um financiamento.
