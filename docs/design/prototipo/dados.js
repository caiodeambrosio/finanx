/*
  Cenários do protótipo, com dados fictícios.
  Os valores vêm dos exemplos das regras de negócio e das histórias: primeiro mês em dezembro de 2026,
  salário de R$ 5.000,00 e janeiro com R$ 150,00 de gastos avulsos feitos e R$ 130,00 de planejados.
*/
window.FinanxDados = (function () {
  "use strict";

  const PESSOA = "pessoa@exemplo.com";
  const OUTRA = "outra@exemplo.com";
  const NOVA = "nova@exemplo.com";

  // [id, categoria, tipo, descrição, valor em centavos, data, pago, parcela]
  const LANCAMENTOS = [
    ["dez-montante", "reserve", "balance", "Montante da reserva", 700000, "2026-12-20"],
    ["dez-aporte", "reserve", "contribution", "Aporte", 100000, "2026-12-20"],
    ["dez-aluguel", "fixed", "expense", "Aluguel", 150000, "2026-12-05", true],
    ["dez-mercado", "fixed", "expense", "Mercado", 70000, "2026-12-08", true],
    ["dez-energia", "fixed", "expense", "Energia", 30000, "2026-12-20", true],
    ["dez-geladeira", "variable", "expense", "Geladeira", 28000, "2026-12-05", true, { purchaseId: "geladeira", number: 9, total: 10 }],
    ["dez-gasolina", "variable", "expense", "Gasolina", 30000, "2026-12-12", true],
    ["dez-academia", "variable", "expense", "Academia", 12000, "2026-12-31", true],
    ["dez-farmacia", "oneOff", "expense", "Farmácia", 10000, "2026-12-15", true],
    ["dez-presentes", "oneOff", "expense", "Presentes de Natal", 38000, "2026-12-22", true],
    ["dez-restaurante", "oneOff", "expense", "Restaurante", 14000, "2026-12-26", true],

    ["jan-aluguel", "fixed", "expense", "Aluguel", 150000, "2027-01-05", true],
    ["jan-mercado", "fixed", "expense", "Mercado", 50000, "2027-01-08", true],
    ["jan-energia", "fixed", "expense", "Energia", 30000, "2027-01-20", false],
    ["jan-geladeira", "variable", "expense", "Geladeira", 28000, "2027-01-05", true, { purchaseId: "geladeira", number: 10, total: 10 }],
    ["jan-gasolina", "variable", "expense", "Gasolina", 30000, "2027-01-08", true],
    ["jan-terapia", "variable", "expense", "Terapia", 20000, "2027-01-15", false],
    ["jan-academia", "variable", "expense", "Academia", 12000, "2027-01-31", false],
    ["jan-cinema", "oneOff", "expense", "Cinema", 5500, "2027-01-03", true],
    ["jan-farmacia", "oneOff", "expense", "Farmácia", 6000, "2027-01-05", true],
    ["jan-padaria", "oneOff", "expense", "Padaria", 3500, "2027-01-07", true],
    ["jan-presente", "oneOff", "expense", "Presente de aniversário", 13000, "2027-01-25", false],
    ["jan-aporte", "reserve", "contribution", "Aporte", 100000, "2027-01-10"],
    ["jan-montante", "reserve", "balance", "Montante da reserva", 800000, "2027-01-10"],

    ["mar-aluguel", "fixed", "expense", "Aluguel", 170000, "2027-03-05", false],
    ["mar-mercado", "fixed", "expense", "Mercado", 50000, "2027-03-08", false],
    ["mar-academia", "variable", "expense", "Academia", 12000, "2027-03-31", false],
    ["mar-obra", "oneOff", "expense", "Material de obra", 19000, "2027-03-15", false],
    ["mar-aporte", "reserve", "contribution", "Aporte", 125000, "2027-03-10"],
  ];

  function contaPessoa() {
    const entries = LANCAMENTOS.map(([id, category, kind, description, amount, date, paid, installment], index) => {
      const entry = { id, seq: index + 1, category, kind, description, amount, date };
      if (kind === "expense") entry.paid = paid;
      if (installment) entry.installment = Object.assign({}, installment);
      return entry;
    });
    return { firstMonth: "2026-12", salaryDone: true, salaries: { "2026-12": 500000 }, entries };
  }

  const SCENARIOS = {
    "meio-do-mes": {
      name: "10 de janeiro de 2027",
      description: "Uso no meio do mês, com lançamentos de dezembro a março.",
      today: "2027-01-10",
      session: PESSOA,
      onboarded: true,
    },
    "virada-do-mes": {
      name: "1º de fevereiro de 2027",
      description: "Mês novo, ainda sem as contas de fevereiro.",
      today: "2027-02-01",
      session: PESSOA,
      onboarded: true,
    },
    "primeiro-acesso": {
      name: "Primeiro acesso",
      description: "App recém-instalado, sem conta neste aparelho.",
      today: "2027-01-10",
      session: null,
      onboarded: false,
    },
    cadastro: {
      name: "Cadastro sem o salário",
      description: "Conta criada, mas o app foi fechado antes do salário e da reserva.",
      today: "2027-01-10",
      session: NOVA,
      onboarded: true,
    },
  };

  const DEFAULT_SCENARIO = "meio-do-mes";

  function createState(id) {
    const scenario = SCENARIOS[id] || SCENARIOS[DEFAULT_SCENARIO];
    const accounts = {};
    accounts[PESSOA] = contaPessoa();
    accounts[OUTRA] = { firstMonth: "2026-11", salaryDone: true, salaries: { "2026-11": 300000 }, entries: [] };
    if (id === "cadastro") accounts[NOVA] = { firstMonth: "2027-01", salaryDone: false, salaries: {}, entries: [] };
    return {
      scenario: SCENARIOS[id] ? id : DEFAULT_SCENARIO,
      today: scenario.today,
      onboarded: scenario.onboarded,
      session: scenario.session,
      accounts,
      seq: 1000,
      loginFailures: {},
    };
  }

  return { SCENARIOS, DEFAULT_SCENARIO, createState, PESSOA, OUTRA };
})();
