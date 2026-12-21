# US-004. Informar o salário e a reserva atuais

- Épico: Conta e perfil
- Prioridade: Must
- Regras de negócio: RN-04, RN-05, RN-06, RN-18, RN-19
- Requisitos não funcionais: RNF-16, RNF-20, RNF-22

## História

Como usuário recém-cadastrado, quero informar meu salário líquido e quanto já tenho guardado para que o app calcule os valores recomendados e a situação da minha reserva.

## Critérios de aceite

```gherkin
Funcionalidade: Salário e reserva atuais
  Como usuário recém-cadastrado, quero informar meu salário líquido e quanto já tenho guardado para que o app calcule os valores recomendados e a situação da minha reserva.

  Cenário: Valores válidos
    Dado que criei a conta em 20/12/2026
    Quando informo o salário líquido de R$ 5.000,00 e a reserva atual de R$ 10.000,00
    Então dezembro de 2026 passa a ser o meu primeiro mês, com salário de R$ 5.000,00
    E o montante da reserva de dezembro de 2026 é R$ 10.000,00, registrado como a primeira atualização do montante, com a data 20/12/2026
    E vou para o painel de dezembro de 2026, sem lançamentos

  Cenário: Sem reserva
    Quando informo o salário de R$ 5.000,00 e a reserva atual de R$ 0,00
    Então o montante da reserva de dezembro de 2026 é R$ 0,00

  Cenário: Salário em branco
    Quando deixo o salário em branco
    Então não avanço
    E vejo que o salário é obrigatório

  Cenário: Valor negativo
    Quando informo uma reserva atual de -R$ 100,00
    Então não avanço
    E vejo que o valor não pode ser negativo

  Cenário: Etapa não concluída
    Dado que criei a conta, mas fechei o app antes de informar o salário
    Quando abro o app de novo
    Então volto para esta etapa

  Cenário: Corrigir a reserva informada no cadastro
    Dado que informei a reserva atual de R$ 10.000,00 no cadastro e nenhuma outra atualização do montante
    Quando edito essa atualização do montante para R$ 12.000,00
    Então o montante da reserva de dezembro de 2026 e dos meses seguintes passa a ser R$ 12.000,00
```

## Observações

- A reserva atual é a primeira atualização do montante (RN-18). Depois, o usuário informa o novo montante quando quiser (US-029).
- O salário informado aqui é o do primeiro mês. Os meses seguintes usam esse salário até o usuário mudá-lo (RN-06 e US-010).
