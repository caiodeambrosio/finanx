# US-001. Conhecer o objetivo e o método do app

- Épico: Boas-vindas
- Prioridade: Must
- Regras de negócio: RN-01
- Requisitos não funcionais: RNF-15, RNF-16, RNF-23

## História

Como pessoa que acabou de instalar o app, quero entender o que ele faz e como ele divide o salário para decidir se ele serve para mim.

## Critérios de aceite

```gherkin
Funcionalidade: Boas-vindas
  Como pessoa que acabou de instalar o app, quero entender o que ele faz e como ele divide o salário para decidir se ele serve para mim.

  Cenário: Primeiro acesso
    Dado que abro o app pela primeira vez neste aparelho
    Quando o app termina de carregar
    Então vejo as boas-vindas
    E elas explicam os dois objetivos do app: mostrar a saúde financeira até a reserva de 6 meses e controlar os gastos avulsos do mês

  Cenário: Explicação do método
    Dado que estou nas boas-vindas
    Quando avanço para a explicação do método
    Então vejo as quatro categorias, cada uma com o percentual recomendado e exemplos:
      | Categoria          | Recomendado | Exemplos                                  |
      | Gastos Fixos       | 50%         | aluguel, energia, financiamento, mercado  |
      | Gastos Variáveis   | 15%         | gasolina, academia, terapia, aulas        |
      | Gastos Avulsos     | 10%         | lanchonete, farmácia, material de obra    |
      | Reserva Financeira | 25%         | aplicação para a reserva de 6 meses       |
    E vejo que os percentuais são fixos

  Cenário: Fim das boas-vindas
    Dado que estou nas boas-vindas
    Quando chego ao fim delas ou toco em "Pular"
    Então vou para a criação de conta
    E posso escolher entrar numa conta que já existe

  Cenário: Acessos seguintes
    Dado que já passei pelas boas-vindas neste aparelho
    Quando abro o app de novo
    Então não vejo as boas-vindas
    E vou para o painel do mês atual, se estiver autenticado, ou para a entrada na conta, se não estiver
```

## Observações

- O texto e as ilustrações das boas-vindas são definidos na fase 3.
- Os exemplos de onde guardar a reserva são genéricos, sem citar produtos financeiros (RNF-23).
