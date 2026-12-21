# US-006. Recuperar a senha

- Épico: Conta e perfil
- Prioridade: Must
- Regras de negócio: nenhuma
- Requisitos não funcionais: RNF-11, RNF-12

## História

Como usuário que esqueceu a senha, quero criar uma nova senha pelo meu e-mail para voltar a acessar meus dados.

## Critérios de aceite

```gherkin
Funcionalidade: Recuperar a senha
  Como usuário que esqueceu a senha, quero criar uma nova senha pelo meu e-mail para voltar a acessar meus dados.

  Cenário: Pedido de recuperação
    Quando peço a recuperação da senha para o e-mail "pessoa@exemplo.com"
    Então vejo a mensagem de que, se houver uma conta com esse e-mail, as instruções foram enviadas
    E, se a conta existir, recebo um e-mail com um link para criar uma nova senha

  Cenário: E-mail sem conta
    Quando peço a recuperação da senha para um e-mail que não tem conta
    Então vejo a mesma mensagem do pedido de recuperação
    E nenhum e-mail é enviado

  Cenário: Nova senha
    Dado que recebi o link de recuperação há menos de 1 hora
    Quando abro o link e crio uma nova senha de 8 caracteres
    Então consigo entrar com a nova senha
    E as sessões abertas em outros aparelhos são encerradas

  Cenário: Link expirado ou já usado
    Dado que recebi o link de recuperação há mais de 1 hora, ou que já o usei
    Quando abro o link
    Então não consigo criar uma nova senha
    E vejo a opção de pedir um novo link
```

## Observações

- A validade de 1 hora do link foi decidida na validação de 2026-12-20.
