# US-005. Entrar na conta

- Épico: Conta e perfil
- Prioridade: Must
- Regras de negócio: nenhuma
- Requisitos não funcionais: RNF-06, RNF-10, RNF-11, RNF-12

## História

Como usuário, quero entrar na minha conta com e-mail e senha para ver meus dados em qualquer aparelho.

## Critérios de aceite

```gherkin
Funcionalidade: Entrar na conta
  Como usuário, quero entrar na minha conta com e-mail e senha para ver meus dados em qualquer aparelho.

  Cenário: E-mail e senha corretos
    Dado que tenho uma conta com o e-mail "pessoa@exemplo.com"
    Quando entro com esse e-mail e a senha certa
    Então vou para o painel do mês atual, com os meus lançamentos

  Cenário: Outro aparelho
    Dado que registrei lançamentos num celular
    Quando entro na mesma conta em outro celular
    Então vejo os mesmos lançamentos, salários e reserva inicial

  Cenário: E-mail ou senha incorretos
    Quando entro com a senha errada
    Então não entro na conta
    E vejo que o e-mail ou a senha estão incorretos, sem dizer qual dos dois

  Cenário: Muitas tentativas erradas
    Dado que errei a senha da conta 5 vezes nos últimos 15 minutos
    Quando tento entrar de novo, mesmo com a senha certa
    Então não entro na conta
    E vejo quando posso tentar de novo

  Cenário: Sessão mantida
    Dado que entrei na conta
    Quando fecho o app e o abro de novo 10 dias depois
    Então continuo autenticado

  Cenário: Sessão expirada
    Dado que entrei na conta e fiquei 31 dias sem abrir o app
    Quando abro o app
    Então preciso entrar de novo
```
