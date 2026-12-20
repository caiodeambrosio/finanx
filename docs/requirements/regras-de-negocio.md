# Regras de negócio

- Versão: 0.1
- Data: 2026-12-20

As regras vêm da [descrição inicial do app](../product/descricao-inicial.md) e da entrevista com o responsável pelo produto, feita em 2026-12-20 no levantamento. As regras com a origem "proposta, a validar" ainda não foram discutidas com o responsável pelo produto e são validadas na aprovação da especificação. Os termos seguem o [glossário](../glossary.md).

## Catálogo

| ID | Regra | Tipo | Estática ou dinâmica | Origem |
| --- | --- | --- | --- | --- |
| RN-01 | O método divide o salário em quatro categorias, com estes percentuais recomendados: Gastos Fixos 50%, Gastos Variáveis 15%, Gastos Avulsos 10% e Reserva Financeira 25%. O usuário não pode alterar os percentuais. | Fato | Dinâmica | Descrição inicial, itens 1.2 e 9 |
| RN-02 | Todo lançamento pertence a exatamente uma categoria. Nas categorias Gastos Fixos, Gastos Variáveis e Gastos Avulsos, o lançamento é um gasto. Na Reserva Financeira, é um aporte ou um resgate. | Fato | Estática | Descrição inicial, item 1.2 |
| RN-03 | O mês é o mês do calendário, e "hoje" é a data no fuso do aparelho do usuário. | Fato | Estática | Proposta, a validar |
| RN-04 | O primeiro mês do usuário é o mês em que a conta foi criada. Não há lançamentos nem salário antes dele. | Restrição | Estática | Descrição inicial, itens 4 e 6 |
| RN-05 | O salário é a renda líquida do mês. Cada mês tem o seu salário, que pode ser zero, mas nunca negativo. | Fato | Estática | Descrição inicial, item 8 |
| RN-06 | Um mês sem salário próprio usa o salário do mês anterior mais próximo que tenha salário próprio. Alterar o salário de um mês muda esse mês e os seguintes que não têm salário próprio. O salário informado no cadastro é o salário próprio do primeiro mês. | Inferência | Estática | Proposta, a validar |
| RN-07 | O recomendado de uma categoria em um mês é o salário do mês × o percentual da categoria (RN-01). | Cálculo | Estática | Descrição inicial, itens 1.2 e 8 |
| RN-08 | Um lançamento conta no mês da sua data. Numa compra no cartão de crédito, a data é a da compra, não a do vencimento da fatura. | Inferência | Estática | Descrição inicial, item 10 |
| RN-09 | Os valores são em reais, com centavos, e os cálculos são exatos ao centavo. O resultado de uma multiplicação por percentual ou de uma divisão é arredondado para o centavo mais próximo, e a metade sobe (ex.: R$ 500,00 ÷ 31 = R$ 16,13). | Restrição | Estática | Proposta, a validar |
| RN-10 | O valor de um lançamento é maior que zero e no máximo R$ 9.999.999,99. A descrição é obrigatória e tem até 60 caracteres. | Restrição | Dinâmica | Proposta, a validar |
| RN-11 | Uma compra parcelada tem o valor da parcela, o total de parcelas (de 2 a 420) e o número da parcela que cai no mês da data informada (de 1 até o total; numa compra nova, 1). O app cria essa parcela e as seguintes, uma por mês, no mesmo dia, ou no último dia do mês quando ele não tem esse dia. As parcelas anteriores não são criadas. | Cálculo | Estática | Descrição inicial, item 11. Valor da parcela e parcela inicial: proposta, a validar |
| RN-12 | Todo gasto tem a marcação de pago. Ao registrar um gasto, ela vem marcada se a data for hoje ou anterior, e desmarcada se for futura, e o usuário pode mudar. Depois disso, ela só muda quando o usuário a altera, nunca pela passagem do tempo. Aportes e resgates não têm essa marcação. | Fato | Estática | Entrevista de 2026-12-20. Valor inicial pela data: proposta, a validar |
| RN-13 | Um gasto avulso pago é um gasto avulso feito. Um gasto avulso não pago é um gasto avulso planejado. | Inferência | Estática | Entrevista de 2026-12-20 |
| RN-14 | O gasto do mês de uma categoria é a soma dos gastos da categoria com data no mês, pagos ou não. | Cálculo | Estática | Descrição inicial, itens 4.1 e 4.3 |
| RN-15 | Disponível por dia = (recomendado para avulsos − avulsos feitos − avulsos planejados) ÷ dias que faltam no mês, contando hoje. Ele é comparado ao recomendado diário = recomendado para avulsos ÷ dias do mês. Se o resultado for negativo, o disponível é zero e o painel mostra quanto o recomendado foi ultrapassado. Num mês futuro, os dias que faltam são todos os dias do mês. Num mês que já terminou, o painel mostra, no lugar do disponível, a média diária = gasto avulso do mês ÷ dias do mês. | Cálculo | Estática | Descrição inicial, item 4.3.2, e entrevista de 2026-12-20. Resultado negativo e mês que já terminou: proposta, a validar |
| RN-16 | Projeção dos avulsos = avulsos feitos × dias do mês ÷ dias decorridos (contando hoje) + avulsos planejados. O mês tende a fechar dentro do recomendado se a projeção não passar do recomendado para avulsos, e fora se passar. Num mês que já terminou ou num mês futuro, a projeção é avulsos feitos + avulsos planejados. | Inferência | Estática | Descrição inicial, item 1.1.2, e entrevista de 2026-12-20 |
| RN-17 | Um aporte aumenta o montante da reserva, e um resgate o reduz. O valor reservado de um mês é a soma dos aportes do mês. Os resgates não são descontados do valor reservado e aparecem em destaque nos indicadores da reserva do mês. | Fato | Estática | Descrição inicial, itens 4.2.1 e 12. Resgates fora do valor reservado: proposta, a validar |
| RN-18 | Montante da reserva ao fim de um mês = reserva inicial + aportes − resgates, do primeiro mês até esse mês. A reserva inicial é o montante informado no cadastro. O app não calcula rendimentos. | Cálculo | Estática | Descrição inicial, itens 2.3, 4.2.2 e 12 |
| RN-19 | O montante da reserva nunca fica negativo. O app não aceita um resgate, nem a edição ou a exclusão de um aporte ou de um resgate, que deixe o montante de algum mês abaixo de zero. | Restrição | Estática | Proposta, a validar |
| RN-20 | A média do gasto fixo de um mês é a média do gasto fixo desse mês e dos dois anteriores, contando só os meses a partir do primeiro mês. | Cálculo | Estática | Descrição inicial, item 4.2.3. Inclusão do próprio mês: proposta, a validar |
| RN-21 | Duração da reserva = montante da reserva ÷ média do gasto fixo, em meses, com uma casa decimal e sem arredondar para cima (ex.: 5,99 vira 5,9). Se a média for zero, a duração não é calculada. | Cálculo | Estática | Descrição inicial, item 4.2.3. Casa decimal: proposta, a validar |
| RN-22 | A meta da reserva é 6 × a média do gasto fixo. Ela está alcançada quando o montante da reserva é igual ou maior que a meta. | Fato | Dinâmica | Descrição inicial, itens 1.1.1 e 4.2.4 |
| RN-23 | Meses até a meta = (meta da reserva − montante da reserva) ÷ valor reservado do mês selecionado, arredondado para cima. A previsão da reserva é o mês selecionado mais esse número de meses. Se a meta já estiver alcançada, o painel informa isso. Se o mês não tiver aporte ou a média do gasto fixo for zero, a previsão não é calculada. | Cálculo | Estática | Descrição inicial, item 4.2.4, e entrevista de 2026-12-20 |
| RN-24 | Replicar copia os gastos recorrentes de um mês para um mês destino, que precisa ser posterior ao mês atual e diferente do mês de origem. Antes de copiar, apaga os gastos recorrentes do destino. Parcelas não são apagadas nem copiadas. As cópias mantêm descrição, valor, categoria e dia (ou o último dia do mês, quando ele não tem esse dia) e chegam não pagas. Gastos avulsos, aportes e resgates do destino não mudam. Se a origem não tiver gastos recorrentes além de parcelas, nada é feito. | Ativador de ação | Estática | Descrição inicial, item 4.4. Parcelas, dia e marcação de pago: proposta, a validar |

