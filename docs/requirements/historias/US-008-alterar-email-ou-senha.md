# US-008. Alterar o e-mail ou a senha

- Épico: Conta e perfil
- Prioridade: Should
- Regras de negócio: nenhuma
- Requisitos não funcionais: RNF-11, RNF-12, RNF-20

## História

Como usuário, quero trocar o e-mail ou a senha da conta para mantê-la segura e com um e-mail que eu ainda uso.

## Critérios de aceite

```gherkin
Funcionalidade: Alterar o e-mail ou a senha
  Como usuário, quero trocar o e-mail ou a senha da conta para mantê-la segura e com um e-mail que eu ainda uso.

  Cenário: Trocar a senha
    Dado que estou autenticado
    Quando informo a senha atual e uma nova senha de 8 caracteres
    Então a senha é trocada
    E as sessões abertas em outros aparelhos são encerradas

  Cenário: Senha atual errada
    Quando informo a senha atual errada
    Então nada é alterado
    E vejo que a senha atual está incorreta

  Cenário: Trocar o e-mail
    Dado que o e-mail da conta é "pessoa@exemplo.com"
    Quando informo o novo e-mail "nova@exemplo.com" e a senha atual
    Então passo a entrar com "nova@exemplo.com"
    E "pessoa@exemplo.com" recebe um aviso de que o e-mail da conta foi trocado

  Cenário: Novo e-mail que já tem conta
    Dado que já existe uma conta com o e-mail "nova@exemplo.com"
    Quando tento trocar o e-mail da minha conta para "nova@exemplo.com"
    Então o e-mail não é trocado
    E vejo que esse e-mail não pode ser usado
```
