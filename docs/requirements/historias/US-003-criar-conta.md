# US-003. Criar a conta

- Épico: Conta e perfil
- Prioridade: Must
- Regras de negócio: nenhuma
- Requisitos não funcionais: RNF-10, RNF-11, RNF-19, RNF-22

## História

Como pessoa que quer usar o Finanx, quero criar uma conta com e-mail e senha para guardar meus dados e acessá-los de qualquer aparelho.

## Critérios de aceite

```gherkin
Funcionalidade: Criar a conta
  Como pessoa que quer usar o Finanx, quero criar uma conta com e-mail e senha para guardar meus dados e acessá-los de qualquer aparelho.

  Cenário: Dados válidos
    Dado que estou na criação de conta
    Quando informo o e-mail "pessoa@exemplo.com" e uma senha de 8 caracteres
    E aceito a Política de Privacidade e os Termos de Uso
    Então a conta é criada
    E vou para a etapa do salário e da reserva atuais (US-004)

  Cenário: E-mail que já tem conta
    Dado que já existe uma conta com o e-mail "pessoa@exemplo.com"
    Quando tento criar outra conta com esse e-mail
    Então a conta não é criada
    E vejo as opções de entrar na conta ou recuperar a senha

  Cenário: Senha curta
    Quando informo uma senha de 7 caracteres
    Então a conta não é criada
    E vejo que a senha precisa ter pelo menos 8 caracteres

  Cenário: E-mail inválido
    Quando informo o e-mail "pessoa@"
    Então a conta não é criada
    E vejo que o e-mail é inválido

  Cenário: Sem aceite dos documentos
    Quando informo e-mail e senha válidos sem aceitar a Política de Privacidade e os Termos de Uso
    Então a conta não é criada
    E vejo que é preciso aceitar os dois documentos para continuar
```

## Observações

- O app não pede nome, CPF nem telefone (RNF-22).
- Ficam para a estratégia de autenticação da fase 4: se o cadastro exige a confirmação do e-mail, e se o aviso de e-mail que já tem conta deve ser trocado por uma mensagem enviada ao e-mail, para não revelar quem tem conta no app (risco de enumeração de contas, apontado pelo OWASP).