## Exemplos

Os exemplos servem de base para os testes das regras de cálculo. Todos partem de um usuário com o primeiro mês em dezembro de 2026, salário de R$ 5.000,00 e hoje em 10/01/2027. Janeiro tem 31 dias: 10 decorridos e 22 que faltam, contando hoje.

- **RN-07:** em janeiro, o recomendado é de R$ 2.500,00 para Gastos Fixos, R$ 750,00 para Gastos Variáveis, R$ 500,00 para Gastos Avulsos e R$ 1.250,00 para a Reserva Financeira.
- **RN-11:** uma parcela de R$ 300,00 em 10 vezes, com data 31/01/2027 e parcela inicial 1, gera as parcelas 1/10 em 31/01/2027, 2/10 em 28/02/2027, 3/10 em 31/03/2027, e assim até a 10/10 em 31/10/2027. Um financiamento em andamento, com parcela inicial 5 de 48 e data 20/12/2026, gera as parcelas 5/48, em dezembro de 2026, a 48/48, em julho de 2030.
- **RN-15:** com R$ 150,00 de avulsos feitos e R$ 130,00 de planejados, o disponível por dia é (R$ 500,00 − R$ 150,00 − R$ 130,00) ÷ 22 = R$ 10,00, comparado ao recomendado diário de R$ 500,00 ÷ 31 = R$ 16,13.
- **RN-16:** com os mesmos valores, a projeção é R$ 150,00 × 31 ÷ 10 + R$ 130,00 = R$ 595,00, e o mês tende a fechar fora do recomendado, por R$ 95,00. Com R$ 100,00 de avulsos feitos, a projeção é R$ 100,00 × 31 ÷ 10 + R$ 130,00 = R$ 440,00, dentro do recomendado.
- **RN-18, RN-20 e RN-21:** com a reserva inicial de R$ 10.000,00 e aportes de R$ 2.000,00 em janeiro e em fevereiro, o montante ao fim de fevereiro é R$ 14.000,00. Com gasto fixo de R$ 4.000,00 em dezembro, R$ 4.200,00 em janeiro e R$ 3.800,00 em fevereiro, a média do gasto fixo de fevereiro é R$ 4.000,00, e a duração da reserva é 3,5 meses.
- **RN-22 e RN-23:** com esses valores, a meta da reserva é 6 × R$ 4.000,00 = R$ 24.000,00. Faltam R$ 10.000,00, e o aporte de fevereiro é R$ 2.000,00: a meta é alcançada em 5 meses, em julho de 2027. Se o aporte de fevereiro fosse de R$ 3.000,00, seriam 3,33 meses, arredondados para 4, e a previsão seria junho de 2027.
- **RN-24:** os cenários da [US-028](historias/US-028-replicar-gastos-recorrentes.md) mostram o que é apagado, o que é copiado e o que fica no mês destino.

## Tipos de regra

- **Fato:** algo verdadeiro sobre o domínio. Ex.: todo lançamento pertence a exatamente uma categoria (RN-02).
- **Restrição:** algo que o sistema deve impedir ou exigir. Ex.: o montante da reserva nunca fica negativo (RN-19).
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
