# US-010. Alterar o salário de um mês

- Épico: Conta e perfil
- Prioridade: Must
- Regras de negócio: RN-05, RN-06, RN-07
- Requisitos não funcionais: RNF-14, RNF-20

## História

Como usuário, quero alterar o salário de um mês para que os valores recomendados acompanhem o que recebi de fato.

## Critérios de aceite

```gherkin
Funcionalidade: Alterar o salário de um mês

  Contexto:
    Dado que o meu primeiro mês é dezembro de 2026, com salário de R$ 5.000,00
    E que nenhum outro mês tem salário próprio

  Cenário: Alterar o salário do mês selecionado
    Quando altero o salário de janeiro de 2027 para R$ 6.000,00
    Então o recomendado de janeiro passa a ser:
      | Categoria          | Recomendado  |
      | Gastos Fixos       | R$ 3.000,00  |
      | Gastos Variáveis   | R$ 900,00    |
      | Gastos Avulsos     | R$ 600,00    |
      | Reserva Financeira | R$ 1.500,00  |

  Cenário: Meses seguintes sem salário próprio acompanham
    Quando altero o salário de janeiro de 2027 para R$ 6.000,00
    Então fevereiro e março de 2027 também passam a ter salário de R$ 6.000,00

  Cenário: Mês seguinte com salário próprio não muda
    Dado que março de 2027 tem salário próprio de R$ 5.500,00
    Quando altero o salário de janeiro de 2027 para R$ 6.000,00
    Então o salário de março de 2027 continua R$ 5.500,00

  Cenário: Meses anteriores não mudam
    Quando altero o salário de janeiro de 2027 para R$ 6.000,00
    Então o salário de dezembro de 2026 continua R$ 5.000,00

  Cenário: Mês sem renda
    Quando altero o salário de janeiro de 2027 para R$ 0,00
    Então o recomendado das quatro categorias em janeiro passa a ser R$ 0,00

  Cenário: Valor inválido
    Quando deixo o salário em branco ou informo um valor negativo
    Então o salário não é alterado
    E vejo o motivo
```

## Observações

- O salário é mostrado e alterado no painel do mês, para o mês selecionado. Decidido na validação de 2026-12-21, na [especificação de UX/UI](../../design/especificacao-de-ux.md).
