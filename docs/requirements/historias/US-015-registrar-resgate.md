# US-015. Registrar um resgate da reserva

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-08, RN-10, RN-17, RN-18, RN-19
- Requisitos não funcionais: RNF-05, RNF-14

## História

Como usuário, quero registrar quando tiro dinheiro da reserva para que o montante continue certo e o resgate fique visível no mês em que aconteceu.

## Critérios de aceite

```gherkin
Funcionalidade: Registrar um resgate
  Como usuário, quero registrar quando tiro dinheiro da reserva para que o montante continue certo e o resgate fique visível no mês em que aconteceu.

  Contexto:
    Dado que o montante da reserva ao fim de dezembro de 2026 é R$ 10.000,00
    E que registrei um aporte de R$ 1.250,00 em 10/01/2027

  Cenário: Resgate
    Quando registro um resgate de R$ 2.000,00 com a data 15/01/2027
    Então o montante da reserva de janeiro de 2027 passa a ser R$ 9.250,00
    E o valor reservado de janeiro de 2027 continua R$ 1.250,00
    E o painel de janeiro de 2027 mostra o resgate de R$ 2.000,00 em destaque

  Cenário: Resgate maior que o montante
    Quando registro um resgate de R$ 12.000,00 com a data 15/01/2027
    Então o resgate não é registrado
    E vejo que o montante da reserva em janeiro de 2027 é R$ 11.250,00
```

## Observações

- A descrição vem preenchida com "Resgate", e o usuário pode mudá-la.
