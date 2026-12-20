# US-017. Editar um lançamento

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-04, RN-08, RN-10, RN-11, RN-14, RN-17, RN-18, RN-19
- Requisitos não funcionais: RNF-05, RNF-14, RNF-20

## História

Como usuário, quero corrigir um lançamento para que os indicadores fiquem certos.

## Critérios de aceite

```gherkin
Funcionalidade: Editar um lançamento
  Como usuário, quero corrigir um lançamento para que os indicadores fiquem certos.

  Cenário: Alterar o valor
    Dado que "Mercado", R$ 800,00, está em Gastos Fixos de janeiro de 2027
    Quando altero o valor para R$ 850,00
    Então o gasto fixo de janeiro aumenta R$ 50,00

  Cenário: Alterar a categoria
    Dado que "Academia", R$ 120,00, está em Gastos Fixos de janeiro de 2027
    Quando altero a categoria para Gastos Variáveis
    Então o gasto fixo de janeiro diminui R$ 120,00
    E o gasto variável de janeiro aumenta R$ 120,00

  Cenário: Alterar a data para outro mês
    Dado que "Farmácia" está em Gastos Avulsos de janeiro de 2027
    Quando altero a data para 03/02/2027
    Então o gasto sai de janeiro e entra em fevereiro de 2027

  Cenário: Alterar só uma parcela
    Dado que a compra "Geladeira" tem 10 parcelas de R$ 300,00
    Quando altero o valor da parcela 3/10 para R$ 280,00 e escolho "só esta parcela"
    Então só a parcela 3/10 passa a valer R$ 280,00

  Cenário: Alterar esta parcela e as seguintes
    Dado que a compra "Geladeira" tem 10 parcelas de R$ 300,00
    Quando altero a descrição da parcela 3/10 para "Geladeira da cozinha" e escolho "esta e as seguintes"
    Então as parcelas de 3/10 a 10/10 passam a se chamar "Geladeira da cozinha"
    E as parcelas 1/10 e 2/10 continuam como "Geladeira"

  Cenário: Alterar um aporte
    Dado que registrei um aporte de R$ 1.250,00 em janeiro de 2027
    Quando altero o valor do aporte para R$ 1.000,00
    Então o valor reservado de janeiro passa a ser R$ 1.000,00
    E o montante da reserva de janeiro e dos meses seguintes diminui R$ 250,00

  Cenário: Dados inválidos
    Quando deixo a descrição em branco, informo o valor R$ 0,00 ou uma data antes do primeiro mês
    Então o lançamento não é alterado
    E vejo o motivo
```

## Observações

- A categoria de um gasto só pode mudar entre Gastos Fixos, Gastos Variáveis e Gastos Avulsos. Para transformar um gasto em aporte, ou o contrário, o usuário exclui o lançamento e registra outro. Proposta, a validar.
- A categoria Reserva Financeira não tem tela de detalhe (descrição inicial, item 13). A fase 3 define onde o usuário encontra os aportes e os resgates para editá-los.
- O RN-19 também vale aqui: uma edição que deixe o montante da reserva negativo em algum mês não é aceita.
