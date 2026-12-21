# Regras de negócio

- Versão: 1.1
- Data: 2026-12-21

As regras vêm de quatro fontes, citadas na coluna "Origem": a [descrição inicial do app](../product/descricao-inicial.md); a entrevista com o responsável pelo produto no levantamento, em 2026-12-20; a validação de 2026-12-20, em que o responsável pelo produto decidiu os pontos que o levantamento deixou em aberto; e a validação de 2026-12-21, no desenho dos fluxos de usuário. Os termos seguem o [glossário](../glossary.md).

## Catálogo

| ID | Regra | Tipo | Estática ou dinâmica | Origem |
| --- | --- | --- | --- | --- |
| RN-01 | O método divide o salário em quatro categorias, com estes percentuais recomendados: Gastos Fixos 50%, Gastos Variáveis 15%, Gastos Avulsos 10% e Reserva Financeira 25%. O usuário não pode alterar os percentuais. | Fato | Dinâmica | Descrição inicial, itens 1.2 e 9 |
| RN-02 | Todo lançamento pertence a exatamente uma categoria. Nas categorias Gastos Fixos, Gastos Variáveis e Gastos Avulsos, o lançamento é um gasto. Na Reserva Financeira, é um aporte ou uma atualização do montante. | Fato | Estática | Descrição inicial, item 1.2. Atualização do montante: validação de 2026-12-20 |
| RN-03 | O mês é o mês do calendário, e "hoje" é a data no fuso do aparelho do usuário. | Fato | Estática | Validação de 2026-12-20 |
| RN-04 | O primeiro mês do usuário é o mês em que a conta foi criada. Não há lançamentos nem salário antes dele. | Restrição | Estática | Descrição inicial, itens 4 e 6 |
| RN-05 | O salário é a renda líquida do mês. Cada mês tem o seu salário, que pode ser zero, mas nunca negativo. | Fato | Estática | Descrição inicial, item 8 |
| RN-06 | Um mês sem salário próprio usa o salário do mês anterior mais próximo que tenha salário próprio. Alterar o salário de um mês muda esse mês e os seguintes que não têm salário próprio. O salário informado no cadastro é o salário próprio do primeiro mês. | Inferência | Estática | Validação de 2026-12-20 |
| RN-07 | O recomendado de uma categoria em um mês é o salário do mês × o percentual da categoria (RN-01). | Cálculo | Estática | Descrição inicial, itens 1.2 e 8 |
| RN-08 | Um lançamento conta no mês da sua data. Numa compra no cartão de crédito, a data é a da compra, não a do vencimento da fatura. | Inferência | Estática | Descrição inicial, item 10 |
| RN-09 | Os valores são em reais, com centavos, e os cálculos são exatos ao centavo. O resultado de uma multiplicação por percentual ou de uma divisão é arredondado para o centavo mais próximo, e a metade sobe (ex.: R$ 500,00 ÷ 31 = R$ 16,13). | Restrição | Estática | Validação de 2026-12-20 |
| RN-10 | O valor de um lançamento é maior que zero e no máximo R$ 9.999.999,99. A descrição é obrigatória e tem até 60 caracteres. | Restrição | Dinâmica | Validação de 2026-12-20 |
| RN-11 | Uma compra parcelada tem o valor da parcela, o total de parcelas (de 2 a 420) e o número da parcela que cai no mês da data informada (de 1 até o total; numa compra nova, 1). O app cria essa parcela e as seguintes, uma por mês, no mesmo dia, ou no último dia do mês quando ele não tem esse dia. As parcelas anteriores não são criadas. | Cálculo | Estática | Descrição inicial, item 11. Valor da parcela e parcela inicial: validação de 2026-12-20 |
| RN-12 | Todo gasto tem a marcação de pago. Ao registrar um gasto, ela vem marcada se a data for hoje ou anterior, e desmarcada se for futura, e o usuário pode mudar. Depois disso, ela só muda quando o usuário a altera, nunca pela passagem do tempo. Os lançamentos da Reserva Financeira não têm essa marcação. | Fato | Estática | Entrevista de 2026-12-20. Valor inicial pela data: validação de 2026-12-20 |
| RN-13 | Um gasto avulso pago é um gasto avulso feito. Um gasto avulso não pago é um gasto avulso planejado. | Inferência | Estática | Entrevista de 2026-12-20 |
| RN-14 | O gasto do mês de uma categoria é a soma dos gastos da categoria com data no mês, pagos ou não. | Cálculo | Estática | Descrição inicial, itens 4.1 e 4.3 |
| RN-15 | Disponível por dia = (recomendado para avulsos − avulsos feitos − avulsos planejados) ÷ dias que faltam no mês, contando hoje. Ele é comparado ao recomendado diário = recomendado para avulsos ÷ dias do mês. Se o resultado for negativo, o disponível é zero e o painel mostra quanto o recomendado foi ultrapassado. Num mês futuro, os dias que faltam são todos os dias do mês. Num mês que já terminou, o painel mostra, no lugar do disponível, a média diária = gasto avulso do mês ÷ dias do mês. | Cálculo | Estática | Descrição inicial, item 4.3.2, e entrevista de 2026-12-20. Resultado negativo e mês que já terminou: validação de 2026-12-20 |
| RN-16 | Projeção dos avulsos = avulsos feitos × dias do mês ÷ dias decorridos (contando hoje) + avulsos planejados. O mês tende a fechar dentro do recomendado se a projeção não passar do recomendado para avulsos, e fora se passar. Num mês que já terminou ou num mês futuro, a projeção é avulsos feitos + avulsos planejados. | Inferência | Estática | Descrição inicial, item 1.1.2, e entrevista de 2026-12-20 |
| RN-17 | O valor reservado de um mês é a soma dos aportes do mês. Registrar um aporte não altera o montante da reserva (RN-18). | Cálculo | Estática | Descrição inicial, item 4.2.1, e validação de 2026-12-20 |
| RN-18 | O montante da reserva é informado pelo usuário, numa atualização do montante, e não é calculado pelo app. O montante de um mês é o da atualização de data mais recente nesse mês. Num mês sem atualização, inclusive num mês futuro, vale o da última atualização anterior, e o painel avisa que o montante não foi atualizado no mês. A reserva atual informada no cadastro é a primeira atualização, com a data do cadastro. O app não calcula rendimentos nem controla resgates. | Inferência | Estática | Descrição inicial, itens 2.3 e 4.2.2, e validação de 2026-12-20 |
| RN-19 | O montante informado numa atualização é zero ou maior, nunca negativo. | Restrição | Estática | Validação de 2026-12-20 |
| RN-20 | A média do gasto fixo de um mês é a média do gasto fixo desse mês e dos dois anteriores, contando só os meses a partir do primeiro mês. | Cálculo | Estática | Descrição inicial, item 4.2.3. Inclusão do próprio mês: validação de 2026-12-20 |
| RN-21 | Duração da reserva = montante da reserva ÷ média do gasto fixo, em meses, com uma casa decimal e sem arredondar para cima (ex.: 5,99 vira 5,9). Se a média for zero, a duração não é calculada. | Cálculo | Estática | Descrição inicial, item 4.2.3. Casa decimal: validação de 2026-12-20 |
| RN-22 | A meta da reserva é 6 × a média do gasto fixo. Ela está alcançada quando o montante da reserva é igual ou maior que a meta. | Fato | Dinâmica | Descrição inicial, itens 1.1.1 e 4.2.4 |
| RN-23 | Meses até a meta = (meta da reserva − montante da reserva) ÷ valor reservado do mês selecionado, arredondado para cima. A previsão da reserva é o mês selecionado mais esse número de meses. Se a meta já estiver alcançada, o painel informa isso. Se o mês não tiver aporte ou a média do gasto fixo for zero, a previsão não é calculada. | Cálculo | Estática | Descrição inicial, item 4.2.4, e entrevista de 2026-12-20 |
| RN-24 | Replicar copia os gastos recorrentes de um mês para um mês destino, que precisa ser o mês atual ou um mês posterior a ele, e diferente do mês de origem. Antes de copiar, apaga os gastos recorrentes do destino. Parcelas não são apagadas nem copiadas. As cópias mantêm descrição, valor, categoria e dia (ou o último dia do mês, quando ele não tem esse dia) e chegam não pagas. Gastos avulsos, aportes e atualizações do montante do destino não mudam. Se a origem não tiver gastos recorrentes além de parcelas, nada é feito. | Ativador de ação | Estática | Descrição inicial, item 4.4. Parcelas, dia e marcação de pago: validação de 2026-12-20. Mês atual como destino: validação de 2026-12-21 |

