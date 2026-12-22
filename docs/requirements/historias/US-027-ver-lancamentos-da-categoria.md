# US-027. Ver os lançamentos de uma categoria

- Épico: Detalhe da categoria
- Prioridade: Must
- Regras de negócio: RN-07, RN-11, RN-12, RN-14
- Requisitos não funcionais: RNF-15, RNF-16

## História

Como usuário, quero ver todos os gastos de uma categoria no mês para entender de onde vem o gasto e corrigir o que estiver errado.

## Critérios de aceite

```gherkin
Funcionalidade: Detalhe da categoria

  Contexto:
    Dado que o salário de janeiro de 2027 é R$ 5.000,00
    E que Gastos Fixos de janeiro tem "Aluguel", R$ 2.000,00, em 10/01/2027, pago, e "Energia", R$ 300,00, em 20/01/2027, não pago

  Cenário: Abrir o detalhe
    Quando toco em Gastos Fixos no painel de janeiro
    Então vejo no cabeçalho janeiro de 2027, o gasto do mês de R$ 2.300,00 e o recomendado de R$ 2.500,00
    E vejo a lista com "Aluguel" e "Energia", da data mais antiga para a mais recente, cada um com data, descrição, valor e marcação de pago

  Cenário: Parcela na lista
    Dado que Gastos Fixos de janeiro também tem a parcela 2/48 do "Financiamento"
    Quando abro o detalhe de Gastos Fixos de janeiro
    Então vejo "Financiamento 2/48" na lista

  Cenário: Editar a partir da lista
    Quando toco em "Energia" na lista
    Então abro a edição do gasto (US-017)

  Cenário: Marcar como pago na lista
    Quando marco "Energia" como pago na lista
    Então "Energia" aparece como pago, sem eu sair do detalhe (US-016)

  Cenário: Categoria sem gastos no mês
    Dado que Gastos Variáveis de janeiro não tem gastos
    Quando abro o detalhe de Gastos Variáveis de janeiro
    Então vejo que não há gastos dessa categoria no mês
    E vejo a opção de registrar um

  Cenário: Registrar a partir do detalhe
    Quando toco em Adicionar no detalhe de Gastos Fixos de janeiro
    Então abro o registro de um gasto, com a categoria Gastos Fixos já escolhida (US-011)
```

## Observações

- O detalhe existe para Gastos Fixos, Gastos Variáveis e Gastos Avulsos. A Reserva Financeira não tem detalhe (descrição inicial, item 13).
- O botão Adicionar no detalhe foi decidido na validação de 2026-12-21, na [especificação de UX/UI](../../design/especificacao-de-ux.md).
