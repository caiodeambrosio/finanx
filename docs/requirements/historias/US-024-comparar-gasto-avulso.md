# US-024. Comparar o gasto avulso do mês com o recomendado

- Épico: Painel do mês
- Prioridade: Must
- Regras de negócio: RN-07, RN-13, RN-14
- Requisitos não funcionais: RNF-02, RNF-03, RNF-14, RNF-15

## História

Como usuário, quero ver quanto já gastei e quanto planejo gastar com avulsos no mês, comparado ao recomendado, para controlar os gastos que não se repetem.

## Critérios de aceite

```gherkin
Funcionalidade: Gasto avulso comparado ao recomendado
  Como usuário, quero ver quanto já gastei e quanto planejo gastar com avulsos no mês, comparado ao recomendado, para controlar os gastos que não se repetem.

  Contexto:
    Dado que o salário de janeiro de 2027 é R$ 5.000,00

  Cenário: Feitos e planejados
    Dado que janeiro tem R$ 150,00 de gastos avulsos feitos e R$ 130,00 de planejados
    Quando abro o painel de janeiro
    Então vejo Gastos Avulsos com R$ 280,00 de R$ 500,00 recomendados
    E vejo separados os R$ 150,00 feitos e os R$ 130,00 planejados

  Cenário: Acima do recomendado
    Dado que janeiro tem R$ 450,00 de gastos avulsos feitos e R$ 130,00 de planejados
    Quando abro o painel de janeiro
    Então vejo Gastos Avulsos com R$ 580,00 de R$ 500,00 recomendados
    E vejo em destaque que o recomendado foi ultrapassado em R$ 80,00

  Cenário: Visível ao abrir o app
    Dado que hoje é 10/01/2027 e estou autenticado
    Quando abro o app
    Então vejo o indicador de Gastos Avulsos de janeiro sem nenhum toque

  Cenário: Abrir o detalhe
    Quando toco em Gastos Avulsos no painel de janeiro
    Então abro o detalhe de Gastos Avulsos de janeiro (US-027)
```