## Exemplos

Os exemplos servem de base para os testes das regras de cálculo. Todos partem de um usuário com o primeiro mês em dezembro de 2026, salário de R$ 5.000,00 e hoje em 10/01/2027. Janeiro tem 31 dias: 10 decorridos e 22 que faltam, contando hoje.

- **RN-07:** em janeiro, o recomendado é de R$ 2.500,00 para Gastos Fixos, R$ 750,00 para Gastos Variáveis, R$ 500,00 para Gastos Avulsos e R$ 1.250,00 para a Reserva Financeira.
- **RN-11:** uma parcela de R$ 300,00 em 10 vezes, com data 31/01/2027 e parcela inicial 1, gera as parcelas 1/10 em 31/01/2027, 2/10 em 28/02/2027, 3/10 em 31/03/2027, e assim até a 10/10 em 31/10/2027. Um financiamento em andamento, com parcela inicial 5 de 48 e data 20/12/2026, gera as parcelas 5/48, em dezembro de 2026, a 48/48, em julho de 2030.
- **RN-15:** com R$ 150,00 de avulsos feitos e R$ 130,00 de planejados, o disponível por dia é (R$ 500,00 − R$ 150,00 − R$ 130,00) ÷ 22 = R$ 10,00, comparado ao recomendado diário de R$ 500,00 ÷ 31 = R$ 16,13.
- **RN-16:** com os mesmos valores, a projeção é R$ 150,00 × 31 ÷ 10 + R$ 130,00 = R$ 595,00, e o mês tende a fechar fora do recomendado, por R$ 95,00. Com R$ 100,00 de avulsos feitos, a projeção é R$ 100,00 × 31 ÷ 10 + R$ 130,00 = R$ 440,00, dentro do recomendado.
- **RN-17 e RN-18:** no cadastro, em 20/12/2026, o usuário informou a reserva atual de R$ 10.000,00. Em fevereiro, registrou dois aportes de R$ 1.000,00 e, em 25/02/2027, informou o montante de R$ 14.000,00. O valor reservado de fevereiro é R$ 2.000,00, contra R$ 1.250,00 recomendados. O montante de janeiro é R$ 10.000,00, o da última atualização, e o painel de janeiro avisa que o montante não foi atualizado no mês. O montante de fevereiro é R$ 14.000,00, e o de março também, enquanto o usuário não informar outro.
- **RN-20 e RN-21:** com gasto fixo de R$ 4.000,00 em dezembro, R$ 4.200,00 em janeiro e R$ 3.800,00 em fevereiro, a média do gasto fixo de fevereiro é R$ 4.000,00. Com o montante de R$ 14.000,00, a duração da reserva em fevereiro é 3,5 meses.
- **RN-22 e RN-23:** com esses valores, a meta da reserva é 6 × R$ 4.000,00 = R$ 24.000,00. Faltam R$ 10.000,00, e o valor reservado de fevereiro é R$ 2.000,00: a meta é alcançada em 5 meses, em julho de 2027. Se o valor reservado de fevereiro fosse de R$ 3.000,00, seriam 3,33 meses, arredondados para 4, e a previsão seria junho de 2027.
- **RN-24:** os cenários da [US-028](historias/US-028-replicar-gastos-recorrentes.md) mostram o que é apagado, o que é copiado e o que fica no mês destino.

