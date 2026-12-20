# Especificação de Requisitos

- Versão: 0.1
- Data: 2026-12-20

Este é o índice da Especificação de Requisitos do Finanx. Ele lista os épicos e as histórias, com a prioridade de cada uma. O andamento das histórias fica no quadro de tarefas, e não aqui.

## Documentos desta especificação

- Documento de Visão: [`docs/product/visao.md`](../product/visao.md)
- Regras de negócio: [`regras-de-negocio.md`](regras-de-negocio.md)
- Requisitos não funcionais: [`requisitos-nao-funcionais.md`](requisitos-nao-funcionais.md)
- Glossário: [`docs/glossary.md`](../glossary.md)
- Histórias: pasta [`historias/`](historias/)

## Levantamento

O levantamento foi feito em 2026-12-20, a partir de três fontes:

- a [descrição inicial do app](../product/descricao-inicial.md) e o [Documento de Visão](../product/visao.md), versão 1.0;
- a planilha que o responsável pelo produto usa hoje, da qual foram analisadas só a estrutura e as fórmulas, sem copiar nenhum valor;
- uma entrevista com o responsável pelo produto, para as dúvidas que a descrição e a planilha não resolviam.

### O que a planilha mostra

| Na planilha | No Finanx |
| --- | --- |
| Uma aba por mês, criada copiando a aba anterior | Uma aba por mês no painel (US-019), e o replicar no lugar da cópia da aba (US-028) |
| Cada lançamento tem descrição, dia de vencimento, valor, categoria e a coluna PAGO | Data completa no lugar do dia de vencimento (RN-08) e marcação de pago em todos os gastos (US-016) |
| As categorias são Fixo, Variável, Reserva e Educação. Não há categoria de gastos avulsos: eles ficam numa lista de gastos previstos do mês, somada como um único gasto variável | As quatro categorias do método (RN-01), com os gastos avulsos numa categoria própria, separados em feitos e planejados (US-012 e US-024). Cursos e aulas entram em Gastos Variáveis, como na descrição inicial |
| Uma tabela compara, em cada categoria, o percentual e o valor ideais com os reais, sobre o pagamento do mês | O painel do mês (US-020, US-021 e US-024) |
| As parcelas aparecem no texto da descrição, como "3/10" | A compra parcelada (US-013) |
| Algumas contas da casa são divididas entre pessoas | Contas compartilhadas estão fora do escopo da visão. O usuário registra só a parte dele |
| Há um controle da fatura do cartão de crédito: limite usado, fatura atual e meta da fatura | Fica fora do MVP. As compras no cartão contam no mês da compra (RN-08) |
| Não há cálculo do gasto avulso diário, da tendência do mês, da duração da reserva nem da previsão da reserva | As fórmulas foram decididas na entrevista (RN-15, RN-16 e RN-23) ou vêm da descrição inicial (RN-21) |

### Decisões da entrevista

| Tema | Decisão | Onde está |
| --- | --- | --- |
| Login | Só com e-mail e senha | US-003, US-005, RNF-11 |
| Uso sem internet | Desejável (Should): o MVP pode ser publicado exigindo internet | RNF-05 |
| Gasto avulso feito ou planejado | Definido pela marcação de pago, que só o usuário altera, e não pela data | RN-12, RN-13 |
| Marcação de pago | Vale para todos os gastos, como checklist das contas do mês. É um acréscimo ao escopo, registrado na versão 1.1 do Documento de Visão | US-016 |
| Gasto avulso diário | Disponível por dia = (recomendado − feitos − planejados) ÷ dias que faltam, comparado ao recomendado diário | RN-15, US-025 |
| Tendência do mês | Projeção pelo ritmo dos gastos avulsos feitos, mais os planejados | RN-16, US-026 |
| Previsão da reserva | Usa o aporte do mês selecionado, como no "neste cenário" da descrição inicial | RN-23, US-023 |

### Propostas desta versão, a validar

Os pontos abaixo não foram discutidos na entrevista. Eles foram propostos nesta versão e são validados pelo responsável pelo produto na aprovação da especificação:

- RN-03: o mês é o do calendário, no fuso do aparelho.
- RN-06: um mês sem salário próprio usa o do mês anterior.
- RN-09: arredondamento para o centavo mais próximo, com a metade subindo.
- RN-10: limites do valor (até R$ 9.999.999,99) e da descrição (até 60 caracteres).
- RN-11: compra parcelada informada pelo valor da parcela, com a parcela inicial.
- RN-12: a marcação de pago vem preenchida pela data, no registro.
- RN-15: disponível negativo vira zero, e o mês que já terminou mostra a média diária.
- RN-17: os resgates não são descontados do valor reservado.
- RN-19: o montante da reserva nunca fica negativo.
- RN-20: a média do gasto fixo inclui o próprio mês.
- RN-21: duração da reserva com uma casa decimal, sem arredondar para cima.
- RN-24: o replicar não apaga nem copia parcelas, e as cópias chegam não pagas.
- US-006: o link de recuperação de senha vale por 1 hora.
- US-017: a categoria de um gasto não pode virar Reserva Financeira, nem o contrário.
- As prioridades MoSCoW das histórias.

