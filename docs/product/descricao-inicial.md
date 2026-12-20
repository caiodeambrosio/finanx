# Descrição do app Finanx&#32;

Ao acessar o app pela primeira vez o app deve seguir esta trilha:

- **1.** Tela de boas vindas/onboarding, nela é explicado:
  - **1.1.** O objetivo do app:
    - **1.1.1.** Mostrar para o usuário gráficos e totalizadores que ilustram sua saúde financeira no momento. Mostra as categorias em que seu salário se divide ao longo dos meses, compara o total gasto em cada categoria com o total recomendado para cada categoria de acordo com o método financeiro adotado pelo app (Item 1.2). Assim o usuário pode entender quais categorias deve ajustar para atingir o primeiro objetivo de ter uma reserva financeira de no mínimo 6 meses.
    - **1.1.2.** Mostrar para o usuário informações para controlar os gastos avulsos durante o mês. Ele registra os gastos avulsos já realizados ou gastos avulsos que ainda serão realizados no mês atual ou meses futuros para que, com base nisso, possa ver indicadores de gasto avulso diário recomendado X gasto avulso registrado, e outro indicador que mostra se o usuário está tendendo a ficar dentro do orçamento do mês ou se está tendendo estourar o orçamento.
  - **1.2.** O método financeiro utilizado que divide o salário nestas categorias:
    - **1.2.1.** Gastos Fixos: Recomendado = 50%. São gastos recorrentes que não podem deixar de ser pagos: Aluguel, Energia, Agua, Financiamento, Seguro de Saúde, Mercado...
    - **1.2.2.** Gastos Variáveis: Recomendado = 15%. Gastos recorrentes que são uteis no dia a dia mas que podem ser cortados em uma emergencia: Gasolina, Academia, Terapia, Aulas de Inglês...
    - **1.2.3.** Gastos Avulsos: Recomendado = 10%. Gastos não recorrentes: Lanchonete, Material de Construção, Farmacia...
    - **1.2.4.** Reserva Financeira: Recomendado = 25%. Valor aportado em uma conta separada, um CDI por exemplo, para em primeiro lugar compor a reserva financeira de 6 meses do usuário. Em segundo lugar para atingir algum objetivo como guardar um determinado valor para a entrada no financiamento de uma Apartamento.
- **2.** Reconhecimento do usuário, o app solicita:
  - **2.1.** Dados de signUp/signIn
  - **2.2.** Salário atual
  - **2.3.** Reserva financeira atual
  - **2.4.** Outros dados necessários
- **3.** Categorização de Gastos, o app:
  - **3.1.** Solicita os extratos e faturas dos últimos 3 meses
  - **3.2.** Exibe um “game” para a categorização dos lançamentos, exibe “cartas” no estilo Tinder, cada “carta” é referente a um lançamento (ou um conjunto de lançamentos semelhantes, como por exemplo: “EDP Conta de energia” pode se repetir em 3 meses diferentes, mas deve ser categorizada apenas 1 vez) e categoriza entre Fixo, Variável, Avulso e Reserva. Ao arrastar para a “Direita” o usuário “Salva” o lançamento e ao arrastar para a “Esquerda” o usuário descarta o lançamento.
