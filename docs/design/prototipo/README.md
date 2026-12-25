# Protótipo navegável

Protótipo do MVP do Finanx, com todas as telas do [inventário](../especificacao-de-ux.md#inventário-de-telas), a identidade visual e os textos das telas. Os indicadores são calculados pelas [regras de negócio](../../requirements/regras-de-negocio.md), e os números batem com os exemplos das histórias. As decisões e o contexto estão na [especificação de UX/UI](../especificacao-de-ux.md#protótipo).

- **Link:** <https://caiodeambrosio.github.io/finanx/design/prototipo/>
- **No computador:** o protótipo aparece numa moldura de celular de 6,1 polegadas (390 × 844 pt), com um painel ao lado para trocar de cenário e abrir cada tela.
- **No celular:** o protótipo ocupa a tela toda. No iPhone, a opção "Adicionar à Tela de Início" do Safari abre o protótipo sem a barra do navegador.
- **Sem internet:** abra o arquivo `index.html` no navegador.

## Cenários

Os dados são fictícios e vêm dos exemplos das regras de negócio: o primeiro mês é dezembro de 2026, e o salário é de R$ 5.000,00. As mudanças ficam só na aba do navegador, e o botão "Reiniciar o cenário" as desfaz.

| Cenário | Hoje | O que mostra |
| --- | --- | --- |
| 10 de janeiro de 2027 | 10/01/2027 | Uso no meio do mês, com lançamentos em dezembro, janeiro e março. É o cenário inicial |
| 1º de fevereiro de 2027 | 01/02/2027 | O mês novo ainda sem as contas, com o atalho para replicar janeiro |
| Primeiro acesso | 10/01/2027 | O app recém-instalado, a partir das boas-vindas |
| Cadastro sem o salário | 10/01/2027 | A conta criada, com o app fechado antes do salário e da reserva |

## Como simular

O protótipo não tem servidor, então algumas respostas são simuladas:

- **Entrar:** com pessoa@exemplo.com e qualquer senha de 8 caracteres ou mais. Uma senha mais curta simula a senha errada, e 5 erros bloqueiam as tentativas.
- **Criar conta:** pessoa@exemplo.com simula um e-mail que já tem conta.
- **Alterar o e-mail:** outra@exemplo.com simula um e-mail que não pode ser usado.
- **Senha atual:** nas telas da conta, uma senha com menos de 8 caracteres simula a senha errada.
- **Link de recuperação da senha:** abre pelo painel de revisão, que tem também o link expirado.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | A página, com a moldura do celular e o painel de revisão |
| `estilos.css` | Cores, tipografia, espaçamentos e componentes |
| `regras.js` | Os cálculos das regras de negócio, em centavos inteiros |
| `dados.js` | Os cenários e os dados fictícios |
| `app.js` | As telas, a navegação e as interações |

É código de protótipo, sem dependências nem etapa de build, feito para validar as telas. Ele não tem os cuidados do código do app, como testes automatizados e acesso a dados.
