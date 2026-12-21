# US-029. Informar o montante da reserva

- Épico: Lançamentos
- Prioridade: Must
- Regras de negócio: RN-02, RN-08, RN-18, RN-19
- Requisitos não funcionais: RNF-05, RNF-14

## História

Como usuário, quero informar quanto tenho na reserva, olhando o saldo da aplicação, para que a duração e a previsão da reserva usem o valor real.

## Critérios de aceite

```gherkin
Funcionalidade: Informar o montante da reserva
  Como usuário, quero informar quanto tenho na reserva, olhando o saldo da aplicação, para que a duração e a previsão da reserva usem o valor real.

  Contexto:
    Dado que hoje é 10/01/2027
    E que o montante da reserva informado no cadastro, em 20/12/2026, é R$ 10.000,00

  Cenário: Informar o montante do mês
    Quando informo o montante de R$ 11.300,00 com a data 10/01/2027
    Então o montante da reserva de janeiro de 2027 é R$ 11.300,00
    E o valor reservado de janeiro não muda

  Cenário: Mês sem montante informado
    Dado que não informei o montante em janeiro de 2027
    Quando abro o painel de janeiro de 2027
    Então vejo o montante da reserva de R$ 10.000,00, o da última atualização
    E vejo o aviso de que o montante não foi atualizado neste mês

  Cenário: Mais de uma atualização no mês
    Quando informo o montante de R$ 11.000,00 em 05/01/2027 e o de R$ 11.300,00 em 10/01/2027
    Então o montante da reserva de janeiro de 2027 é R$ 11.300,00

  Cenário: Meses futuros
    Dado que informei o montante de R$ 11.300,00 em 10/01/2027
    Quando abro o painel de março de 2027
    Então vejo o montante da reserva de R$ 11.300,00, o da última atualização

  Cenário: Montante zero
    Quando informo o montante de R$ 0,00
    Então a atualização é registrada
    E o montante da reserva de janeiro de 2027 é R$ 0,00

  Cenário: Montante negativo
    Quando informo o montante de -R$ 100,00
    Então a atualização não é registrada
    E vejo que o montante não pode ser negativo
```

## Observações

- O montante é informado pelo usuário e não é calculado a partir dos aportes. Por isso, ele já inclui os rendimentos e os resgates, que o app não controla. Foi decidido na validação de 2026-12-20.
- A descrição vem preenchida com "Montante da reserva", e o usuário pode mudá-la.
- Esta história substitui a US-015 (registrar um resgate da reserva), descartada na versão 1.0 da especificação.