- **4.** Tela Home. Nesta tela o app exibe uma aba para o mês atual e uma para cada mês que tiver lançamentos. No primeiro acesso aparece apenas o mês atual, sem nenhum lançamento. Com o upload de extratos e faturas (depois do MVP, item 6), aparecem também os 3 meses de fatura/extratos fornecidos. Para cada aba o app deve exibir através de Gráficos, Totalizadores ou outros recursos visuais:
  - **4.1.** Indicadores de gastos recorrentes:
    - **4.1.1.** Gasto Fixo (Mes Selecionado) x Gasto Fixo (Recomendado)
    - **4.1.2.** Gasto Variável (Mês Selecionado) x Gasto Variável (Recomendado)
  - **4.2.** Indicadores de reserva financeira:
    - **4.2.1.** Valor Reservado (Mes Selecionado) x Valor Reservado (Recomendado)
    - **4.2.2.** Montante da Reserva (Mes Selecionado)
    - **4.2.3.** Duração da Reserva em meses (Reserva Total/Média de Gasto Fixo últimos 3 meses)
    - **4.2.4.** Previsão de Alcance da reserva de 6 meses (Neste cenário eu alcanço a reserva em 5 meses/Julho de 2027)
  - **4.3.** Indicadores de Gastos avulsos (total de gastos avulsos efetuados + total de gastos avulsos futuros):
    - **4.3.1.** Gasto Avulso (Mes Selecionado) X Gasto Avulso (Recomendado)
    - **4.3.2.** Gasto Avulso Diário (Mes Selecionado) X Gasto Avulso diário (Recomendado)
  - **4.4.** Botão de Replicar: ao pressionar este botao, o app pergunta para qual mês o usuário quer replicar os gastos recorrentes (Fixos e Variáveis) do mês selecionado. Pode ser escolhido qualquer mês futuro. Ao escolher um mês e confirmar a ação, os gastos recorrentes do mês escolhido são apagados e os do mês selecionado são copiados para este mês. Os gastos avulsos e a reserva do mês escolhido são mantidos;
  - **4.5.** Botão de Upload: ao pressionar este botão inicia-se o fluxo de upload do Extrato/Fatura (Item 3) daquele mês selecionado.
    - **4.5.1.** Os lançamentos que o app identificar semelhança com lançamentos de meses anteriores podem ser categorizados automaticamente e os lançamentos que o app nao identificar nenhum par semelhante deve ser exibido no fluxo de categorização (item 3).
    - **4.5.2.** Caso um lançamento que surge do upload de Extrato/Fatura e conflita com um lançamento já registrado naquele mês, deve passar pelo processo de escolha do usuário para saber qual deve ser mantido;
  - **4.6.** Botão de Adicionar: O usuário pode adicionar um único lançamento para o mês selecionado
- **5.** Tela Home: Ao pressionar o gráfico de alguma Categoria o app exibe uma tela com mais detalhes daquela categoria. Para as categorias de Fixo, Variável e Avulso aparece uma tela com:
  - **5.1.** Header que exibe o Mes Selecionado, Gasto Realizado e o Gasto Recomendado.
  - **5.2.** Listagem dos Lançamentos que compoem aquela categoria (Ao pressionar no lançamento ele pode ser editado). As compras no cartão aparecem no mês em que foram feitas (item 10).

## Definições para o MVP

- **6.** Lançamentos: no MVP, todos os lançamentos são registrados manualmente, a partir do mês atual. O lançamento automático, através do upload de extratos e faturas (itens 3 e 4.5), entra numa fase depois do MVP.
- **7.** Plataformas: iOS e Android. No momento não haverá versão web.
- **8.** Salário: o salário considerado é o líquido. Ele pode ser alterado a cada mês, e os valores recomendados de um mês são calculados sobre o salário daquele mês.
- **9.** Percentuais do método: os percentuais do item 1.2 são fixos. O usuário não pode alterá-los.
- **10.** Compras no cartão de crédito: a compra conta no mês em que foi feita, não no mês em que a fatura vence.
- **11.** Compras parceladas: as parcelas são distribuídas uma por mês, a primeira no mês da compra e as demais nos meses seguintes.
- **12.** Resgates da reserva: um resgate feito em um mês reduz o montante da reserva e aparece sinalizado nos indicadores de reserva daquele mês (item 4.2). O MVP não calcula rendimentos da reserva.
- **13.** Detalhe da Reserva: a categoria Reserva não tem tela de detalhe. A tela do item 5 vale só para Fixo, Variável e Avulso.
- **14.** Objetivos além da reserva: o segundo objetivo do item 1.2.4 (ex.: guardar para a entrada de um apartamento) fica fora do MVP.
- **15.** Monetização: ainda não definida. O MVP não tem monetização.
- **16.** Nome: "Finanx" é um nome genérico, usado por enquanto.
