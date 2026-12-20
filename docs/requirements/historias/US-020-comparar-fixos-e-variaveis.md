# US-020. Comparar os gastos fixos e variáveis com o recomendado

- Épico: Painel do mês
- Prioridade: Must
- Regras de negócio: RN-07, RN-09, RN-14
- Requisitos não funcionais: RNF-03, RNF-14, RNF-15

## História

Como usuário, quero ver quanto gastei com gastos fixos e variáveis no mês, comparado ao recomendado, para saber em qual categoria preciso ajustar.

## Critérios de aceite

```gherkin
Funcionalidade: Gastos fixos e variáveis comparados ao recomendado
  Como usuário, quero ver quanto gastei com gastos fixos e variáveis no mês, comparado ao recomendado, para saber em qual categoria preciso ajustar.

  Contexto:
    Dado que o salário de janeiro de 2027 é R$ 5.000,00

  Cenário: Dentro do recomendado
    Dado que os gastos fixos de janeiro somam R$ 2.300,00, dos quais R$ 300,00 ainda não estão pagos
    Quando abro o painel de janeiro
    Então vejo Gastos Fixos com R$ 2.300,00 de R$ 2.500,00 recomendados
    E vejo que isso é 46% do salário, para 50% recomendados

  Cenário: Acima do recomendado
    Dado que os gastos variáveis de janeiro somam R$ 900,00
    Quando abro o painel de janeiro
    Então vejo Gastos Variáveis com R$ 900,00 de R$ 750,00 recomendados
    E vejo em destaque que o recomendado foi ultrapassado em R$ 150,00

  Cenário: Sem gastos na categoria
    Dado que janeiro não tem gastos variáveis
    Quando abro o painel de janeiro
    Então vejo Gastos Variáveis com R$ 0,00 de R$ 750,00 recomendados

  Cenário: Abrir o detalhe
    Quando toco em Gastos Fixos no painel de janeiro
    Então abro o detalhe de Gastos Fixos de janeiro (US-027)
```

## Observações

- A forma visual da comparação (barra, gráfico, totalizador) é definida na fase 3. Ela precisa de um texto com os valores para o leitor de tela (RNF-15).
