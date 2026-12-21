# Documento de Visão

- Versão: 1.3
- Data: 2026-12-21
- Ponto de partida: [briefing](briefing.md) e [descrição inicial do app](descricao-inicial.md)
- Nome do produto: "Finanx" é um nome genérico, usado por enquanto

## Declaração do problema

- **O problema de:** controlar o orçamento mensal por um método de divisão do salário usando uma planilha, que só é prática no computador
- **afeta:** quem já faz esse controle em planilha, a começar pelo autor, e quem gostaria de controlar os gastos mas não tem um método nem uma ferramenta prática
- **cujo impacto é:** os gastos são registrados com atraso, as decisões do dia a dia ("posso gastar isso hoje?") são tomadas sem informação e a reserva de emergência demora mais para ser formada
- **uma solução bem-sucedida seria:** registrar um lançamento no celular, na hora em que ele acontece, e ver a qualquer momento quanto cada categoria já consumiu do recomendado, quanto ainda dá para gastar com avulsos e quando a reserva de 6 meses será alcançada

## Declaração de posição do produto

- **Para:** pessoas com renda mensal que querem organizar o orçamento e formar uma reserva de emergência
- **que:** precisam saber, no dia a dia, se estão dentro do orçamento e quanto falta para a reserva
- **o Finanx é:** um app de orçamento pessoal para iOS e Android
- **que:** divide a renda em quatro categorias com metas recomendadas (50% para gastos fixos, 15% para variáveis, 10% para avulsos e 25% para a reserva) e mostra o caminho até a reserva de 6 meses
- **diferentemente de:** planilhas e apps de controle financeiro que registram os gastos em muitas categorias, mas não dizem quanto deveria ir para cada uma
- **nosso produto:** compara cada categoria com uma meta, mostra o gasto avulso diário recomendado e prevê quando a reserva será alcançada

## Modelo de negócio

O modelo de monetização ainda não foi decidido. O MVP não cobra nada do usuário.

- **Quem paga:** a definir. Por enquanto, o autor arca com os custos.
- **Como gera receita ou economia:** a definir.
- **Principais custos:** contas de desenvolvedor da Apple (US$ 99 por ano) e do Google Play (US$ 25, pagos uma vez), e hospedagem da API e do banco de dados, decidida nas fases 4 e 11.

## Objetivos e métricas de sucesso

As metas abaixo foram aprovadas pelo responsável pelo produto junto com a versão 1.0 deste documento.

| Objetivo | Métrica | Meta |
| --- | --- | --- |
| Substituir a planilha | Meses seguidos em que o autor controla o orçamento só pelo app, sem voltar à planilha | 3 meses |
| Registrar um gasto na hora em que ele acontece | Tempo para registrar um lançamento, com o app aberto | Menos de 15 segundos |
| Saber, a qualquer momento, quanto ainda pode gastar | Toques para ver o gasto avulso do mês comparado ao recomendado, a partir da abertura do app | Nenhum: o indicador já aparece na tela inicial |
| Ser útil para outras pessoas | Usuários que ainda registram lançamentos 30 dias depois do cadastro | A definir depois da publicação nas lojas |

## Partes interessadas e usuários

- **Responsável pelo produto:** o autor do projeto. Decide o escopo, aprova os documentos e as versões, e é o primeiro usuário.
- **Usuários:** pessoas em geral, a partir da publicação nas lojas.

As personas abaixo são hipóteses, ainda não confirmadas por pesquisa com usuários. O teste de usabilidade da fase 3 serve para confirmá-las ou corrigi-las.

**Persona 1: quem já controla em planilha.** Tem renda mensal fixa e já divide o salário por um método em uma planilha. Quer registrar e consultar pelo celular, sem depender do computador. O primeiro objetivo é a reserva de 6 meses; o seguinte, uma meta como a entrada de um apartamento.

**Persona 2: quem quer começar.** Tem renda mensal, mas não controla os gastos, ou controla de vez em quando, e sente que o dinheiro acaba antes do fim do mês. Não conhece um método de orçamento. Precisa entender o método, registrar com pouco esforço e saber quanto pode gastar por dia.

## Análise de concorrentes

| Alternativa | Pontos fortes | Pontos fracos | O que levar para o nosso produto |
| --- | --- | --- | --- |
| Planilha (a solução atual do autor) | Total liberdade; já segue o mesmo método | Pouco prática no celular; fórmulas e atualização à mão | Os mesmos indicadores e o mesmo método, sem perder a fidelidade |
| Mobills | iOS, Android e web; planejamento mensal por categoria, com alerta de limite; objetivos; importação de dados dos bancos | Muitas categorias e recursos, o que exige mais esforço do usuário; parte dos recursos só no plano pago | Alertas quando uma categoria se aproxima do recomendado |
| Organizze | Simples, com controle manual; controle de fatura do cartão; metas | Não indica como dividir a renda; acesso pago depois do período de teste (as fontes divergem sobre o plano gratuito) | Registro rápido e simples |
| YNAB | Ensina um método de orçamento (base zero), em vez de só registrar | Pensado para o mercado americano, com assinatura em dólar | O app ensina o método, não só registra os gastos |
| Ferramentas dos apps de banco (ex.: cofrinhos e planejamento integrados à conta) | Sem registro manual, porque os dados vêm da própria conta | Só enxergam os gastos feitos naquele banco | Vale avaliar a integração com bancos depois do MVP |

