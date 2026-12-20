# US-014. Registrar um aporte na reserva

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-04, RN-08, RN-10, RN-17, RN-18
- Requisitos não funcionais: RNF-05, RNF-14

## História

Como usuário, quero registrar quanto guardei na reserva para acompanhar o montante e quanto falta para a reserva de 6 meses.

## Critérios de aceite

```gherkin
Funcionalidade: Registrar um aporte
  Como usuário, quero registrar quanto guardei na reserva para acompanhar o montante e quanto falta para a reserva de 6 meses.

  Contexto:
    Dado que o meu primeiro mês é dezembro de 2026, com reserva inicial de R$ 10.000,00
    E que dezembro de 2026 não tem aportes nem resgates

  Cenário: Aporte no mês atual
    Quando registro um aporte de R$ 1.250,00 com a data 10/01/2027
    Então o valor reservado de janeiro de 2027 é R$ 1.250,00
    E o montante da reserva de janeiro de 2027 é R$ 11.250,00

  Cenário: Aporte num mês futuro
    Dado que registrei um aporte de R$ 1.250,00 em 10/01/2027
    Quando registro um aporte de R$ 1.250,00 com a data 10/02/2027
    Então o montante da reserva de fevereiro de 2027 é R$ 12.500,00
    E o montante da reserva de janeiro de 2027 continua R$ 11.250,00

  Cenário: Valor inválido
    Quando registro um aporte de R$ 0,00
    Então o aporte não é registrado
    E vejo que o valor precisa ser maior que zero
```

## Observações

- A descrição vem preenchida com "Aporte", e o usuário pode mudá-la.
- Aportes não têm a marcação de pago (RN-12).
