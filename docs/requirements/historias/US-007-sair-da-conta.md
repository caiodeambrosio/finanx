# US-007. Sair da conta

- Épico: Conta e perfil
- Prioridade: Must
- Regras de negócio: nenhuma
- Requisitos não funcionais: RNF-05, RNF-12

## História

Como usuário, quero sair da minha conta para que outra pessoa com o meu celular não veja meus dados.

## Critérios de aceite

```gherkin
Funcionalidade: Sair da conta
  Como usuário, quero sair da minha conta para que outra pessoa com o meu celular não veja meus dados.

  Cenário: Sair
    Dado que estou autenticado
    Quando peço para sair da conta
    Então vou para a entrada na conta
    E os meus dados não ficam mais visíveis no aparelho
    E a sessão deixa de valer também no servidor

  Cenário: Abrir o app depois de sair
    Dado que saí da conta
    Quando abro o app
    Então preciso entrar de novo para ver os meus dados

  Cenário: Mudanças ainda não enviadas
    Dado que tenho lançamentos registrados sem conexão e ainda não enviados
    Quando peço para sair da conta
    Então o app avisa que essas mudanças serão perdidas
    E só sai se eu confirmar
```

## Observações

- O cenário das mudanças não enviadas só vale se o uso sem internet (RNF-05, Should) for implementado.