## Épicos e histórias

Os épicos seguem a seção "Dentro do escopo" do Documento de Visão.

### Épico: Boas-vindas

| ID | História | Prioridade |
| --- | --- | --- |
| [US-001](historias/US-001-conhecer-o-metodo.md) | Como pessoa que acabou de instalar o app, quero entender o que ele faz e como ele divide o salário para decidir se ele serve para mim | Must |
| [US-002](historias/US-002-rever-o-metodo.md) | Como usuário, quero rever a explicação do método a qualquer momento para lembrar o que entra em cada categoria | Could |

### Épico: Conta e perfil

| ID | História | Prioridade |
| --- | --- | --- |
| [US-003](historias/US-003-criar-conta.md) | Como pessoa que quer usar o Finanx, quero criar uma conta com e-mail e senha para guardar meus dados e acessá-los de qualquer aparelho | Must |
| [US-004](historias/US-004-informar-salario-e-reserva.md) | Como usuário recém-cadastrado, quero informar meu salário líquido e quanto já tenho guardado para que o app calcule os valores recomendados e a situação da reserva | Must |
| [US-005](historias/US-005-entrar-na-conta.md) | Como usuário, quero entrar na minha conta com e-mail e senha para ver meus dados em qualquer aparelho | Must |
| [US-006](historias/US-006-recuperar-senha.md) | Como usuário que esqueceu a senha, quero criar uma nova senha pelo meu e-mail para voltar a acessar meus dados | Must |
| [US-007](historias/US-007-sair-da-conta.md) | Como usuário, quero sair da minha conta para que outra pessoa com o meu celular não veja meus dados | Must |
| [US-008](historias/US-008-alterar-email-ou-senha.md) | Como usuário, quero trocar o e-mail ou a senha da conta para mantê-la segura e com um e-mail que eu ainda uso | Should |
| [US-009](historias/US-009-excluir-conta.md) | Como usuário, quero excluir minha conta e todos os meus dados para deixar de usar o app sem que meus dados financeiros fiquem guardados | Must |
| [US-010](historias/US-010-alterar-salario-do-mes.md) | Como usuário, quero alterar o salário de um mês para que os valores recomendados acompanhem o que recebi de fato | Must |

### Épico: Lançamentos

| ID | História | Prioridade |
| --- | --- | --- |
| [US-011](historias/US-011-registrar-gasto.md) | Como usuário, quero registrar um gasto na hora em que ele acontece para que o painel do mês mostre sempre a minha situação real | Must |
| [US-012](historias/US-012-planejar-gasto-avulso.md) | Como usuário, quero registrar os gastos avulsos que ainda vou fazer para saber quanto ainda posso gastar até o fim do mês | Must |
| [US-013](historias/US-013-registrar-compra-parcelada.md) | Como usuário, quero registrar uma compra parcelada uma única vez para que cada parcela apareça no mês certo | Must |
| [US-014](historias/US-014-registrar-aporte.md) | Como usuário, quero registrar quanto guardei na reserva para acompanhar o montante e quanto falta para a reserva de 6 meses | Must |
| [US-015](historias/US-015-registrar-resgate.md) | Como usuário, quero registrar quando tiro dinheiro da reserva para que o montante continue certo e o resgate fique visível no mês | Must |
| [US-016](historias/US-016-marcar-gasto-como-pago.md) | Como usuário, quero marcar os gastos já pagos para conferir as contas do mês e separar os gastos avulsos feitos dos planejados | Must |
| [US-017](historias/US-017-editar-lancamento.md) | Como usuário, quero corrigir um lançamento para que os indicadores fiquem certos | Must |
| [US-018](historias/US-018-excluir-lancamento.md) | Como usuário, quero excluir um lançamento registrado por engano, ou que não vai mais acontecer, para que ele deixe de contar nos indicadores | Must |

### Épico: Painel do mês

