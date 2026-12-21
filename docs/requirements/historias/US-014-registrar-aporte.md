# US-014. Registrar um aporte na reserva

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-04, RN-08, RN-10, RN-17, RN-18
- Requisitos não funcionais: RNF-05, RNF-14

## História

Como usuário, quero registrar quanto guardei na reserva no mês para comparar com o valor que o método recomenda guardar.

## Critérios de aceite

```gherkin
Funcionalidade: Registrar um aporte
  Como usuário, quero registrar quanto guardei na reserva no mês para comparar com o valor que o método recomenda guardar.

  Contexto:
    Dado que o salário de janeiro e de fevereiro de 2027 é R$ 5.000,00
    E que o montante da reserva informado no cadastro, em 20/12/2026, é R$ 10.000,00

  Cenário: Aporte no mês atual
    Quando registro um aporte de R$ 1.250,00 com a data 10/01/2027
    Então o valor reservado de janeiro de 2027 é R$ 1.250,00, de R$ 1.250,00 recomendados
    E o montante da reserva continua R$ 10.000,00

  Cenário: Mais de um aporte no mês
    Quando registro um aporte de R$ 500,00 em 10/01/2027 e outro de R$ 300,00 em 25/01/2027
    Então o valor reservado de janeiro de 2027 é R$ 800,00

  Cenário: Aporte num mês futuro
    Quando registro um aporte de R$ 1.250,00 com a data 10/02/2027
    Então o valor reservado de fevereiro de 2027 é R$ 1.250,00
    E o valor reservado de janeiro de 2027 não muda

  Cenário: Valor inválido
    Quando registro um aporte de R$ 0,00
    Então o aporte não é registrado
    E vejo que o valor precisa ser maior que zero
```

## Observações

- A descrição vem preenchida com "Aporte", e o usuário pode mudá-la.
- Os aportes não têm a marcação de pago (RN-12).
- O aporte não altera o montante da reserva, que é sempre o informado pelo usuário (US-029). Foi decidido na validação de 2026-12-20.