Fontes: comparativos de [Canaltech](https://canaltech.com.br/apps/organizze-ou-mobills-qual-aplicativo-melhor-para-controlar-gastos/) e [Na Prática](https://napratica.org.br/noticias/os-melhores-apps-gratuitos-para-controle-de-gastos-mensais-de-2026), [planos do Mobills](https://www.mobills.com.br/pricing/), [Organizze na App Store](https://apps.apple.com/BR/app/id677699286) e [YNAB na App Store](https://apps.apple.com/br/app/ynab/id1010865877), consultados em 2026-12-20.

## Escopo do MVP

### Dentro do escopo

- **Boas-vindas:** explicação do objetivo do app e do método 50/15/10/25.
- **Conta e perfil:** cadastro, login, salário e reserva atuais, e exclusão da conta, que as lojas e a LGPD exigem.
- **Lançamentos:** registro manual, edição e exclusão de lançamentos, cada um em uma das quatro categorias, a partir do mês atual, que começa vazio no primeiro acesso. Gastos avulsos já feitos e gastos avulsos planejados para o mês atual ou para meses futuros. Compras parceladas, com uma parcela em cada mês. Marcação de pago em cada gasto, que separa os gastos avulsos feitos dos planejados e serve de checklist das contas do mês.
- **Painel do mês:** para cada mês, o gasto de cada categoria comparado ao recomendado; o aporte do mês na reserva, o montante da reserva, informado pelo usuário, a duração dela em meses e a previsão de quando ela chega a 6 meses; o gasto avulso do mês e o gasto avulso diário, cada um comparado ao recomendado, e a tendência de o mês fechar dentro ou fora do orçamento.
- **Detalhe da categoria:** para gastos fixos, variáveis e avulsos, o gasto do mês comparado ao recomendado e a lista dos lançamentos da categoria, que podem ser editados.
- **Replicar:** copiar os gastos fixos e variáveis de um mês para o mês atual ou qualquer mês futuro.

### Fora do escopo

- Upload de extratos e faturas, junto com o jogo de categorização em cartas, a categorização automática e a escolha entre lançamentos em conflito (itens 3 e 4.5 da descrição inicial). Fica para a fase seguinte ao MVP.
- Integração com bancos (Open Finance).
- Metas além da reserva de 6 meses, como a entrada de um apartamento.
- Ajuste dos percentuais do método pelo usuário: no MVP eles são fixos.
- Cálculo dos rendimentos da reserva.
- Controle dos resgates da reserva. O usuário informa o montante da reserva, que já reflete os resgates.
- Versão web.
- Monetização: assinatura, compras no app ou anúncios.
- Contas compartilhadas entre pessoas, como um casal ou uma família.

## Restrições e premissas

**Restrições:**

- Não há prazo nem orçamento definidos.
- O app é para iOS e Android desde o MVP; não há versão web.
- O repositório é público: documentos, exemplos e dados de teste não podem ter dados financeiros reais, dados pessoais ou credenciais.
- O projeto é individual: a mesma pessoa desenvolve, revisa e aprova, com autorrevisão dos Pull Requests, como prevê o guia.
- O app trata dados financeiros pessoais, sujeitos à LGPD. O mapa de dados pessoais é feito na fase 4.

**Premissas:**

- O usuário tem uma renda mensal principal, como um salário, que serve de base para o método.
- O método 50/15/10/25 serve também para pessoas além do autor.
- Outras pessoas, além do autor, têm interesse no produto. Isso ainda não foi verificado.
- Registrar à mão todos os lançamentos do mês é aceitável para o usuário, até o upload de extratos e faturas chegar, depois do MVP.
- A reserva fica fora do app, em uma aplicação financeira como um investimento atrelado ao CDI. O app só registra os aportes e o montante informado pelo usuário, sem se conectar à conta.

## Histórico de versões

| Data | Versão | Descrição |
| --- | --- | --- |
| 2026-12-20 | 0.1 | Criação do documento, para aprovação do responsável pelo produto |
| 2026-12-20 | 0.2 | Escopo do MVP ajustado às definições da descrição inicial (itens 4, 4.4 e 6 a 16) |
| 2026-12-20 | 1.0 | Aprovado pelo responsável pelo produto |
| 2026-12-20 | 1.1 | Marcação de pago incluída no escopo do MVP, por decisão do responsável pelo produto no levantamento de requisitos |
| 2026-12-20 | 1.2 | Resgates da reserva fora do escopo do MVP, e montante da reserva informado pelo usuário, por decisão do responsável pelo produto na validação dos requisitos. A introdução das metas passa a registrar que elas foram aprovadas na versão 1.0 |
| 2026-12-21 | 1.3 | O replicar aceita também o mês atual como destino, por decisão do responsável pelo produto no desenho dos fluxos de usuário |