| ID | História | Prioridade |
| --- | --- | --- |
| [US-019](historias/US-019-navegar-entre-meses.md) | Como usuário, quero alternar entre os meses no painel para ver a situação de cada um, inclusive dos meses que estou planejando | Must |
| [US-020](historias/US-020-comparar-fixos-e-variaveis.md) | Como usuário, quero ver quanto gastei com gastos fixos e variáveis no mês, comparado ao recomendado, para saber em qual categoria preciso ajustar | Must |
| [US-021](historias/US-021-acompanhar-reserva-do-mes.md) | Como usuário, quero ver quanto guardei no mês, comparado ao recomendado, e o montante da reserva, para saber se estou formando a reserva no ritmo do método | Must |
| [US-022](historias/US-022-ver-duracao-da-reserva.md) | Como usuário, quero saber por quantos meses a minha reserva pagaria os meus gastos fixos para entender o quanto estou protegido | Must |
| [US-023](historias/US-023-ver-previsao-da-reserva.md) | Como usuário, quero saber em que mês a minha reserva chega a 6 meses de gastos fixos, se eu continuar guardando o que guardei neste mês, para planejar os próximos passos | Must |
| [US-024](historias/US-024-comparar-gasto-avulso.md) | Como usuário, quero ver quanto já gastei e quanto planejo gastar com avulsos no mês, comparado ao recomendado, para controlar os gastos que não se repetem | Must |
| [US-025](historias/US-025-ver-disponivel-por-dia.md) | Como usuário, quero saber quanto ainda posso gastar por dia com avulsos até o fim do mês para decidir se posso fazer um gasto hoje | Must |
| [US-026](historias/US-026-ver-tendencia-do-mes.md) | Como usuário, quero saber se, no ritmo atual, meus gastos avulsos vão fechar o mês dentro ou fora do recomendado para corrigir o rumo a tempo | Should |

### Épico: Detalhe da categoria

| ID | História | Prioridade |
| --- | --- | --- |
| [US-027](historias/US-027-ver-lancamentos-da-categoria.md) | Como usuário, quero ver todos os gastos de uma categoria no mês para entender de onde vem o gasto e corrigir o que estiver errado | Must |

### Épico: Replicar

| ID | História | Prioridade |
| --- | --- | --- |
| [US-028](historias/US-028-replicar-gastos-recorrentes.md) | Como usuário, quero copiar os gastos fixos e variáveis de um mês para um mês futuro para não registrar as mesmas contas todo mês | Must |

### Fora do MVP (Won't desta vez)

Estes itens ficam fora do MVP e não têm histórias nesta versão. Cada um ganha histórias quando entrar em um marco do roadmap (fase 5).

- Upload de extratos e faturas, com o jogo de categorização em cartas, a categorização automática e a escolha entre lançamentos em conflito (descrição inicial, itens 3 e 4.5)
- Integração com bancos (Open Finance)
- Metas além da reserva de 6 meses, como a entrada de um apartamento
- Ajuste dos percentuais do método pelo usuário
- Cálculo dos rendimentos da reserva
- Versão web
- Monetização: assinatura, compras no app ou anúncios
- Contas compartilhadas entre pessoas, como um casal ou uma família
- Login com Google ou com a Apple
- Controle da fatura do cartão de crédito (limite, fatura atual e meta), que a planilha tem
- Categorias além das quatro do método, como a categoria Educação da planilha

## Cobertura do escopo do MVP

Revisão da especificação contra o Documento de Visão: cada item do escopo do MVP tem histórias, e cada história pertence a um item do escopo.

| Escopo do MVP no Documento de Visão | Histórias |
| --- | --- |
| Boas-vindas: explicação do objetivo do app e do método | US-001, US-002 |
| Conta e perfil: cadastro, login, salário e reserva atuais, e exclusão da conta | US-003 a US-010 |
| Lançamentos: registro manual, edição e exclusão nas quatro categorias, a partir do mês atual; gastos avulsos feitos e planejados; compras parceladas; marcação de pago | US-011 a US-018 |
| Painel do mês: cada categoria comparada ao recomendado; aporte, montante, duração, previsão e resgates da reserva; gasto avulso e gasto avulso diário comparados ao recomendado; tendência do mês | US-019 a US-026 |
| Detalhe da categoria: gasto do mês comparado ao recomendado e lista editável dos lançamentos, para gastos fixos, variáveis e avulsos | US-027 |
| Replicar: copiar os gastos fixos e variáveis para qualquer mês futuro | US-028 |

As métricas de sucesso da visão que dependem do app viraram requisitos não funcionais: o registro em menos de 15 segundos (RNF-01) e o indicador de avulsos sem nenhum toque (RNF-02).

## Pontos em aberto para as próximas fases

- **Fase 3:** onde o usuário vê e edita os aportes e os resgates, já que a Reserva Financeira não tem tela de detalhe (US-017).
- **Fase 3:** a forma visual dos indicadores e os textos das boas-vindas e da etapa da reserva inicial (US-001, US-004 e US-020).
- **Fase 4:** a confirmação do e-mail no cadastro e a proteção contra a enumeração de contas (US-003).
- **Fase 4:** a estratégia offline (RNF-05) e as versões mínimas de iOS e Android (RNF-17).
- **Fase 4:** a forma de pedir a exclusão da conta pela web (US-009 e RNF-21).

## Prioridades (MoSCoW)

- **Must:** sem isso o MVP não faz sentido.
- **Should:** importante, mas o MVP funciona sem.
- **Could:** desejável; entra se houver tempo.
- **Won't (desta vez):** combinado que fica fora agora. Pode voltar em outra versão.

## Histórico de versões

| Data | Versão | Descrição |
| --- | --- | --- |
| 2026-12-20 | 0.1 | Criação do documento, para aprovação do responsável pelo produto |
