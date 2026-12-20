# US-009. Excluir a conta

- Épico: Conta e perfil
- Prioridade: Must
- Regras de negócio: nenhuma
- Requisitos não funcionais: RNF-18, RNF-20, RNF-21

## História

Como usuário, quero excluir minha conta e todos os meus dados para deixar de usar o app sem que meus dados financeiros fiquem guardados.

## Critérios de aceite

```gherkin
Funcionalidade: Excluir a conta
  Como usuário, quero excluir minha conta e todos os meus dados para deixar de usar o app sem que meus dados financeiros fiquem guardados.

  Cenário: Pedido de exclusão
    Dado que estou autenticado
    Quando peço para excluir a conta
    Então o app explica que a conta e todos os lançamentos, salários e dados da reserva serão apagados para sempre
    E pede a minha senha para confirmar

  Cenário: Exclusão confirmada
    Dado que pedi para excluir a conta do e-mail "pessoa@exemplo.com"
    Quando confirmo com a senha certa
    Então a conta e todos os dados dela são apagados
    E vou para as boas-vindas
    E não consigo mais entrar com "pessoa@exemplo.com"
    E o e-mail "pessoa@exemplo.com" pode ser usado para criar uma nova conta

  Cenário: Senha errada
    Dado que pedi para excluir a conta
    Quando confirmo com a senha errada
    Então a conta não é excluída

  Cenário: Desistência
    Dado que pedi para excluir a conta
    Quando cancelo
    Então nada é apagado

  Cenário: Pedido sem o app instalado
    Dado que não tenho mais o app instalado
    Quando abro o link de exclusão de conta da página do app no Google Play
    Então encontro como pedir a exclusão da conta e dos dados sem instalar o app
```

## Observações

- A forma de pedir a exclusão pela web é decidida na fase 4. O RNF-21 traz os prazos de exclusão no banco e nos backups.
