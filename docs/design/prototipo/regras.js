/*
  Regras de negócio usadas pelo protótipo (docs/requirements/regras-de-negocio.md).
  Os valores são centavos inteiros (RNF-14). Datas no formato AAAA-MM-DD; meses, AAAA-MM.
  Os nomes seguem a coluna "Nome no código" do glossário.
  É código de protótipo: serve para os números da tela baterem com os exemplos das regras,
  e não é a implementação do app.
*/
window.FinanxRegras = (function () {
  "use strict";

  // RN-01: percentuais fixos do método
  const CATEGORIES = {
    fixed: { name: "Gastos Fixos", short: "Fixos", percent: 50, slug: "fixos", singular: "gasto fixo", examples: "aluguel, energia, financiamento, mercado" },
    variable: { name: "Gastos Variáveis", short: "Variáveis", percent: 15, slug: "variaveis", singular: "gasto variável", examples: "gasolina, academia, terapia, aulas" },
    oneOff: { name: "Gastos Avulsos", short: "Avulsos", percent: 10, slug: "avulsos", singular: "gasto avulso", examples: "lanchonete, farmácia, material de obra" },
    reserve: { name: "Reserva Financeira", short: "Reserva", percent: 25, slug: "reserva", singular: "lançamento da reserva", examples: "aplicação para a reserva de 6 meses" },
  };
  const METHOD_ORDER = ["fixed", "variable", "oneOff", "reserve"];
  const EXPENSE_CATEGORIES = ["fixed", "variable", "oneOff"];
  const MAX_AMOUNT = 999999999; // RN-10: R$ 9.999.999,99
  const MAX_DESCRIPTION = 60; // RN-10

  const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const MONTHS_SHORT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  const pad = (n) => String(n).padStart(2, "0");

  // ---------------------------------------------------------------- datas (RN-03)

  function monthOf(date) {
    return date.slice(0, 7);
  }

  function parseMonth(ym) {
    const [y, m] = ym.split("-").map(Number);
    return { y, m };
  }

  function addMonths(ym, n) {
    const { y, m } = parseMonth(ym);
    const t = y * 12 + (m - 1) + n;
    return `${Math.floor(t / 12)}-${pad((t % 12) + 1)}`;
  }

  function daysInMonth(ym) {
    const { y, m } = parseMonth(ym);
    return new Date(y, m, 0).getDate();
  }

  function dayOf(date) {
    return Number(date.slice(8, 10));
  }

  // Dia do mês, ou o último dia quando o mês não tem esse dia (RN-11 e RN-24)
  function dateIn(ym, day) {
    return `${ym}-${pad(Math.min(day, daysInMonth(ym)))}`;
  }

  function monthStatus(ym, today) {
    const current = monthOf(today);
    if (ym < current) return "past";
    if (ym > current) return "future";
    return "current";
  }

  // Dias decorridos e dias que faltam, contando hoje (glossário)
  function elapsedDays(ym, today) {
    return monthStatus(ym, today) === "current" ? dayOf(today) : daysInMonth(ym);
  }

  function remainingDays(ym, today) {
    const status = monthStatus(ym, today);
    if (status === "future") return daysInMonth(ym);
    if (status === "past") return 0;
    return daysInMonth(ym) - dayOf(today) + 1;
  }

  // ---------------------------------------------------------------- formatos (RNF-16)

  const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

  function money(cents) {
    return brl.format(cents / 100);
  }

  function monthLong(ym) {
    const { y, m } = parseMonth(ym);
    return `${MONTHS[m - 1]} de ${y}`;
  }

  function monthName(ym) {
    return MONTHS[parseMonth(ym).m - 1];
  }

  function monthShort(ym) {
    const { y, m } = parseMonth(ym);
    return `${MONTHS_SHORT[m - 1]} ${y}`;
  }

  function formatDate(date) {
    return `${date.slice(8, 10)}/${date.slice(5, 7)}/${date.slice(0, 4)}`;
  }

  function formatDayMonth(date) {
    return `${date.slice(8, 10)}/${date.slice(5, 7)}`;
  }

  // Duração da reserva em décimos de mês, como "3,4"
  function formatTenths(tenths) {
    return `${Math.floor(tenths / 10)},${tenths % 10}`;
  }

  function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  // ---------------------------------------------------------------- cálculos

  // RN-09: arredonda para o centavo mais próximo, com a metade subindo (valores não negativos)
  function divRound(a, b) {
    return Math.round(a / b);
  }

  const sum = (list) => list.reduce((total, e) => total + e.amount, 0);

  function entriesOf(data, ym, category) {
    return data.entries.filter((e) => monthOf(e.date) === ym && (!category || e.category === category));
  }

  // RN-06: o mês sem salário próprio usa o do mês anterior mais próximo que tenha
  function salaryOf(data, ym) {
    let best = null;
    Object.keys(data.salaries).forEach((month) => {
      if (month <= ym && (best === null || month > best)) best = month;
    });
    return best === null ? 0 : data.salaries[best];
  }

  // RN-07
  function recommendedAmount(data, ym, category) {
    return divRound(salaryOf(data, ym) * CATEGORIES[category].percent, 100);
  }

  // RN-14
  function categoryTotal(data, ym, category) {
    return sum(entriesOf(data, ym, category));
  }

  // RN-13
  function paidOneOff(data, ym) {
    return sum(entriesOf(data, ym, "oneOff").filter((e) => e.paid));
  }

  function plannedOneOff(data, ym) {
    return sum(entriesOf(data, ym, "oneOff").filter((e) => !e.paid));
  }

  function percentOfSalary(data, ym, total) {
    const salary = salaryOf(data, ym);
    return salary > 0 ? Math.round((total * 100) / salary) : null;
  }

  // US-020: gastos fixos e variáveis comparados ao recomendado
  function categorySummary(data, ym, category) {
    const recommended = recommendedAmount(data, ym, category);
    const total = categoryTotal(data, ym, category);
    const entries = entriesOf(data, ym, category);
    return {
      recommended,
      total,
      exceeded: Math.max(total - recommended, 0),
      percent: percentOfSalary(data, ym, total),
      unpaid: entries.filter((e) => !e.paid).length,
      count: entries.length,
    };
  }

  // US-024, RN-15 e RN-16: gastos avulsos, disponível por dia e tendência do mês
  function oneOffSummary(data, ym, today) {
    const recommended = recommendedAmount(data, ym, "oneOff");
    const paid = paidOneOff(data, ym);
    const planned = plannedOneOff(data, ym);
    const total = paid + planned;
    const days = daysInMonth(ym);
    const status = monthStatus(ym, today);
    const left = recommended - paid - planned;
    const summary = {
      status,
      recommended,
      paid,
      planned,
      total,
      exceeded: Math.max(-left, 0),
      recommendedDaily: divRound(recommended, days),
      dailyOneOffAllowance: null,
      dailyAverage: null,
      percent: percentOfSalary(data, ym, total),
    };
    if (status === "past") {
      summary.dailyAverage = divRound(total, days);
    } else {
      summary.dailyOneOffAllowance = left > 0 ? divRound(left, remainingDays(ym, today)) : 0;
    }
    const projection = status === "current" ? divRound(paid * days, elapsedDays(ym, today)) + planned : total;
    summary.monthTrend = {
      projection,
      inside: projection <= recommended,
      over: Math.max(projection - recommended, 0),
    };
    return summary;
  }

  // RN-18: montante do mês, informado pelo usuário
  function reserveBalance(data, ym) {
    const updates = data.entries
      .filter((e) => e.category === "reserve" && e.kind === "balance" && monthOf(e.date) <= ym)
      .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.seq - b.seq));
    if (!updates.length) return null;
    const last = updates[updates.length - 1];
    return { amount: last.amount, date: last.date, updatedInMonth: monthOf(last.date) === ym };
  }

  // RN-17
  function monthlyContributions(data, ym) {
    return sum(entriesOf(data, ym, "reserve").filter((e) => e.kind === "contribution"));
  }

  // RN-20: o mês e os dois anteriores, a partir do primeiro mês
  function averageFixedExpense(data, ym) {
    const months = [addMonths(ym, -2), addMonths(ym, -1), ym].filter((m) => m >= data.firstMonth);
    const total = months.reduce((acc, m) => acc + categoryTotal(data, m, "fixed"), 0);
    return divRound(total, months.length);
  }

  // US-021 a US-023, RN-21 a RN-23
  function reserveSummary(data, ym) {
    const recommended = recommendedAmount(data, ym, "reserve");
    const saved = monthlyContributions(data, ym);
    const balance = reserveBalance(data, ym);
    const amount = balance ? balance.amount : 0;
    const average = averageFixedExpense(data, ym);
    const summary = { recommended, saved, balance, average, coverageTenths: null, goal: null, forecast: null };
    if (average > 0) {
      summary.coverageTenths = Math.floor((amount * 10) / average); // uma casa decimal, sem arredondar para cima
      summary.goal = average * 6;
      if (amount >= summary.goal) {
        summary.forecast = { reached: true };
      } else if (saved > 0) {
        const months = Math.ceil((summary.goal - amount) / saved);
        summary.forecast = { reached: false, months, month: addMonths(ym, months) };
      }
    }
    return summary;
  }

  // US-019: uma aba por mês com lançamentos, mais o mês atual
  function monthsWithTabs(data, today) {
    const months = new Set(data.entries.map((e) => monthOf(e.date)));
    months.add(monthOf(today));
    return Array.from(months)
      .filter((m) => m >= data.firstMonth)
      .sort();
  }

  // ---------------------------------------------------------------- replicar (RN-24)

  function isRecurring(entry) {
    return (entry.category === "fixed" || entry.category === "variable") && !entry.installment;
  }

  function replicationPlan(data, from, to) {
    return {
      copied: entriesOf(data, from).filter(isRecurring),
      removed: entriesOf(data, to).filter(isRecurring),
    };
  }

  // O destino é o mês atual ou um posterior, diferente da origem
  function replicationDestinations(from, today, count) {
    const list = [];
    let month = monthOf(today);
    while (list.length < count) {
      if (month !== from) list.push(month);
      month = addMonths(month, 1);
    }
    return list;
  }

  // US-028: atalho no mês atual ou futuro sem gastos fixos e variáveis, além de parcelas
  function replicationShortcut(data, ym, today) {
    if (monthStatus(ym, today) === "past") return null;
    if (entriesOf(data, ym).some(isRecurring)) return null;
    const previous = addMonths(ym, -1);
    if (previous < data.firstMonth) return null;
    if (!entriesOf(data, previous).some(isRecurring)) return null;
    return previous;
  }

  // ---------------------------------------------------------------- compra parcelada (RN-11)

  function installmentDates(date, start, total) {
    const day = dayOf(date);
    const first = monthOf(date);
    const dates = [];
    for (let n = start; n <= total; n += 1) dates.push(dateIn(addMonths(first, n - start), day));
    return dates;
  }

  return {
    CATEGORIES,
    METHOD_ORDER,
    EXPENSE_CATEGORIES,
    MAX_AMOUNT,
    MAX_DESCRIPTION,
    monthOf,
    addMonths,
    daysInMonth,
    dayOf,
    dateIn,
    monthStatus,
    money,
    monthLong,
    monthName,
    monthShort,
    formatDate,
    formatDayMonth,
    formatTenths,
    capitalize,
    entriesOf,
    salaryOf,
    recommendedAmount,
    categoryTotal,
    categorySummary,
    oneOffSummary,
    reserveBalance,
    reserveSummary,
    monthsWithTabs,
    isRecurring,
    replicationPlan,
    replicationDestinations,
    replicationShortcut,
    installmentDates,
  };
})();
