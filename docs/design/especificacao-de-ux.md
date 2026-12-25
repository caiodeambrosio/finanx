# Especificação de UX/UI

- Versão: 0.4
- Data: 2026-12-25
- Protótipo: HTML, CSS e JavaScript no repositório, publicados no GitHub Pages, em <https://caiodeambrosio.github.io/finanx/design/prototipo/>

Este documento é escrito ao longo da fase 3. Esta versão traz o contexto, os fluxos de usuário, as telas e a navegação, os wireframes e o protótipo navegável. As seções 4 a 6 (design system, acessibilidade e validação) entram com as próximas tarefas da fase.

## 1. Contexto

As telas são para as duas personas do [Documento de Visão](../product/visao.md#partes-interessadas-e-usuários): quem já controla o orçamento em planilha e quer fazer isso pelo celular, e quem quer começar a controlar os gastos e ainda não conhece um método.

Elas precisam resolver quatro situações:

- **Entender o método:** a pessoa descobre em poucos passos como o salário é dividido e decide se o app serve para ela.
- **Registrar na hora:** um gasto é registrado em menos de 15 segundos, a partir do painel do mês (RNF-01).
- **Decidir no dia a dia:** a resposta para "posso gastar isso hoje?" aparece ao abrir o app, sem tocar nem rolar a tela (RNF-02).
- **Planejar:** o usuário prepara os próximos meses e vê quando a reserva chega a 6 meses de gastos fixos.

Os termos seguem o [glossário](../glossary.md). As histórias e as regras citadas estão na [Especificação de Requisitos](../requirements/README.md).

## 2. Fluxos de usuário

São seis fluxos, que cobrem as histórias principais do MVP. Rever o método (US-002), sair da conta (US-007), alterar o e-mail ou a senha (US-008) e excluir a conta (US-009) são caminhos curtos: não têm diagrama aqui e aparecem no mapa de navegação.

Nos diagramas:

- as formas arredondadas nas pontas marcam o início e o fim do fluxo;
- os retângulos são telas, ou o que o app mostra nelas;
- os retângulos de cantos arredondados são ações do usuário;
- os losangos são decisões;
- o texto numa seta é o que o usuário toca, ou a resposta de uma decisão.

### Fluxo 1: Primeiro acesso (US-001, US-003 e US-004)

Da abertura do app ao primeiro painel, ainda sem lançamentos.

```mermaid
flowchart TD
    inicio(["Abre o app pela primeira vez neste aparelho"]) --> objetivos["Boas-vindas: os dois objetivos do app"]
    objetivos -- "Avançar" --> metodo["Boas-vindas: o método e as quatro categorias"]
    objetivos -- "Pular" --> criar["Criar conta"]
    metodo -- "Avançar ou Pular" --> criar
    criar -- "Já tenho conta" --> entrar(["Entrar: fluxo 2"])
    criar --> dados("Informa e-mail e senha e aceita os dois documentos")
    dados --> validos{"Dados válidos?"}
    validos -- "Não" --> erro["Mostra o erro no campo"]
    erro --> dados
    validos -- "Sim" --> existe{"E-mail já tem conta?"}
    existe -- "Sim" --> opcoes["Oferece entrar na conta ou recuperar a senha"]
    opcoes --> entrar
    existe -- "Não" --> salario["Salário e reserva atuais"]
    salario --> valores("Informa o salário líquido e a reserva atual")
    valores --> valoresValidos{"Valores válidos?"}
    valoresValidos -- "Não" --> erroValores["Mostra o erro no campo"]
    erroValores --> valores
    valoresValidos -- "Sim" --> painel(["Painel do mês atual, sem lançamentos"])
```

- Os dois documentos são a Política de Privacidade e os Termos de Uso (RNF-19).
- Quem não tem nada guardado informa a reserva atual de R$ 0,00.
- Quem fecha o app antes de informar o salário volta para essa etapa ao abri-lo de novo, como mostra o fluxo 2.

### Fluxo 2: Voltar ao app (US-005 e US-006)

Da abertura do app, depois das boas-vindas, ao painel do mês atual.

```mermaid
flowchart TD
    inicio(["Abre o app"]) --> sessao{"Sessão válida?"}
    sessao -- "Sim" --> etapa{"Já informou o salário e a reserva?"}
    etapa -- "Sim" --> painel(["Painel do mês atual"])
    etapa -- "Não" --> salario(["Salário e reserva atuais: fluxo 1"])
    sessao -- "Não" --> entrar["Entrar"]
    entrar -- "Criar conta" --> criar(["Criar conta: fluxo 1"])
    entrar --> dados("Informa e-mail e senha")
    dados --> bloqueio{"5 erros nos últimos 15 minutos?"}
    bloqueio -- "Sim" --> espera["Mostra quando pode tentar de novo"]
    espera --> entrar
    bloqueio -- "Não" --> corretos{"E-mail e senha corretos?"}
    corretos -- "Sim" --> etapa
    corretos -- "Não" --> erro["Avisa que o e-mail ou a senha estão incorretos"]
    erro --> entrar
    entrar -- "Esqueci a senha" --> recuperar["Recuperar a senha"]
    recuperar --> email("Informa o e-mail")
    email --> enviado["Avisa que, se houver uma conta, as instruções foram enviadas"]
    enviado --> link("Abre o link recebido por e-mail")
    link --> valido{"Link ainda vale?"}
    valido -- "Não" --> novoLink["Oferece pedir um novo link"]
    novoLink --> recuperar
    valido -- "Sim" --> novaSenha["Nova senha"]
    novaSenha -- "Salvar" --> entrar
```

- A sessão expira depois de 30 dias sem uso (RNF-12).
- O link de recuperação vale por 1 hora e só pode ser usado uma vez.
- Depois de criar a nova senha, o usuário entra com ela. As sessões abertas em outros aparelhos são encerradas.

### Fluxo 3: Registrar um lançamento (US-011 a US-014 e US-029)

Do botão Adicionar, no painel ou no detalhe da categoria, ao lançamento salvo. O formulário é um só, e a categoria define os campos.

```mermaid
flowchart TD
    painel(["Painel do mês ou detalhe da categoria"]) -- "Adicionar" --> novo["Novo lançamento, com a data sugerida"]
    novo --> categoria{"Qual categoria?"}
    categoria -- "Gastos Fixos, Variáveis ou Avulsos" --> gasto("Informa a descrição e o valor")
    gasto --> parcelada{"Compra parcelada?"}
    parcelada -- "Sim" --> parcelas("Informa o total de parcelas e a parcela inicial")
    parcelas --> pago("Confere a data e a marcação de pago")
    parcelada -- "Não" --> pago
    categoria -- "Reserva Financeira" --> tipo{"Aporte ou montante?"}
    tipo -- "Aporte" --> aporte("Informa quanto guardou")
    tipo -- "Montante" --> montante("Informa quanto há na reserva")
    aporte --> data("Confere a data e a descrição")
    montante --> data
    pago -- "Salvar" --> validos{"Dados válidos?"}
    data -- "Salvar" --> validos
    validos -- "Não" --> erro["Mostra o erro no campo e mantém o que foi preenchido"]
    erro --> novo
    validos -- "Sim" --> mes{"Data no mês selecionado?"}
    mes -- "Sim" --> fim(["Volta à tela de origem, com os indicadores atualizados"])
    mes -- "Não" --> outro(["Volta à tela de origem e avisa em que mês o lançamento entrou"])
```

- **Caminho mais curto:** Adicionar, categoria, descrição, valor e Salvar. A data e a marcação de pago já vêm preenchidas, para o registro caber nos 15 segundos do RNF-01.
- **Data sugerida:** hoje, no mês atual, ou o dia 1º, em outro mês.
- **Categoria:** já vem escolhida quando o formulário abre pelo detalhe da categoria ou por um convite ou aviso do painel (fluxo 4).
- **Marcação de pago:** vem marcada se a data for hoje ou anterior, e desmarcada se for futura (RN-12). Um gasto avulso não pago é um gasto avulso planejado (RN-13).
- **Compra parcelada:** o valor informado é o da parcela, e a parcela inicial vem preenchida com 1 (RN-11).
- **Aporte e montante:** a descrição vem preenchida, e não há marcação de pago.

### Fluxo 4: Acompanhar o mês (US-019 a US-027)

Do painel, que abre no mês atual, aos lançamentos de cada categoria.

```mermaid
flowchart TD
    inicio(["Abre o app, já autenticado"]) --> painel["Painel do mês, com o mês atual selecionado"]
    painel -- "Aba de outro mês" --> outroMes["Painel do mês escolhido, com todos os indicadores dele"]
    painel -- "Gastos Fixos, Variáveis ou Avulsos" --> temGastos{"Há gastos da categoria no mês?"}
    temGastos -- "Sim" --> detalhe["Detalhe da categoria: gasto do mês, recomendado e lista"]
    temGastos -- "Não" --> vazio["Detalhe da categoria sem gastos, com a opção de registrar um"]
    painel -- "Reserva Financeira" --> reserva["Lista dos aportes e das atualizações do montante, no próprio painel"]
    painel -- "Convite ou aviso" --> novo(["Novo lançamento: fluxo 3"])
    vazio -- "Registrar" --> novo
    detalhe -- "Um gasto da lista" --> editar(["Editar lançamento: fluxo 5"])
    reserva -- "Um item da lista" --> editar
```

O painel de outro mês tem os mesmos caminhos do painel do mês atual. Ao abrir, o painel mostra o gasto avulso comparado ao recomendado e o disponível por dia, sem nenhum toque (RNF-02).

Quando falta um dado, o app convida a registrá-lo, e o formulário abre com a categoria já escolhida:

| Situação | O que aparece | O formulário abre em |
| --- | --- | --- |
| Sem gastos fixos nos meses da média (US-022) | Um convite para registrar os gastos fixos, no lugar da duração e da previsão da reserva | Gastos Fixos |
| Mês sem aporte (US-023) | Um convite para registrar o aporte do mês, no lugar da previsão da reserva | Reserva Financeira, aporte |
| Montante não atualizado no mês (US-021) | Um aviso junto do montante da reserva | Reserva Financeira, montante |
| Categoria sem gastos no mês (US-027) | A opção de registrar um gasto, no detalhe da categoria | A categoria do detalhe |

### Fluxo 5: Manter os lançamentos (US-016 a US-018)

Da lista de lançamentos à correção, à exclusão ou à marcação de pago.

```mermaid
flowchart TD
    lista(["Detalhe da categoria ou lista da reserva"]) -- "Marcação de pago" --> marcado(["Atualiza o gasto, sem sair da lista"])
    lista -- "Um lançamento" --> editar["Editar lançamento"]
    editar -- "Salvar" --> validos{"Dados válidos?"}
    validos -- "Não" --> erro["Mostra o erro no campo"]
    erro --> editar
    validos -- "Sim" --> parcelaEdicao{"É uma parcela?"}
    parcelaEdicao -- "Sim" --> alcanceEdicao("Escolhe só esta parcela, ou esta e as seguintes")
    parcelaEdicao -- "Não" --> fim(["Volta à lista, com os indicadores atualizados"])
    alcanceEdicao --> fim
    editar -- "Excluir" --> parcelaExclusao{"É uma parcela?"}
    parcelaExclusao -- "Sim" --> alcanceExclusao("Escolhe só esta parcela, ou esta e as seguintes")
    parcelaExclusao -- "Não" --> confirmar["Confirmação, que diz o que será apagado"]
    alcanceExclusao --> confirmar
    confirmar -- "Cancelar" --> editar
    confirmar -- "Excluir" --> fim
```

- A marcação de pago só existe nos gastos. Os aportes e as atualizações do montante não a têm (RN-12).
- A categoria de um gasto só muda entre Gastos Fixos, Variáveis e Avulsos (US-017).
- Um lançamento que muda de mês ou de categoria sai da lista.
- Se um mês que não é o atual fica sem lançamentos, a aba dele deixa de aparecer (US-019), e o app volta ao painel do mês atual.

### Fluxo 6: Virar o mês (US-010, US-028 e US-029)

Do primeiro acesso num mês novo ao painel com as contas, o salário e o montante em dia. As três partes são independentes: o usuário faz só as que precisar, em qualquer ordem.

```mermaid
flowchart TD
    inicio(["Abre o app num mês novo"]) --> painel["Painel do mês atual, ainda sem as contas do mês"]
    painel -- "Aba do mês anterior" --> anterior["Painel do mês anterior"]
    painel -- "Atalho: replicar o mês anterior" --> confirmar
    anterior -- "Replicar" --> recorrentes{"Há gastos fixos ou variáveis, além de parcelas?"}
    recorrentes -- "Não" --> nada["Avisa que não há gastos para replicar"]
    nada --> anterior
    recorrentes -- "Sim" --> destino("Escolhe o mês destino: o atual ou um futuro")
    destino --> confirmar["Confirmação: quantos gastos serão apagados e quantos serão copiados"]
    confirmar -- "Cancelar" --> volta(["Volta à tela de origem, sem mudanças"])
    confirmar -- "Replicar" --> fim(["Painel do mês atualizado"])
    painel -- "Salário do mês" --> salario["Editar o salário do mês"]
    salario -- "Salvar" --> valido{"Valor válido?"}
    valido -- "Não" --> erro["Mostra o erro no campo"]
    erro --> salario
    valido -- "Sim" --> fim
    painel -- "Aviso do montante" --> montante["Novo lançamento, em Reserva Financeira, montante: fluxo 3"]
    montante -- "Salvar" --> fim
```

- **Replicar:** o app abre o painel do mês destino, para o usuário ajustar os valores que mudaram. As cópias chegam não pagas, e as parcelas não são copiadas nem apagadas (RN-24). Quem prefere se adiantar replica antes da virada, para um mês futuro.
- **Atalho:** o painel do mês atual ou de um mês futuro que ainda não tem gastos fixos nem variáveis, além de parcelas, mostra no topo um atalho para replicar o mês anterior, se ele tiver esses gastos. O atalho vai direto à confirmação, com a origem e o destino já escolhidos (US-028).
- **Salário:** a mudança vale para o mês selecionado e para os seguintes que não têm salário próprio (RN-06). Quem recebe o mesmo valor todo mês não precisa fazer nada.
- **Montante:** o usuário consulta o saldo da aplicação e informa o valor. Enquanto não informa, o painel usa o da última atualização.

## 3. Telas e navegação

O app tem duas áreas. Antes de entrar na conta, as telas seguem uma sequência, sem barra de abas. Depois de entrar, uma barra de abas, na parte de baixo, leva às duas telas principais: o Painel do mês e a Conta.

### Mapa de navegação

```mermaid
flowchart TD
    abrir(["Abre o app"])

    subgraph antes["Antes de entrar"]
        boas["Boas-vindas"]
        criar["Criar conta"]
        entrar["Entrar"]
        recuperar["Recuperar a senha"]
        nova["Nova senha"]
        inicial["Salário e reserva atuais"]
    end

    subgraph abaPainel["Aba Painel"]
        painel["Painel do mês"]
        metodo["Método"]
        detalhe["Detalhe da categoria"]
        lancamento["Lançamento: novo ou edição"]
        salario["Editar o salário"]
        replicar["Replicar"]
    end

    subgraph abaConta["Aba Conta"]
        conta["Conta"]
        email["Alterar o e-mail"]
        senha["Alterar a senha"]
        excluir["Excluir a conta"]
    end

    documentos["Política de Privacidade e Termos de Uso"]

    abrir -- "Primeira vez no aparelho" --> boas
    abrir -- "Sem sessão" --> entrar
    abrir -- "Cadastro sem salário" --> inicial
    abrir -- "Com sessão" --> painel
    boas -- "Fim ou Pular" --> criar
    criar -- "Já tenho conta" --> entrar
    entrar -- "Criar conta" --> criar
    criar -- "Documentos" --> documentos
    criar -- "Conta criada" --> inicial
    entrar -- "Esqueci a senha" --> recuperar
    recuperar -. "Link recebido por e-mail" .-> nova
    nova -- "Nova senha salva" --> entrar
    entrar -- "Cadastro sem salário" --> inicial
    entrar -- "Entrou" --> painel
    inicial -- "Valores salvos" --> painel
    painel -- "Ajuda" --> metodo
    painel -- "Gastos Fixos, Variáveis ou Avulsos" --> detalhe
    painel -- "Adicionar, convite, aviso ou item da reserva" --> lancamento
    detalhe -- "Adicionar ou um gasto da lista" --> lancamento
    painel -- "Salário do mês" --> salario
    painel -- "Replicar" --> replicar
    painel <-- "Barra de abas" --> conta
    conta --> email
    conta --> senha
    conta -- "Documentos" --> documentos
    conta -- "Sair" --> entrar
    conta --> excluir
    excluir -- "Conta excluída" --> boas
```

- O texto numa seta é o que o usuário toca, ou a situação que leva à tela.
- As setas de volta (fechar, cancelar ou salvar) não aparecem: elas levam à tela anterior, a não ser onde os fluxos da seção 2 dizem outra coisa.
- A linha tracejada passa por fora do app: o link de recuperação chega por e-mail.
- A barra de abas aparece no Painel do mês, no Detalhe da categoria e na Conta. As outras telas da área logada abrem por cima dela.

### Inventário de telas

Toda tela que busca ou envia dados tem também os estados carregando, erro com a opção de tentar de novo e sem conexão. Eles não se repetem na tabela. O link do protótipo abre a tela já no cenário que a mostra.

| Tela | Objetivo | Histórias | Estados previstos | Link no protótipo |
| --- | --- | --- | --- | --- |
| Boas-vindas | Apresentar os dois objetivos do app e o método, em dois passos | US-001 | Passo dos objetivos e passo do método | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/boas-vindas/1?cenario=primeiro-acesso) |
| Criar conta | Criar a conta com e-mail e senha, com o aceite da Política de Privacidade e dos Termos de Uso | US-003 | Preenchendo, erro no campo, sem o aceite dos documentos, e-mail que já tem conta | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/criar-conta?cenario=primeiro-acesso) |
| Entrar | Entrar na conta com e-mail e senha | US-005 | Preenchendo, e-mail ou senha incorretos, tentativas bloqueadas | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/entrar?cenario=primeiro-acesso) |
| Recuperar a senha | Pedir o link para criar uma nova senha | US-006 | Preenchendo, instruções enviadas | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/recuperar-senha?cenario=primeiro-acesso) |
| Nova senha | Criar a nova senha, a partir do link recebido por e-mail | US-006 | Preenchendo, erro no campo, link expirado ou já usado | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/nova-senha?cenario=primeiro-acesso) |
| Salário e reserva atuais | Informar o salário do primeiro mês e quanto já está guardado | US-004 | Preenchendo, erro no campo | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/salario-e-reserva?cenario=cadastro) |
| Painel do mês | Mostrar os indicadores do mês selecionado e levar às ações do mês | US-019 a US-026 | Mês atual, futuro ou que já terminou; mês sem lançamentos; recomendado ultrapassado; convites e avisos do fluxo 4; lista da reserva aberta | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/painel/2027-01?cenario=meio-do-mes) |
| Método | Rever as quatro categorias, com os percentuais e os exemplos | US-002 | Um só, com o mesmo conteúdo do passo do método das boas-vindas | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/metodo?cenario=meio-do-mes) |
| Detalhe da categoria | Mostrar o gasto do mês de uma categoria, o recomendado e a lista dos gastos | US-016, US-027 | Com gastos, com gastos não pagos, sem gastos | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/detalhe/fixos/2027-01?cenario=meio-do-mes) |
| Lançamento | Registrar ou editar um lançamento, com os campos definidos pela categoria | US-011 a US-014, US-017, US-018, US-029 | Novo ou edição; gasto, compra parcelada, aporte ou montante; erro no campo; escolha entre só esta parcela ou esta e as seguintes; confirmação da exclusão | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/lancamento/novo?mes=2027-01&cenario=meio-do-mes) |
| Editar o salário | Alterar o salário do mês selecionado | US-010 | Preenchendo, erro no campo | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/painel/2027-01?abrir=salario&cenario=meio-do-mes) |
| Replicar | Escolher o mês destino e confirmar o que será apagado e copiado | US-028 | Escolha do destino, confirmação, sem gastos para replicar | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/painel/2027-01?abrir=replicar&cenario=meio-do-mes) |
| Conta | Reunir as opções da conta e os documentos | US-007 a US-009 | Padrão; aviso de mudanças não enviadas ao sair, se o uso sem internet entrar no MVP | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/conta?cenario=meio-do-mes) |
| Alterar o e-mail | Trocar o e-mail da conta, com a senha atual | US-008 | Preenchendo, senha atual incorreta, e-mail que não pode ser usado | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/conta/email?cenario=meio-do-mes) |
| Alterar a senha | Trocar a senha, com a senha atual | US-008 | Preenchendo, senha atual incorreta, erro no campo | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/conta/senha?cenario=meio-do-mes) |
| Excluir a conta | Explicar o que será apagado e confirmar com a senha | US-009 | Explicação, senha incorreta | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/conta/excluir?cenario=meio-do-mes) |
| Política de Privacidade e Termos de Uso | Mostrar os documentos aceitos no cadastro | RNF-19 | Um para cada documento | [Abrir](https://caiodeambrosio.github.io/finanx/design/prototipo/#/documentos/privacidade) |

### Wireframes

Os wireframes estão na pasta [`wireframes/`](wireframes/README.md): 28 telas em SVG, uma para cada tela do inventário e para cada estado que muda a estrutura, como os do painel. São telas em tons de cinza, no tamanho de um celular de 6,1 polegadas (390 × 844 pt), para discutir a estrutura. Cores, tipografia e textos definitivos ficam para o protótipo e o design system.

- **Ferramenta:** SVG no próprio repositório, para os wireframes passarem pela mesma revisão dos documentos.
- **Painel:** os cartões seguem a ordem Gastos Avulsos, Gastos Fixos, Gastos Variáveis e Reserva Financeira, e o botão Replicar fica no fim. O cartão de Gastos Avulsos termina a 428 pt do topo no mês atual, e a 548 pt no mês ainda sem contas, antes do limite de 761 pt que a barra de abas deixa livre (RNF-02).
- **Valor ultrapassado nos avulsos:** aparece uma vez, no aviso junto da barra. Num mês que já terminou ou num mês futuro, a projeção é o próprio gasto do mês (RN-16), e a tendência diz só se o mês fecha dentro ou fora do recomendado, sem repetir o valor ultrapassado.
- **Adicionar:** um botão flutuante, no canto de baixo, acima da barra de abas, no painel e no detalhe da categoria.
- **Formulário de lançamento:** abre com o valor em foco e o teclado numérico. A categoria vem logo abaixo, e a data e a marcação de pago já vêm preenchidas (RNF-01).
- **Valores:** fictícios, tirados dos exemplos das regras de negócio.

### Protótipo

O protótipo navegável está em <https://caiodeambrosio.github.io/finanx/design/prototipo/>, e o código, na pasta [`prototipo/`](prototipo/README.md). Ele tem todas as telas do inventário, com cores, tipografia, os textos das telas e a ilustração das boas-vindas, e segue a estrutura dos wireframes. Os indicadores são calculados pelas regras de negócio, e os números batem com os exemplos das histórias.

- **Ferramenta:** HTML, CSS e JavaScript no próprio repositório, sem dependências, publicados no GitHub Pages a partir da pasta `docs/` da `main`. O arquivo `docs/.nojekyll` faz o GitHub servir os arquivos como estão. O guia prevê o protótipo fora do repositório. Aqui ele fica no repositório, como os wireframes, para passar pela mesma revisão dos documentos e abrir no celular por um link.
- **Como usar:** no computador, o protótipo aparece numa moldura de celular de 6,1 polegadas, com um painel ao lado para trocar de cenário e abrir cada tela. No celular, ele ocupa a tela toda. A coluna "Link no protótipo" do inventário abre cada tela já no cenário que a mostra.
- **Cenários:** são quatro, com os dados fictícios dos exemplos das regras de negócio: 10 de janeiro de 2027, no meio do mês; 1º de fevereiro de 2027, na virada do mês; o primeiro acesso, sem conta; e o cadastro interrompido antes do salário. As mudanças ficam só na aba do navegador.
- **Identidade visual:** só o modo claro, com a cor principal azul-petróleo e a fonte do sistema (SF Pro no iOS e Roboto no Android). Os textos têm contraste de pelo menos 4,5:1 com o fundo, e as barras, de pelo menos 3:1. Os tokens e os componentes entram na seção 4, com o design system.
- **Respostas simuladas:** o protótipo não tem servidor. Qualquer senha com 8 caracteres ou mais é aceita como a certa, e uma mais curta simula a senha errada. O e-mail pessoa@exemplo.com simula a conta que já existe, e outra@exemplo.com, o e-mail que não pode ser usado na troca. O link de recuperação da senha abre pelo painel de revisão.
- **Tela sem rolar (RNF-02):** o cartão de Gastos Avulsos termina a 464 pt do topo no mês atual, e a 595 pt no mês ainda sem contas, antes do limite de 761 pt.

## 7. Decisões e pendências

### Decisões do responsável pelo produto

Decididas nas validações de 2026-12-21, no desenho dos fluxos e do mapa de navegação, de 2026-12-22 e 2026-12-24, nos wireframes, e de 2026-12-25, no protótipo.

| Tema | Decisão | Motivo | Onde está |
| --- | --- | --- | --- |
| Mês destino do replicar | Aceita também o mês atual, e não só os futuros | Quem abre o app no começo do mês, com o painel vazio, ainda consegue trazer as contas do mês anterior | Fluxo 6, RN-24, US-028 |
| Aportes e atualizações do montante | Aparecem numa lista no próprio painel, aberta ao tocar em Reserva Financeira | A Reserva Financeira não tem tela de detalhe (descrição inicial, item 13), e são poucos lançamentos por mês | Fluxos 4 e 5, US-017, US-021 |
| Salário do mês | É mostrado e alterado no painel do mês | Fica claro qual mês está sendo alterado | Fluxo 6, US-010 |
| Registro de um lançamento | Um formulário só, em que a categoria define os campos | Um toque a menos em cada gasto, por causa dos 15 segundos do RNF-01 | Fluxo 3 |
| Navegação principal | Uma barra de abas, com Painel e Conta | A conta fica sempre à vista. A barra tira altura do painel, que ainda precisa mostrar os indicadores de avulsos sem rolar (RNF-02) | Seção 3 |
| Explicação do método | Abre por um ícone de ajuda no painel do mês | Fica à mão de quem acompanha o mês, e fechar volta ao painel, como no cenário da US-002 | Seção 3, US-002 |
| Adicionar no detalhe da categoria | O botão aparece também no detalhe, e o formulário abre com a categoria escolhida | Quem confere a lista registra a conta que falta sem voltar ao painel | Fluxo 3, seção 3, US-027 |
| Ordem do painel | Gastos Avulsos, Gastos Fixos, Gastos Variáveis e Reserva Financeira | A resposta para "posso gastar isso hoje?" fica no topo, com folga para o RNF-02 mesmo com uma fonte maior | Wireframes |
| Mês ainda sem contas | Um cartão no topo do painel, com um atalho para replicar o mês anterior | O usuário traz as contas do mês sem precisar saber que o replicar parte do mês anterior | Fluxo 6, wireframes, US-028 |
| Botão Adicionar | Botão flutuante, no painel e no detalhe da categoria | Aparece só onde se registra e fica ao alcance do polegar | Wireframes |
| Botão Replicar | No fim do painel, com texto | É usado uma vez por mês e apaga dados: não precisa disputar espaço com os indicadores | Wireframes |
| Valor ultrapassado nos avulsos | Aparece só no aviso junto da barra. A tendência não o repete quando a projeção é o próprio gasto do mês | A mesma informação aparecia duas vezes no cartão, de formas diferentes | Wireframes |
| Ferramenta do protótipo | HTML, CSS e JavaScript no repositório, publicados no GitHub Pages a partir da pasta `docs/` | Passa pela mesma revisão dos documentos, abre no celular por um link e não antecipa a escolha da stack, que é da fase 4 | Seção 3 |
| Acabamento do protótipo | Alta fidelidade, com cores, tipografia e os textos das telas | Quem não é técnico avalia melhor uma tela que já parece o app. Os tokens do design system saem do protótipo validado | Seção 3 |
| Cor principal | Azul-petróleo | Não se confunde com o verde de "dentro do recomendado" nem com o vermelho e o âmbar dos avisos, que são a informação central do painel | Seção 3 |
| Modo escuro | O protótipo e o MVP têm só o modo claro | Nenhum requisito pede o modo escuro, e ele pode entrar depois do MVP sem mudar a estrutura das telas | Seção 3 |
| Fonte | A fonte do sistema: SF Pro no iOS e Roboto no Android | O app parece nativo em cada plataforma, acompanha o tamanho de fonte escolhido no sistema (RNF-15) e não exige licença | Seção 3 |
| Mensagem de confirmação | Uma mensagem curta, na parte de baixo da tela, depois de salvar, excluir ou replicar | O usuário tem certeza de que a ação deu certo, e o leitor de tela anuncia a mensagem | Protótipo |
| Situação dos gastos avulsos | A lista mostra "Feito" ou "Planejado", no lugar de "Pago" ou "Não pago" | Usa os termos do glossário e do cartão do painel, que separam o que foi gasto do que ainda vai ser (RN-13) | Protótipo |

### Comportamentos definidos nos fluxos, no mapa e nos wireframes

As histórias não diziam para onde o app vai em alguns pontos. Os fluxos, o mapa e os wireframes definem que:

- depois de salvar um lançamento com data em outro mês, o mês selecionado continua o mesmo, e o app avisa em que mês o lançamento entrou (fluxo 3);
- a exclusão fica na tela de edição, e não na lista (fluxo 5);
- quando a aba do mês selecionado deixa de existir, o app volta ao painel do mês atual (fluxo 5);
- depois de replicar, o app abre o painel do mês destino (fluxo 6);
- a barra de abas aparece no painel, no detalhe da categoria e na conta, e as outras telas da área logada abrem por cima dela (seção 3);
- o formulário de lançamento abre com o valor em foco e o teclado numérico (wireframes).

### Pendências

- **Fase 4:** se o aviso de e-mail que já tem conta, no fluxo 1, é trocado por uma mensagem enviada ao e-mail (US-003).
- **Fase 4:** onde abre o link de recuperação de senha do fluxo 2, no app ou no navegador.
- **Fase 4:** o que muda nos fluxos sem conexão, se o uso sem internet entrar no MVP (RNF-05).

## Histórico de versões

| Data | Versão | Descrição |
| --- | --- | --- |
| 2026-12-21 | 0.1 | Criação do documento, com o contexto e os fluxos de usuário |
| 2026-12-21 | 0.2 | Mapa de navegação e inventário de telas. O botão Adicionar aparece também no detalhe da categoria (fluxo 3) |
| 2026-12-24 | 0.3 | Wireframes. O fluxo 6 ganha o atalho para replicar o mês anterior |
| 2026-12-25 | 0.4 | Protótipo navegável, com a ferramenta, o link e um link por tela no inventário |