## Tipos de regra

- **Fato:** algo verdadeiro sobre o domínio. Ex.: todo lançamento pertence a exatamente uma categoria (RN-02).
- **Restrição:** algo que o sistema deve impedir ou exigir. Ex.: o montante informado nunca é negativo (RN-19).
- **Ativador de ação:** uma condição que dispara uma ação. Ex.: ao confirmar o replicar, o app apaga os gastos recorrentes do destino e copia os da origem (RN-24).
- **Inferência:** um fato novo que se conclui de outros. Ex.: um gasto avulso não pago é um gasto avulso planejado (RN-13).
- **Cálculo:** uma fórmula. Ex.: o recomendado de uma categoria é o salário do mês × o percentual dela (RN-07).

## Estática ou dinâmica

- **Estática:** dificilmente muda (leis, definições do domínio).
- **Dinâmica:** pode mudar com o tempo ou por decisão de produto (limites, prazos, percentuais). Regras dinâmicas pedem atenção extra: evite fixá-las no código sem configuração.

## Histórico de versões

| Data | Versão | Descrição |
| --- | --- | --- |
| 2026-12-20 | 0.1 | Criação do documento, para aprovação do responsável pelo produto |
| 2026-12-20 | 1.0 | Propostas validadas pelo responsável pelo produto. O montante da reserva passa a ser informado pelo usuário, e os resgates saem do MVP (RN-02, RN-12, RN-17, RN-18, RN-19 e RN-24). Aprovado pelo responsável pelo produto |
| 2026-12-21 | 1.1 | O replicar aceita também o mês atual como destino, por decisão do responsável pelo produto no desenho dos fluxos de usuário (RN-24) |
