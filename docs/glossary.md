# Glossário

Cada termo tem um único significado, usado igual nos documentos, nas conversas e no código. Os identificadores entre parênteses (RN-NN) apontam para as [regras de negócio](requirements/regras-de-negocio.md) que detalham o termo.

| Termo | Definição | Evitar (sinônimos ambíguos) | Nome no código |
| --- | --- | --- | --- |
| Aporte | Valor guardado na reserva financeira. É um lançamento da categoria Reserva Financeira e entra no valor reservado do mês, mas não altera o montante da reserva (RN-17). | Depósito, investimento | `Contribution` |
| Atualização do montante | Lançamento da categoria Reserva Financeira em que o usuário informa quanto há na reserva. A reserva atual informada no cadastro é a primeira (RN-18). | Saldo, extrato | `ReserveBalanceUpdate` |
| Categoria | Cada uma das quatro partes em que o método divide o salário: Gastos Fixos, Gastos Variáveis, Gastos Avulsos e Reserva Financeira. Todo lançamento pertence a exatamente uma (RN-02). | Tipo, grupo, classificação | `Category` |
| Compra parcelada | Gasto pago em parcelas mensais. Gera uma parcela em cada mês, a primeira no mês da compra (RN-11). | Compra a prazo | `InstallmentPurchase` |
| Dias decorridos | Dias do mês selecionado até hoje, contando hoje. | | `elapsedDays` |
| Dias que faltam | Dias do mês selecionado que ainda não terminaram, contando hoje. Em um mês futuro, são todos os dias do mês. | Dias úteis | `remainingDays` |
| Disponível por dia | Quanto ainda dá para gastar com avulsos, por dia, até o fim do mês, sem passar do recomendado (RN-15). | Saldo diário, limite diário | `dailyOneOffAllowance` |
| Duração da reserva | Quantos meses de gastos fixos o montante da reserva cobre (RN-21). | Cobertura, autonomia | `reserveCoverageMonths` |
| Gasto | Lançamento das categorias Gastos Fixos, Gastos Variáveis ou Gastos Avulsos. Todo gasto tem a marcação de pago. | Despesa, saída, débito | `Expense` |
| Gasto avulso | Gasto não recorrente, como lanchonete, farmácia ou material de construção. Recomendado: 10% do salário. | Gasto eventual, gasto extra | `Category.ONE_OFF` |
| Gasto avulso feito | Gasto avulso marcado como pago (RN-13). | Gasto efetuado, gasto realizado | `paidOneOff` |
| Gasto avulso planejado | Gasto avulso que ainda não foi marcado como pago (RN-13). | Gasto previsto, gasto futuro, gasto pendente | `plannedOneOff` |
| Gasto do mês | Soma dos gastos de uma categoria com data no mês, pagos ou não (RN-14). | Gasto realizado, gasto efetuado | `categoryTotal` |
| Gasto fixo | Gasto recorrente que não pode deixar de ser pago, como aluguel, energia, financiamento ou mercado. Recomendado: 50% do salário. | Conta fixa, despesa fixa | `Category.FIXED` |
| Gasto recorrente | Gasto fixo ou gasto variável. É o que o replicar copia (RN-24). | Conta mensal | `isRecurring` |
| Gasto variável | Gasto recorrente útil no dia a dia, mas que pode ser cortado numa emergência, como gasolina, academia ou aulas. Recomendado: 15% do salário. | | `Category.VARIABLE` |
| Lançamento | Registro de um valor com data: um gasto, um aporte ou uma atualização do montante. | Transação, movimentação | `Entry` |
| Média do gasto fixo | Média dos gastos fixos do mês selecionado e dos dois meses anteriores (RN-20). | | `averageFixedExpense` |
| Mês | Mês do calendário, no fuso do aparelho do usuário (RN-03). Cada mês tem um salário, lançamentos e um painel. | Competência, período | `YearMonth` |
| Mês atual | O mês que contém a data de hoje. | | `currentMonth` |
| Mês selecionado | O mês aberto no painel. | | `selectedMonth` |
| Meta da reserva | Montante que cobre 6 meses de gastos fixos: 6 × a média do gasto fixo (RN-22). Também chamada de reserva de 6 meses ou reserva de emergência. | Objetivo | `reserveGoal` |
| Método | Divisão do salário em quatro categorias, com percentuais recomendados fixos: 50%, 15%, 10% e 25% (RN-01). | Regra 50/30/20, que é outro método | `BudgetMethod` |
| Montante da reserva | Quanto há na reserva num mês: o valor da atualização do montante mais recente até esse mês. É informado pelo usuário, e não calculado (RN-18). | Saldo, patrimônio, total investido | `reserveBalance` |
| Pago | Marcação de um gasto que já foi pago. Só muda quando o usuário a altera (RN-12). | Conferido, quitado | `paid` |
| Painel do mês | Tela com os indicadores de um mês e as abas dos meses. É a tela inicial do app. | Dashboard, resumo | `MonthDashboard` |
| Parcela | Cada pagamento mensal de uma compra parcelada, identificado pelo número dela e pelo total, como "3/10" (RN-11). | Prestação | `Installment` |
| Previsão da reserva | Mês em que o montante alcança a meta da reserva, se o aporte do mês selecionado se repetir (RN-23). | | `reserveGoalForecast` |
| Primeiro mês | Mês em que a conta foi criada. Nada é registrado antes dele (RN-04). | | `firstMonth` |
| Recomendado | Valor que o método indica para uma categoria em um mês: o salário do mês × o percentual da categoria (RN-07). | Ideal, meta | `recommendedAmount` |
| Replicar | Copiar os gastos recorrentes de um mês para o mês atual ou um mês futuro, no lugar dos gastos recorrentes que ele tinha (RN-24). | Duplicar, clonar | `replicateRecurring` |
| Reserva financeira | Categoria do dinheiro guardado fora do app, em uma aplicação como um investimento atrelado ao CDI. Recomendado: 25% do salário. | Poupança, investimentos | `Category.RESERVE` |
| Salário | Renda líquida mensal do usuário, sobre a qual o método calcula os valores recomendados. Cada mês tem o seu (RN-05). | Renda, receita, pagamento, salário bruto | `MonthlySalary` |
| Tendência do mês | Se o gasto avulso projetado até o fim do mês fica dentro ou fora do recomendado para avulsos (RN-16). | Previsão, termo usado só para a reserva | `monthTrend` |
| Usuário | Pessoa com conta no Finanx. | Cliente | `User` |
| Valor reservado | Soma dos aportes de um mês (RN-17). | Aporte líquido | `monthlyContributions` |
