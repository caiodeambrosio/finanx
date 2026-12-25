/*
  Protótipo navegável do Finanx: telas, rotas e interações.
  As telas seguem o inventário e os wireframes da especificação de UX/UI (docs/design/especificacao-de-ux.md).
  Os dados ficam só na aba do navegador (sessionStorage) e voltam ao início com "Reiniciar".
*/
(function () {
  "use strict";

  const R = window.FinanxRegras;
  const D = window.FinanxDados;
  const STORAGE_KEY = "finanx-prototipo";
  const root = document.getElementById("app");
  const announcer = document.getElementById("anuncio");

  const SLUG_TO_CATEGORY = { fixos: "fixed", variaveis: "variable", avulsos: "oneOff", reserva: "reserve" };
  const SLUG_TO_KIND = { aporte: "contribution", montante: "balance" };
  const CATEGORY_ICON = { fixed: "home", variable: "repeat", oneOff: "bag", reserve: "shield" };
  const METHOD_SHADES = { fixed: "#0e5866", variable: "#2b8597", oneOff: "#74b9c6", reserve: "#b7dce3" };
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let state = load() || D.createState(D.DEFAULT_SCENARIO);
  let ui = freshUi();

  function freshUi() {
    return { key: null, overlay: null, overlayOpened: false, form: null, auth: {}, show: {}, scroll: {}, reserveOpen: {}, toast: null, lastPanel: null, focusError: false };
  }

  // ------------------------------------------------------------------ estado

  function save() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* sem armazenamento: o protótipo segue só na memória */
    }
  }

  function load() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function loadScenario(id) {
    state = D.createState(id);
    ui = freshUi();
    save();
  }

  function account() {
    return state.session ? state.accounts[state.session] || null : null;
  }

  function currentMonth() {
    return R.monthOf(state.today);
  }

  function nextSeq() {
    state.seq += 1;
    return state.seq;
  }

  function findEntry(id) {
    const acc = account();
    return acc ? acc.entries.find((e) => e.id === id) : null;
  }

  // ------------------------------------------------------------------ utilidades de HTML

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  const ICONS = {
    chevronRight: '<path d="M9 5.5 15.5 12 9 18.5"/>',
    chevronLeft: '<path d="M15 5.5 8.5 12l6.5 6.5"/>',
    chevronDown: '<path d="M5.5 9 12 15.5 18.5 9"/>',
    chevronUp: '<path d="M5.5 15 12 8.5l6.5 6.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    help: '<circle cx="12" cy="12" r="9.25"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7"/><path d="M12 17.2h.01"/>',
    info: '<circle cx="12" cy="12" r="9.25"/><path d="M12 11v5.5"/><path d="M12 7.6h.01"/>',
    warning: '<path d="M10.3 4.2 2.6 17.6a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5"/><path d="M12 17.2h.01"/>',
    check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9.25"/><path d="M8 12.3l2.7 2.7L16.2 9.5"/>',
    trendUp: '<path d="M3.5 17 9 11.5l4 4 7.5-7.5"/><path d="M15 8h5.5v5.5"/>',
    chart: '<path d="M5 20v-8M12 20V5M19 20v-5" stroke-width="2.6"/>',
    user: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V20a.5.5 0 0 1-.5.5H15v-6H9v6H4.5A.5.5 0 0 1 4 20z"/>',
    repeat: '<path d="M17 3.5 20.5 7 17 10.5"/><path d="M3.5 11V9.5A2.5 2.5 0 0 1 6 7h14.5"/><path d="M7 20.5 3.5 17 7 13.5"/><path d="M20.5 13v1.5A2.5 2.5 0 0 1 18 17H3.5"/>',
    bag: '<path d="M5.5 8h13l-1 12.5h-11z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    shield: '<path d="M12 3.2 19 6v5.4c0 4.3-2.9 8-7 9.4-4.1-1.4-7-5.1-7-9.4V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    calendar: '<rect x="3.75" y="5" width="16.5" height="15.5" rx="2.5"/><path d="M3.75 10h16.5M8 3v4M16 3v4"/>',
    receipt: '<path d="M6 3.5h12v17l-2.5-1.5-2 1.5-1.5-1.2-1.5 1.2-2-1.5L6 20.5z"/><path d="M9 8h6M9 12h6"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  };

  function icon(name, cls) {
    return `<svg class="${cls || "icon"}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
  }

  function errorHtml(errors, field) {
    if (!errors || !errors[field]) return "";
    return `<p class="error" id="e-${field}">${icon("warning")}<span>${esc(errors[field])}</span></p>`;
  }

  function describedBy(errors, field, help) {
    const ids = [];
    if (help) ids.push(help);
    if (errors && errors[field]) ids.push(`e-${field}`);
    return ids.length ? ` aria-describedby="${ids.join(" ")}"` : "";
  }

  function invalid(errors, field) {
    return errors && errors[field] ? ' aria-invalid="true"' : "";
  }

  function moneyFromDigits(digits) {
    return digits === "" || digits == null ? "" : R.money(Number(digits));
  }

  function plural(n, one, many) {
    return n === 1 ? one : many;
  }

  // ------------------------------------------------------------------ rotas

  function parseHash() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = raw.split("?");
    return { path, parts: path.split("/").filter(Boolean), query: new URLSearchParams(qs || "") };
  }

  function depth() {
    return (history.state && history.state.depth) || 0;
  }

  function go(path) {
    history.pushState({ depth: depth() + 1 }, "", "#" + path);
    render();
  }

  function replace(path) {
    history.replaceState({ depth: depth() }, "", "#" + path);
    render();
  }

  function back(fallback) {
    if (depth() > 0) history.back();
    else replace(fallback || startRoute());
  }

  function currentPath() {
    return location.hash.replace(/^#/, "") || "/";
  }

  function startRoute() {
    if (!state.onboarded) return "/boas-vindas/1";
    const acc = account();
    if (!acc) return "/entrar";
    if (!acc.salaryDone) return "/salario-e-reserva";
    return "/painel/" + currentMonth();
  }

  const KNOWN = ["boas-vindas", "criar-conta", "entrar", "recuperar-senha", "nova-senha", "salario-e-reserva", "painel", "metodo", "detalhe", "lancamento", "conta", "documentos"];
  const LOGGED_AREA = ["painel", "metodo", "detalhe", "lancamento", "conta"];

  function guard(route) {
    const [first, a, b] = route.parts;
    if (!first || !KNOWN.includes(first)) return startRoute();
    const acc = account();
    if (LOGGED_AREA.includes(first)) {
      if (!acc) return "/entrar";
      if (!acc.salaryDone) return "/salario-e-reserva";
    }
    if (first === "salario-e-reserva") {
      if (!acc) return "/entrar";
      if (acc.salaryDone) return "/painel/" + currentMonth();
    }
    if (first === "boas-vindas" && a !== "1" && a !== "2") return "/boas-vindas/1";
    if (first === "documentos" && a !== "privacidade" && a !== "termos") return startRoute();
    if (first === "conta" && a && !["email", "senha", "excluir"].includes(a)) return "/conta";
    if (first === "painel" && !R.monthsWithTabs(acc, state.today).includes(a)) return "/painel/" + currentMonth();
    if (first === "detalhe") {
      const category = SLUG_TO_CATEGORY[a];
      if (!category || category === "reserve" || !R.monthsWithTabs(acc, state.today).includes(b)) return "/painel/" + currentMonth();
    }
    if (first === "lancamento" && a !== "novo" && !findEntry(a)) return "/painel/" + currentMonth();
    return null;
  }

  // Ao entrar numa tela, prepara o estado dela
  function enterScreen(route) {
    const [first, a] = route.parts;
    const q = route.query;
    ui.overlay = null;
    ui.auth = {};
    ui.show = {};
    if (first !== "lancamento") ui.form = null;
    if (first === "lancamento") {
      ui.form = a === "novo" ? newEntryForm(q) : editEntryForm(findEntry(a), q);
      if (a !== "novo" && q.get("excluir") === "sim") startDelete();
    }
    if (first === "painel") {
      if (q.get("reserva") === "aberta") ui.reserveOpen[a] = true;
      if (q.get("abrir") === "salario") openSalary(a);
      if (q.get("abrir") === "replicar") openReplicate(a);
    }
  }

  // ------------------------------------------------------------------ desenho

  function focusSelector(el) {
    if (!el || !root.contains(el) || el === document.body) return null;
    if (el.id) return "#" + el.id;
    const d = el.dataset || {};
    if (!d.action) return null;
    let selector = `[data-action="${d.action}"]`;
    ["id", "month", "category", "kind", "scope"].forEach((k) => {
      if (d[k]) selector += `[data-${k}="${d[k]}"]`;
    });
    return selector;
  }

  function render() {
    const route = parseHash();
    const scenario = route.query.get("cenario");
    if (scenario && scenario !== state.scenario && D.SCENARIOS[scenario]) loadScenario(scenario);
    const redirect = guard(route);
    if (redirect) {
      history.replaceState({ depth: depth() }, "", "#" + redirect);
      render();
      return;
    }
    const key = route.path;
    const sameScreen = key === ui.key;
    const oldBody = root.querySelector(".screen-body");
    if (oldBody && ui.key) ui.scroll[ui.key] = oldBody.scrollTop;
    const keepFocus = sameScreen ? focusSelector(document.activeElement) : null;
    if (!sameScreen) enterScreen(route);

    const screen = screenFor(route);
    root.innerHTML = screen.html + overlayHtml() + toastHtml(screen.tabs);

    const body = root.querySelector(".screen-body");
    if (body && ui.scroll[key] != null) body.scrollTop = ui.scroll[key];
    const tabs = root.querySelector(".month-tabs");
    const selectedTab = tabs && tabs.querySelector('[aria-selected="true"]');
    if (selectedTab) tabs.scrollLeft = selectedTab.offsetLeft - tabs.clientWidth / 2 + selectedTab.clientWidth / 2;

    ui.key = key;
    placeFocus(sameScreen, keepFocus);
    renderReview();
  }

  function placeFocus(sameScreen, keepFocus) {
    const overlay = root.querySelector(".overlay");
    if (ui.focusError) {
      ui.focusError = false;
      const target = root.querySelector('[aria-invalid="true"]');
      if (target) {
        target.focus({ preventScroll: false });
        return;
      }
    }
    if (overlay && ui.overlayOpened) {
      ui.overlayOpened = false;
      const target = overlay.querySelector("[data-autofocus]") || overlay.querySelector("[tabindex='-1']");
      if (target) target.focus({ preventScroll: true });
      return;
    }
    if (sameScreen) {
      const target = keepFocus && root.querySelector(keepFocus);
      if (target) target.focus({ preventScroll: true });
      return;
    }
    const target = root.querySelector(".screen [data-autofocus]") || root.querySelector(".screen h1");
    if (target) target.focus({ preventScroll: true });
  }

  function screenFor(route) {
    const [first, a, b] = route.parts;
    const q = route.query;
    switch (first) {
      case "boas-vindas":
        return welcomeScreen(Number(a));
      case "criar-conta":
        return createAccountScreen();
      case "entrar":
        return signInScreen();
      case "recuperar-senha":
        return recoverScreen();
      case "nova-senha":
        return newPasswordScreen(q.get("link") === "expirado");
      case "salario-e-reserva":
        return initialNumbersScreen();
      case "painel":
        return panelScreen(a);
      case "metodo":
        return methodScreen(q.get("volta"));
      case "detalhe":
        return detailScreen(SLUG_TO_CATEGORY[a], b);
      case "lancamento":
        return entryScreen();
      case "conta":
        if (a === "email") return changeEmailScreen();
        if (a === "senha") return changePasswordScreen();
        if (a === "excluir") return deleteAccountScreen();
        return accountScreen();
      case "documentos":
        return documentScreen(a);
      default:
        return { html: "" };
    }
  }

  function screen(options) {
    const tabs = options.tabs || null;
    const classes = ["screen", options.white ? "screen--white" : "", tabs ? "screen--tabs" : ""].join(" ");
    return {
      tabs,
      html: `<div class="${classes}">${options.top || ""}<main class="screen-body${options.flush ? " screen-body--flush" : ""}">${options.body}</main>${options.footer || ""}${tabs ? tabbar(tabs) : ""}${options.fab || ""}</div>`,
    };
  }

  function tabbar(active) {
    const panel = "/painel/" + (ui.lastPanel || currentMonth());
    return `<nav class="tabbar" aria-label="Navegação principal">
      <a class="tab" href="#${panel}" data-replace ${active === "painel" ? 'aria-current="page"' : ""}>${icon("chart")}Painel</a>
      <a class="tab" href="#/conta" data-replace ${active === "conta" ? 'aria-current="page"' : ""}>${icon("user")}Conta</a>
    </nav>`;
  }

  function backBar(label, fallback) {
    return `<div class="topbar"><button type="button" class="nav-btn" data-action="back" data-fallback="${esc(fallback)}">${icon("chevronLeft")}${esc(label)}</button></div>`;
  }

  function passwordField(id, label, bind, errors, options) {
    const opts = options || {};
    const shown = !!ui.show[id];
    const help = opts.help ? `<p class="help" id="h-${id}">${esc(opts.help)}</p>` : "";
    return `<div class="field">
      <label class="field-label" for="${id}">${esc(label)}</label>
      <div class="input-wrap">
        <input id="${id}" class="input input--with-end" type="${shown ? "text" : "password"}" data-bind="${bind}" value="${esc(getPath(bind) || "")}" autocomplete="${opts.autocomplete || "current-password"}" maxlength="64" placeholder="${esc(opts.placeholder || "")}"${invalid(errors, opts.field || id)}${describedBy(errors, opts.field || id, opts.help ? "h-" + id : "")}>
        <span class="input-end"><button type="button" class="link-btn" data-action="toggle-show" data-id="${id}" aria-pressed="${shown}">${shown ? "Ocultar" : "Mostrar"}</button></span>
      </div>
      ${help}${errorHtml(errors, opts.field || id)}
    </div>`;
  }

  function emailField(id, label, bind, errors, field) {
    return `<div class="field">
      <label class="field-label" for="${id}">${esc(label)}</label>
      <input id="${id}" class="input" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="nome@exemplo.com" data-bind="${bind}" value="${esc(getPath(bind) || "")}"${invalid(errors, field)}${describedBy(errors, field)}>
      ${errorHtml(errors, field)}
    </div>`;
  }

  function moneyField(id, label, bind, errors, field, help) {
    return `<div class="field">
      <label class="field-label" for="${id}">${esc(label)}</label>
      <input id="${id}" class="input num" type="text" inputmode="numeric" autocomplete="off" placeholder="R$ 0,00" data-money="${bind}" value="${esc(moneyFromDigits(getPath(bind)))}"${invalid(errors, field)}${describedBy(errors, field, help ? "h-" + id : "")}>
      ${help ? `<p class="help" id="h-${id}">${esc(help)}</p>` : ""}
      ${errorHtml(errors, field)}
    </div>`;
  }

  function getPath(path) {
    const [scope, key] = path.split(".");
    const target = scope === "form" ? ui.form : scope === "overlay" ? ui.overlay : ui.auth;
    return target ? target[key] : undefined;
  }

  function setPath(path, value) {
    const [scope, key] = path.split(".");
    const target = scope === "form" ? ui.form : scope === "overlay" ? ui.overlay : ui.auth;
    if (target) target[key] = value;
  }

  // ------------------------------------------------------------------ boas-vindas e método

  function illustration() {
    const r = 52;
    const c = 2 * Math.PI * r;
    const cx = 100;
    const cy = 100;
    let offset = 0;
    const segments = R.METHOD_ORDER.map((category) => {
      const length = (c * R.CATEGORIES[category].percent) / 100;
      const circle = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${METHOD_SHADES[category]}" stroke-width="24" stroke-dasharray="${(length - 3).toFixed(2)} ${(c - length + 3).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
      offset += length;
      return circle;
    }).join("");
    return `<svg class="illustration" viewBox="0 0 350 200" aria-hidden="true" focusable="false">
      <rect width="350" height="200" rx="24" fill="#ecf6f8"/>
      ${segments}
      <text x="${cx}" y="${cy + 8}" text-anchor="middle" font-size="22" font-weight="700" fill="#0e5866">R$</text>
      <rect x="186" y="34" width="140" height="62" rx="14" fill="#fff"/>
      <rect x="200" y="48" width="60" height="7" rx="3.5" fill="#c9dde2"/>
      <text x="200" y="81" font-size="18" font-weight="700" fill="#15242b">R$ 10,00</text>
      <text x="282" y="81" font-size="12" fill="#4a5b63">por dia</text>
      <rect x="186" y="106" width="140" height="62" rx="14" fill="#fff"/>
      <g transform="translate(198 121) scale(1.25)" fill="none" stroke="#0e5866" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS.shield}</g>
      <text x="234" y="135" font-size="15" font-weight="700" fill="#15242b">6 meses</text>
      <rect x="234" y="146" width="78" height="7" rx="3.5" fill="#e3eaec"/>
      <rect x="234" y="146" width="50" height="7" rx="3.5" fill="#136b7b"/>
    </svg>`;
  }

  function methodContent() {
    const split = R.METHOD_ORDER.map((c) => `<span style="flex:${R.CATEGORIES[c].percent};background:${METHOD_SHADES[c]}"></span>`).join("");
    const items = R.METHOD_ORDER.map((c) => {
      const cat = R.CATEGORIES[c];
      return `<li class="method-item">
        <span class="method-percent">${cat.percent}%</span>
        <div><strong>${icon(CATEGORY_ICON[c])}${cat.name}</strong><p>${cat.examples}</p></div>
      </li>`;
    }).join("");
    return `<div class="method-split" aria-hidden="true">${split}</div>
      <ul class="method-list">${items}</ul>
      <p class="method-note">${icon("info")}<span>Os percentuais são fixos: o app compara cada mês com eles.</span></p>`;
  }

  function welcomeScreen(step) {
    const top = `<div class="welcome-skip"><button type="button" class="nav-btn" data-action="welcome-done">Pular</button></div>`;
    const dots = `<div class="dots" aria-hidden="true"><span ${step === 1 ? 'aria-current="step"' : ""}></span><span ${step === 2 ? 'aria-current="step"' : ""}></span></div>`;
    if (step === 1) {
      return screen({
        white: true,
        top,
        body: `${illustration()}
          <h1 class="title-1" tabindex="-1"><span class="visually-hidden">Passo 1 de 2. </span>Saiba para onde vai o seu salário</h1>
          <ul class="goal-list">
            <li><span class="cat-icon">${icon("shield")}</span><div><strong>Reserva de emergência</strong><p>Veja quanto cada categoria consumiu do recomendado e quando a sua reserva chega a 6 meses de gastos fixos.</p></div></li>
            <li><span class="cat-icon">${icon("calendar")}</span><div><strong>Gastos do dia a dia</strong><p>Saiba quanto ainda pode gastar por dia com gastos avulsos até o fim do mês.</p></div></li>
          </ul>`,
        footer: `<div class="screen-footer">${dots}<button type="button" class="btn btn--primary" data-action="go" data-to="/boas-vindas/2">Avançar</button></div>`,
      });
    }
    return screen({
      white: true,
      top,
      body: `<h1 class="title-1" tabindex="-1"><span class="visually-hidden">Passo 2 de 2. </span>Um método simples</h1>
        <p class="lead">O salário líquido de cada mês é dividido em quatro categorias, cada uma com um percentual recomendado:</p>
        ${methodContent()}`,
      footer: `<div class="screen-footer">${dots}<button type="button" class="btn btn--primary" data-action="welcome-done">Começar</button></div>`,
    });
  }

  function methodScreen(volta) {
    return screen({
      white: true,
      top: `<div class="topbar topbar--bordered"><span class="topbar-side"></span><h1 class="topbar-title" tabindex="-1">O método</h1><span class="topbar-side topbar-side--end"><button type="button" class="nav-btn" data-action="back" data-fallback="${esc(volta || "/painel/" + currentMonth())}" aria-label="Fechar">${icon("close")}</button></span></div>`,
      body: `<p class="lead" style="margin-top:16px">O salário líquido de cada mês é dividido em quatro categorias, cada uma com um percentual recomendado:</p>${methodContent()}`,
    });
  }

  // ------------------------------------------------------------------ antes de entrar

  function createAccountScreen() {
    const f = ui.auth;
    const errors = f.errors || {};
    const exists = f.exists
      ? `<div class="callout callout--info" role="alert">${icon("info")}<div><strong>Já existe uma conta com este e-mail</strong><p>Entre na conta ou recupere a senha.</p>
          <button type="button" class="link-btn" data-action="go" data-to="/entrar">Entrar</button>
          <button type="button" class="link-btn" data-action="go" data-to="/recuperar-senha" style="margin-left:16px">Recuperar a senha</button></div></div>`
      : "";
    return screen({
      white: true,
      body: `<form data-submit="create-account" novalidate>
          <h1 class="title-1" tabindex="-1" style="margin-top:28px">Crie a sua conta</h1>
          <p class="lead">Os seus dados ficam guardados na conta, e você os acessa de qualquer aparelho.</p>
          ${exists}
          ${emailField("f-email", "E-mail", "auth.email", errors, "email")}
          ${passwordField("f-password", "Senha", "auth.password", errors, { field: "password", autocomplete: "new-password", placeholder: "Pelo menos 8 caracteres" })}
          <div class="checkbox-row">
            <button type="button" class="checkbox" role="checkbox" id="f-accept" aria-checked="${!!f.accepted}" aria-labelledby="l-accept" data-action="toggle-accept"${invalid(errors, "accept")}${describedBy(errors, "accept")}><span class="checkbox-box">${icon("check")}</span></button>
            <span class="checkbox-label" id="l-accept" data-action="toggle-accept">Li e aceito a <a class="inline-link" href="#/documentos/privacidade">Política de Privacidade</a> e os <a class="inline-link" href="#/documentos/termos">Termos de Uso</a>.</span>
          </div>
          ${errorHtml(errors, "accept")}
          <div style="margin-top:24px"><button type="submit" class="btn btn--primary">Criar conta</button></div>
        </form>`,
      footer: `<div class="screen-footer"><p class="footer-switch">Já tem conta? <button type="button" class="link-btn" data-action="go" data-to="/entrar">Entrar</button></p></div>`,
    });
  }

  function signInScreen() {
    const f = ui.auth;
    const errors = f.errors || {};
    let alert = "";
    if (f.blockedUntil) {
      alert = `<div class="callout callout--danger" role="alert">${icon("warning")}<div><strong>Muitas tentativas erradas</strong><p>Por segurança, tente de novo às ${esc(f.blockedUntil)}.</p></div></div>`;
    } else if (f.wrong) {
      alert = `<div class="callout callout--danger" role="alert">${icon("warning")}<div><strong>E-mail ou senha incorretos</strong><p>Confira os dois e tente de novo.</p></div></div>`;
    }
    return screen({
      white: true,
      body: `<form data-submit="sign-in" novalidate>
          <h1 class="title-1" tabindex="-1" style="margin-top:28px">Entre na sua conta</h1>
          ${alert}
          ${emailField("f-email", "E-mail", "auth.email", errors, "email")}
          ${passwordField("f-password", "Senha", "auth.password", errors, { field: "password" })}
          <button type="button" class="link-btn" data-action="go" data-to="/recuperar-senha">Esqueci a senha</button>
          <div style="margin-top:12px"><button type="submit" class="btn btn--primary">Entrar</button></div>
        </form>`,
      footer: `<div class="screen-footer"><p class="footer-switch">Ainda não tem conta? <button type="button" class="link-btn" data-action="go" data-to="/criar-conta">Criar conta</button></p></div>`,
    });
  }

  function recoverScreen() {
    const f = ui.auth;
    const errors = f.errors || {};
    if (f.sent) {
      return screen({
        white: true,
        top: backBar("Entrar", "/entrar"),
        body: `<h1 class="title-1" tabindex="-1">Confira o seu e-mail</h1>
          <div class="callout callout--info">${icon("mail")}<p>Se houver uma conta com <strong style="display:inline">${esc(f.sent)}</strong>, você vai receber um e-mail com um link para criar uma nova senha. O link vale por 1 hora.</p></div>
          <div style="margin-top:24px"><button type="button" class="btn btn--secondary" data-action="back" data-fallback="/entrar">Voltar para Entrar</button></div>`,
      });
    }
    return screen({
      white: true,
      top: backBar("Entrar", "/entrar"),
      body: `<form data-submit="send-reset" novalidate>
          <h1 class="title-1" tabindex="-1">Recuperar a senha</h1>
          <p class="lead">Informe o e-mail da conta. Se houver uma conta com ele, você recebe um link para criar uma nova senha.</p>
          ${emailField("f-email", "E-mail", "auth.email", errors, "email")}
          <div style="margin-top:24px"><button type="submit" class="btn btn--primary">Enviar link</button></div>
        </form>`,
    });
  }

  function newPasswordScreen(expired) {
    const errors = ui.auth.errors || {};
    if (expired) {
      return screen({
        white: true,
        body: `<h1 class="title-1" tabindex="-1" style="margin-top:28px">Este link não vale mais</h1>
          <p class="lead">O link para criar uma nova senha vale por 1 hora e só pode ser usado uma vez. Peça um novo link para continuar.</p>
          <button type="button" class="btn btn--primary" data-action="go" data-to="/recuperar-senha">Pedir um novo link</button>`,
      });
    }
    return screen({
      white: true,
      body: `<form data-submit="save-new-password" novalidate>
          <h1 class="title-1" tabindex="-1" style="margin-top:28px">Crie uma nova senha</h1>
          <p class="lead">Depois de salvar, entre com a nova senha. As sessões abertas em outros aparelhos são encerradas.</p>
          ${passwordField("f-password", "Nova senha", "auth.password", errors, { field: "password", autocomplete: "new-password", help: "De 8 a 64 caracteres." })}
          <div style="margin-top:24px"><button type="submit" class="btn btn--primary">Salvar nova senha</button></div>
        </form>`,
    });
  }

  function initialNumbersScreen() {
    const errors = ui.auth.errors || {};
    return screen({
      white: true,
      body: `<form data-submit="save-initial" novalidate>
          <h1 class="title-1" tabindex="-1" style="margin-top:28px">Agora, os seus números</h1>
          <p class="lead">Com eles, o app calcula quanto o método recomenda para cada categoria e a situação da sua reserva.</p>
          ${moneyField("f-salary", "Salário líquido deste mês", "auth.salary", errors, "salary", "O que você recebe depois dos descontos. Dá para mudar a cada mês.")}
          ${moneyField("f-reserve", "Quanto já tem guardado para a reserva", "auth.reserve", errors, "reserve", "Se ainda não tem nada guardado, informe R$ 0,00.")}
          <div style="margin-top:24px"><button type="submit" class="btn btn--primary">Começar</button></div>
        </form>`,
    });
  }

  // ------------------------------------------------------------------ painel do mês

  function barHtml(segments, recommended, label) {
    const total = segments.reduce((acc, s) => acc + s.value, 0);
    const scale = Math.max(total, recommended, 1);
    let start = 0;
    let parts = "";
    segments.forEach((s) => {
      if (s.value <= 0) return;
      const end = start + s.value;
      const pieces = [];
      if (start < recommended) pieces.push([start, Math.min(end, recommended), false]);
      if (end > recommended) pieces.push([Math.max(start, recommended), end, true]);
      pieces.forEach(([from, to, over]) => {
        const left = ((from / scale) * 100).toFixed(3);
        const width = (((to - from) / scale) * 100).toFixed(3);
        parts += `<span class="bar-seg${s.planned ? " bar-seg--planned" : ""}${over ? " bar-seg--over" : ""}" style="left:${left}%;width:${width}%"></span>`;
      });
      start = end;
    });
    const marker = total > recommended && recommended > 0 ? `<span class="bar-marker" style="left:${((recommended / scale) * 100).toFixed(3)}%"></span>` : "";
    return `<div class="bar" role="img" aria-label="${esc(label)}"><div class="bar-track">${parts}</div>${marker}</div>`;
  }

  function exceededNotice(amount) {
    return amount > 0 ? `<p class="notice notice--danger">${icon("warning")}<span>Ultrapassou o recomendado em ${R.money(amount)}</span></p>` : "";
  }

  function cardHead(category, title, end) {
    return `<span class="cat-icon">${icon(CATEGORY_ICON[category])}</span><span class="card-title">${title}</span>${end}`;
  }

  function oneOffCard(acc, ym) {
    const s = R.oneOffSummary(acc, ym, state.today);
    const label = `Gastos Avulsos: ${R.money(s.total)} de ${R.money(s.recommended)} recomendados. Feitos ${R.money(s.paid)}, planejados ${R.money(s.planned)}.`;
    let daily;
    if (s.status === "past") {
      daily = `<div><span class="metric-label">Média diária</span><span class="metric-value metric-value--big">${R.money(s.dailyAverage)}</span></div>`;
    } else {
      daily = `<div><span class="metric-label">Disponível por dia</span><span class="metric-value metric-value--big">${R.money(s.dailyOneOffAllowance)}</span></div>`;
    }
    const t = s.monthTrend;
    let trend;
    if (s.status === "past") {
      trend = t.inside
        ? `<span class="trend trend--inside">${icon("checkCircle")}<span>Fechou dentro do recomendado</span></span>`
        : `<span class="trend trend--outside">${icon("trendUp")}<span>Fechou fora do recomendado</span></span>`;
    } else if (t.inside) {
      trend = `<span class="trend trend--inside">${icon("checkCircle")}<span>Tende a fechar dentro: ${R.money(t.projection)}</span></span>`;
    } else if (s.status === "future") {
      trend = `<span class="trend trend--outside">${icon("trendUp")}<span>Tende a fechar fora do recomendado</span></span>`;
    } else {
      trend = `<span class="trend trend--outside">${icon("trendUp")}<span>Tende a fechar fora: ${R.money(t.projection)}</span></span><span class="metric-sub">${R.money(t.over)} acima do recomendado</span>`;
    }
    return `<a class="card" href="#/detalhe/avulsos/${ym}">
      <h2 class="card-head">${cardHead("oneOff", "Gastos Avulsos", icon("chevronRight", "icon icon-end"))}</h2>
      <p class="amount-row"><span class="amount">${R.money(s.total)}</span><span class="amount-of">de ${R.money(s.recommended)}</span></p>
      ${barHtml([{ value: s.paid }, { value: s.planned, planned: true }], s.recommended, label)}
      <div class="legend" aria-hidden="true"><span><i class="swatch"></i>Feitos ${R.money(s.paid)}</span><span><i class="swatch swatch--planned"></i>Planejados ${R.money(s.planned)}</span></div>
      ${exceededNotice(s.exceeded)}
      <div class="card-section metrics">
        ${daily}
        <div><span class="metric-label">Recomendado por dia</span><span class="metric-value metric-value--regular">${R.money(s.recommendedDaily)}</span></div>
      </div>
      <div class="card-section"><span class="metric-label">Tendência do mês</span>${trend}</div>
    </a>`;
  }

  function percentCaption(category, percent) {
    const recommended = R.CATEGORIES[category].percent;
    return percent === null ? `Sem salário neste mês · recomendado ${recommended}%` : `${percent}% do salário · recomendado ${recommended}%`;
  }

  function categoryCard(acc, ym, category) {
    const s = R.categorySummary(acc, ym, category);
    const cat = R.CATEGORIES[category];
    const label = `${cat.name}: ${R.money(s.total)} de ${R.money(s.recommended)} recomendados.`;
    return `<a class="card" href="#/detalhe/${cat.slug}/${ym}">
      <h2 class="card-head">${cardHead(category, cat.name, icon("chevronRight", "icon icon-end"))}</h2>
      <p class="amount-row"><span class="amount">${R.money(s.total)}</span><span class="amount-of">de ${R.money(s.recommended)}</span></p>
      ${barHtml([{ value: s.total }], s.recommended, label)}
      <p class="card-caption">${percentCaption(category, s.percent)}</p>
      ${exceededNotice(s.exceeded)}
    </a>`;
  }

  function reserveCard(acc, ym) {
    const s = R.reserveSummary(acc, ym);
    const open = !!ui.reserveOpen[ym];
    const label = `Reserva Financeira: ${R.money(s.saved)} guardados de ${R.money(s.recommended)} recomendados.`;
    let list = "";
    if (open) {
      const entries = R.entriesOf(acc, ym, "reserve").sort(byDate);
      list = entries.length
        ? `<ul class="reserve-list">${entries
            .map(
              (e) => `<li><button type="button" class="reserve-item" data-action="edit-entry" data-id="${e.id}">
                <span class="entry-text"><span class="entry-title">${esc(e.description)}</span><span class="entry-sub">${R.formatDate(e.date)}${e.description === defaultDescription(e.kind) ? "" : e.kind === "balance" ? " · Montante" : " · Aporte"}</span></span>
                <span class="entry-amount">${R.money(e.amount)}</span>${icon("chevronRight")}</button></li>`
            )
            .join("")}</ul>`
        : `<p class="reserve-empty">Nenhum aporte nem atualização do montante neste mês.</p>`;
      list = `<div class="card-section" id="lista-reserva"><p class="reserve-list-title">Lançamentos do mês</p>${list}</div>`;
    }
    const balance = s.balance;
    let balanceSub;
    if (!balance) balanceSub = `<span class="metric-sub">nenhum montante informado</span>`;
    else if (balance.updatedInMonth) balanceSub = `<span class="metric-sub">atualizado em ${R.formatDayMonth(balance.date)}</span>`;
    else balanceSub = `<button type="button" class="notice-btn" data-action="new-entry" data-category="reserve" data-kind="balance">${icon("warning")}<span>Não atualizado neste mês. <u>Atualizar</u></span></button>`;
    const amountCell = `<div><span class="metric-label">Montante</span><span class="metric-value">${R.money(balance ? balance.amount : 0)}</span>${balanceSub}</div>`;
    let rest;
    if (s.average === 0) {
      rest = `<div style="grid-column:1 / -1"><span class="metric-label">Duração e previsão da reserva</span><p class="metric-invite">Registre os gastos fixos para ver por quantos meses a reserva cobre esses gastos e quando ela chega a 6 meses.</p><button type="button" class="link-btn" data-action="new-entry" data-category="fixed">Registrar um gasto fixo</button></div>`;
      rest = `<div style="grid-row:1;grid-column:2"><span class="metric-label">Duração da reserva</span><span class="metric-value">—</span><span class="metric-sub">sem gastos fixos</span></div>${rest}`;
    } else {
      let forecast;
      if (s.forecast && s.forecast.reached) {
        forecast = `<span class="metric-value">Alcançada</span><span class="metric-sub">a reserva já cobre 6 meses</span>`;
      } else if (s.forecast) {
        forecast = `<span class="metric-value">${R.monthLong(s.forecast.month)}</span><span class="metric-sub">em ${s.forecast.months} ${plural(s.forecast.months, "mês", "meses")}, neste ritmo</span>`;
      } else {
        forecast = `<p class="metric-invite">Registre o aporte do mês para ver a previsão.</p><button type="button" class="link-btn" data-action="new-entry" data-category="reserve" data-kind="contribution">Registrar aporte</button>`;
      }
      rest = `<div><span class="metric-label">Duração da reserva</span><span class="metric-value">${R.formatTenths(s.coverageTenths)} meses</span><span class="metric-sub">de gastos fixos</span></div>
        <div><span class="metric-label">Meta de 6 meses</span><span class="metric-value">${R.money(s.goal)}</span></div>
        <div><span class="metric-label">Previsão</span>${forecast}</div>`;
    }
    return `<section class="card" aria-labelledby="titulo-reserva">
      <h2 class="card-heading" style="margin:0"><button type="button" class="card-head" id="titulo-reserva" data-action="toggle-reserve" data-month="${ym}" aria-expanded="${open}">${cardHead("reserve", "Reserva Financeira", icon(open ? "chevronUp" : "chevronDown", "icon icon-end"))}</button></h2>
      <span class="metric-label" style="margin-top:8px">Guardado no mês</span>
      <p class="amount-row" style="margin-top:2px"><span class="amount">${R.money(s.saved)}</span><span class="amount-of">de ${R.money(s.recommended)}</span></p>
      ${barHtml([{ value: s.saved }], s.recommended, label)}
      ${list}
      <div class="card-section metrics">${amountCell}${rest}</div>
    </section>`;
  }

  function byDate(a, b) {
    return a.date < b.date ? -1 : a.date > b.date ? 1 : a.seq - b.seq;
  }

  function panelScreen(ym) {
    const acc = account();
    ui.lastPanel = ym;
    const tabs = R.monthsWithTabs(acc, state.today);
    const cm = currentMonth();
    const pills = tabs
      .map((m) => `<button type="button" class="pill" role="tab" aria-selected="${m === ym}" data-action="month" data-month="${m}" aria-label="${R.monthLong(m)}${m === cm ? ", mês atual" : ""}"><span>${R.monthShort(m)}</span></button>`)
      .join("");
    const head = `<div class="panel-head"><div class="month-tabs" role="tablist" aria-label="Meses">${pills}</div>
      <button type="button" class="help-btn" data-action="go" data-to="/metodo?volta=${encodeURIComponent("/painel/" + ym)}" aria-label="Rever o método">${icon("help")}</button></div>`;
    const from = R.replicationShortcut(acc, ym, state.today);
    const shortcut = from
      ? `<div class="card shortcut"><p>${icon("info")}<span>${R.capitalize(R.monthName(ym))} ainda não tem gastos fixos nem variáveis.</span></p><button type="button" class="btn btn--secondary" data-action="shortcut-replicate" data-month="${from}">Replicar de ${R.monthName(from)}</button></div>`
      : "";
    const body = `<h1 class="visually-hidden" tabindex="-1">Painel de ${R.monthLong(ym)}</h1>
      <div class="salary-row"><span>Salário de ${R.monthName(ym)}: <strong>${R.money(R.salaryOf(acc, ym))}</strong></span><button type="button" class="link-btn" data-action="open-salary" aria-label="Alterar o salário de ${R.monthLong(ym)}">Alterar</button></div>
      ${shortcut}
      ${oneOffCard(acc, ym)}
      ${categoryCard(acc, ym, "fixed")}
      ${categoryCard(acc, ym, "variable")}
      ${reserveCard(acc, ym)}
      <div class="panel-footer"><button type="button" class="btn btn--secondary" data-action="open-replicate">Replicar gastos fixos e variáveis</button></div>`;
    return screen({
      top: head,
      body,
      flush: true,
      tabs: "painel",
      fab: `<button type="button" class="fab" data-action="new-entry" aria-label="Adicionar lançamento">${icon("plus")}</button>`,
    });
  }

  // ------------------------------------------------------------------ detalhe da categoria

  function detailScreen(category, ym) {
    const acc = account();
    const cat = R.CATEGORIES[category];
    const entries = R.entriesOf(acc, ym, category).sort(byDate);
    let summary;
    if (category === "oneOff") {
      const s = R.oneOffSummary(acc, ym, state.today);
      const planned = entries.filter((e) => !e.paid).length;
      summary = `<p class="amount-row"><span class="amount">${R.money(s.total)}</span><span class="amount-of">de ${R.money(s.recommended)}</span></p>
        ${barHtml([{ value: s.paid }, { value: s.planned, planned: true }], s.recommended, `Gastos Avulsos: ${R.money(s.total)} de ${R.money(s.recommended)} recomendados. Feitos ${R.money(s.paid)}, planejados ${R.money(s.planned)}.`)}
        <div class="legend" aria-hidden="true"><span><i class="swatch"></i>Feitos ${R.money(s.paid)}</span><span><i class="swatch swatch--planned"></i>Planejados ${R.money(s.planned)}</span></div>
        ${exceededNotice(s.exceeded)}
        ${entries.length ? `<p class="card-caption" style="font-weight:600;color:var(--color-text)">${planned ? `${planned} ${plural(planned, "gasto planejado", "gastos planejados")}` : "Nenhum gasto planejado"}</p>` : ""}`;
    } else {
      const s = R.categorySummary(acc, ym, category);
      summary = `<p class="amount-row"><span class="amount">${R.money(s.total)}</span><span class="amount-of">de ${R.money(s.recommended)}</span></p>
        ${barHtml([{ value: s.total }], s.recommended, `${cat.name}: ${R.money(s.total)} de ${R.money(s.recommended)} recomendados.`)}
        <p class="card-caption">${percentCaption(category, s.percent)}</p>
        ${exceededNotice(s.exceeded)}
        ${s.count ? `<p class="card-caption" style="font-weight:600;color:var(--color-text)">${s.unpaid ? `${s.unpaid} ${plural(s.unpaid, "gasto não pago", "gastos não pagos")}` : "Todos os gastos estão pagos"}</p>` : ""}`;
    }
    let list;
    if (entries.length) {
      list = `<h2 class="list-title">Lançamentos</h2><ul class="list">${entries.map((e) => entryRow(e, category)).join("")}</ul>`;
    } else {
      list = `<div class="empty"><div class="empty-icon">${icon(CATEGORY_ICON[category])}</div>
        <h2>Nenhum ${cat.singular} em ${R.monthName(ym)}</h2>
        <p>${R.capitalize(cat.examples.replace(/, ([^,]*)$/, " e $1"))} entram aqui.</p>
        <button type="button" class="btn btn--secondary" data-action="new-entry" data-category="${category}">Registrar um ${cat.singular}</button></div>`;
    }
    return screen({
      top: backBar("Painel", "/painel/" + ym),
      body: `<h1 class="title-1" tabindex="-1" style="margin-top:4px">${cat.name}</h1><p class="subtitle" style="margin-bottom:12px">${R.capitalize(R.monthLong(ym))}</p>
        <div class="card summary-card">${summary}</div>${list}`,
      tabs: "painel",
      fab: `<button type="button" class="fab" data-action="new-entry" data-category="${category}" aria-label="Adicionar ${cat.singular}">${icon("plus")}</button>`,
    });
  }

  function entryRow(e, category) {
    const title = e.installment ? `${e.description} ${e.installment.number}/${e.installment.total}` : e.description;
    const status = category === "oneOff" ? (e.paid ? "Feito" : "Planejado") : e.paid ? "Pago" : "Não pago";
    return `<li class="entry-row">
      <button type="button" class="checkbox" role="checkbox" aria-checked="${!!e.paid}" data-action="toggle-paid" data-id="${e.id}" aria-label="Pago: ${esc(title)}"><span class="checkbox-box">${icon("check")}</span></button>
      <button type="button" class="entry-main" data-action="edit-entry" data-id="${e.id}">
        <span class="entry-text"><span class="entry-title">${esc(title)}</span><span class="entry-sub">${R.formatDate(e.date)}</span></span>
        <span class="entry-amount">${R.money(e.amount)}<small class="${e.paid ? "" : "is-open"}">${status}</small></span>${icon("chevronRight")}
      </button>
    </li>`;
  }

  // ------------------------------------------------------------------ lançamento

  function defaultDescription(kind) {
    if (kind === "contribution") return "Aporte";
    if (kind === "balance") return "Montante da reserva";
    return "";
  }

  function newEntryForm(q) {
    const acc = account();
    const tabs = R.monthsWithTabs(acc, state.today);
    const month = tabs.includes(q.get("mes")) ? q.get("mes") : currentMonth();
    const category = SLUG_TO_CATEGORY[q.get("categoria")] || null;
    const kind = category === "reserve" ? SLUG_TO_KIND[q.get("tipo")] || "contribution" : "expense";
    const date = month === currentMonth() ? state.today : month + "-01";
    return {
      mode: "new",
      month,
      category,
      kind,
      amount: "",
      description: defaultDescription(kind),
      descriptionAuto: true,
      date,
      paid: date <= state.today,
      paidTouched: false,
      installment: q.get("parcelada") === "sim",
      total: "",
      start: "1",
      errors: {},
      sheet: null,
      dialog: null,
      volta: q.get("volta") || "/painel/" + month,
    };
  }

  function editEntryForm(entry, q) {
    return {
      mode: "edit",
      id: entry.id,
      month: q.get("mes") || R.monthOf(entry.date),
      category: entry.category,
      kind: entry.kind,
      amount: String(entry.amount),
      description: entry.description,
      descriptionAuto: false,
      date: entry.date,
      paid: !!entry.paid,
      paidTouched: true,
      installment: !!entry.installment,
      errors: {},
      sheet: null,
      dialog: null,
      volta: q.get("volta") || "/painel/" + R.monthOf(entry.date),
    };
  }

  function entryScreen() {
    const f = ui.form;
    const acc = account();
    const errors = f.errors;
    const entry = f.mode === "edit" ? findEntry(f.id) : null;
    const isExpense = f.kind === "expense";
    const amountLabel = f.kind === "balance" ? "Montante da reserva" : f.installment && f.mode === "new" ? "Valor da parcela" : "Valor";

    let categoryField;
    if (f.mode === "edit" && !isExpense) {
      categoryField = `<div class="field"><span class="field-label">Categoria</span><p style="margin:0;font-size:17px">Reserva Financeira · ${f.kind === "balance" ? "Montante da reserva" : "Aporte"}</p></div>`;
    } else {
      const options = f.mode === "edit" ? R.EXPENSE_CATEGORIES.slice().sort((a, b) => R.METHOD_ORDER.indexOf(a) - R.METHOD_ORDER.indexOf(b)) : R.METHOD_ORDER;
      categoryField = `<div class="field"><span class="field-label" id="l-category">Categoria</span>
        <div class="segmented" role="radiogroup" aria-labelledby="l-category" id="f-category"${invalid(errors, "category")}${describedBy(errors, "category")}>
          ${options.map((c) => `<button type="button" class="segment" role="radio" aria-checked="${f.category === c}" data-action="pick-category" data-category="${c}">${R.CATEGORIES[c].short}</button>`).join("")}
        </div>${errorHtml(errors, "category")}</div>`;
    }

    let kindField = "";
    if (f.mode === "new" && f.category === "reserve") {
      const help = f.kind === "balance" ? "Informe quanto há na reserva, olhando o saldo da aplicação. O montante não entra no valor guardado do mês." : "O aporte entra no valor guardado do mês e não muda o montante da reserva.";
      kindField = `<div class="field"><div class="segmented" role="radiogroup" aria-label="Tipo de lançamento da reserva">
          <button type="button" class="segment" role="radio" aria-checked="${f.kind === "contribution"}" data-action="pick-kind" data-kind="contribution">Aporte</button>
          <button type="button" class="segment" role="radio" aria-checked="${f.kind === "balance"}" data-action="pick-kind" data-kind="balance">Montante da reserva</button>
        </div><p class="help">${help}</p></div>`;
    }

    const description = `<div class="field"><label class="field-label" for="f-description">Descrição</label>
      <div class="input-wrap"><input id="f-description" class="input input--with-end" type="text" maxlength="${R.MAX_DESCRIPTION}" autocomplete="off" data-bind="form.description" value="${esc(f.description)}"${invalid(errors, "description")}${describedBy(errors, "description", "count-description")}>
      <span class="input-end input-end--text num" id="count-description">${f.description.length}/${R.MAX_DESCRIPTION}</span></div>${errorHtml(errors, "description")}</div>`;

    const installmentNote = entry && entry.installment ? `<p style="margin:10px 0 0;font-weight:650">Parcela ${entry.installment.number} de ${entry.installment.total}</p>` : "";

    const date = `<div class="field"><label class="field-label" for="f-date">Data</label>
      <div class="input-wrap date-wrap"><div class="input input--with-end date-face num" aria-hidden="true">${R.formatDate(f.date)}</div>
      <span class="input-end input-end--text" aria-hidden="true">${f.date === state.today ? "Hoje" : ""}</span>
      <input id="f-date" class="date-native" type="date" min="${acc.firstMonth}-01" value="${f.date}" data-date="form.date"${invalid(errors, "date")}${describedBy(errors, "date")}></div>
      ${errorHtml(errors, "date")}</div>`;

    let toggles = "";
    if (isExpense) {
      const paidHelp = f.category === "oneOff" ? "Desmarque para planejar o gasto." : "Desmarque se ainda vai pagar.";
      const paidRow = (label) => `<div class="switch-row"><div class="switch-row-text"><span class="switch-row-label" id="l-paid">${label}</span>${f.installment && f.mode === "new" ? "" : `<p class="help" id="h-paid">${paidHelp}</p>`}</div>
          <button type="button" class="switch" role="switch" aria-checked="${f.paid}" aria-labelledby="l-paid"${f.installment && f.mode === "new" ? "" : ' aria-describedby="h-paid"'} data-action="toggle-form-paid"></button></div>`;
      if (f.mode === "new") {
        const installmentRow = `<div class="switch-row"><div class="switch-row-text"><span class="switch-row-label" id="l-installment">Compra parcelada</span>${f.installment ? `<p class="help" id="h-installment">O valor informado é o de cada parcela.</p>` : ""}</div>
          <button type="button" class="switch" role="switch" aria-checked="${f.installment}" aria-labelledby="l-installment" data-action="toggle-installment"></button></div>`;
        if (f.installment) {
          toggles = `${installmentRow}
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
              <div class="field"><label class="field-label" for="f-total">Total de parcelas</label><input id="f-total" class="input num" type="text" inputmode="numeric" maxlength="3" data-bind="form.total" value="${esc(f.total)}"${invalid(errors, "total")}${describedBy(errors, "total")}></div>
              <div class="field"><label class="field-label" for="f-start">Parcela inicial</label><input id="f-start" class="input num" type="text" inputmode="numeric" maxlength="3" data-bind="form.start" value="${esc(f.start)}"${invalid(errors, "start")}${describedBy(errors, "start")}></div>
            </div>${errorHtml(errors, "total")}${errorHtml(errors, "start")}
            ${paidRow("Primeira parcela paga")}`;
        } else {
          toggles = paidRow("Pago") + installmentRow;
        }
      } else {
        toggles = paidRow("Pago");
      }
      toggles = `<div style="margin-top:12px">${toggles}</div>`;
    }

    const remove = f.mode === "edit" ? `<div style="margin-top:32px"><button type="button" class="btn btn--danger-outline" data-action="delete-entry">Excluir lançamento</button></div>` : "";

    return screen({
      white: true,
      top: `<div class="topbar topbar--bordered">
          <span class="topbar-side"><button type="button" class="nav-btn" data-action="back" data-fallback="${esc(f.volta)}">Cancelar</button></span>
          <h1 class="topbar-title" tabindex="-1">${f.mode === "new" ? "Novo lançamento" : "Editar lançamento"}</h1>
          <span class="topbar-side topbar-side--end"><button type="submit" form="form-lancamento" class="nav-btn nav-btn--strong">Salvar</button></span>
        </div>`,
      body: `<form id="form-lancamento" data-submit="save-entry" novalidate>
          <div class="amount-field"><label class="field-label" for="f-amount">${amountLabel}</label>
            <input id="f-amount" class="amount-input" type="text" inputmode="numeric" autocomplete="off" placeholder="R$ 0,00" data-money="form.amount" value="${esc(moneyFromDigits(f.amount))}"${f.mode === "new" ? " data-autofocus" : ""}${invalid(errors, "amount")}${describedBy(errors, "amount")}>
            ${errorHtml(errors, "amount")}</div>
          ${categoryField}${kindField}${description}${installmentNote}${date}${toggles}${remove}
        </form>`,
    });
  }

  // ------------------------------------------------------------------ conta

  function accountScreen() {
    return screen({
      tabs: "conta",
      body: `<h1 class="title-1" tabindex="-1">Conta</h1>
        <div class="account-email"><span>E-mail</span>${esc(state.session)}</div>
        <h2 class="menu-section">Segurança</h2>
        <ul class="menu">
          <li><a class="menu-item" href="#/conta/email">Alterar o e-mail${icon("chevronRight")}</a></li>
          <li><a class="menu-item" href="#/conta/senha">Alterar a senha${icon("chevronRight")}</a></li>
        </ul>
        <h2 class="menu-section">Documentos</h2>
        <ul class="menu">
          <li><a class="menu-item" href="#/documentos/privacidade">Política de Privacidade${icon("chevronRight")}</a></li>
          <li><a class="menu-item" href="#/documentos/termos">Termos de Uso${icon("chevronRight")}</a></li>
        </ul>
        <ul class="menu" style="margin-top:24px">
          <li><button type="button" class="menu-item" data-action="sign-out">Sair da conta</button></li>
          <li><a class="menu-item menu-item--danger" href="#/conta/excluir">Excluir a conta${icon("chevronRight")}</a></li>
        </ul>`,
    });
  }

  function changeEmailScreen() {
    const errors = ui.auth.errors || {};
    return screen({
      white: true,
      top: backBar("Conta", "/conta"),
      body: `<form data-submit="save-email" novalidate>
          <h1 class="title-1" tabindex="-1">Alterar o e-mail</h1>
          <p class="lead">E-mail atual: <strong>${esc(state.session)}</strong></p>
          ${emailField("f-email", "Novo e-mail", "auth.email", errors, "email")}
          ${passwordField("f-password", "Senha atual", "auth.password", errors, { field: "password", help: "O e-mail atual recebe um aviso da troca." })}
          <div style="margin-top:24px"><button type="submit" class="btn btn--primary">Salvar</button></div>
        </form>`,
    });
  }

  function changePasswordScreen() {
    const errors = ui.auth.errors || {};
    return screen({
      white: true,
      top: backBar("Conta", "/conta"),
      body: `<form data-submit="save-password" novalidate>
          <h1 class="title-1" tabindex="-1">Alterar a senha</h1>
          ${passwordField("f-current", "Senha atual", "auth.current", errors, { field: "current" })}
          ${passwordField("f-password", "Nova senha", "auth.password", errors, { field: "password", autocomplete: "new-password", help: "De 8 a 64 caracteres. As sessões abertas em outros aparelhos são encerradas." })}
          <div style="margin-top:24px"><button type="submit" class="btn btn--primary">Salvar</button></div>
        </form>`,
    });
  }

  function deleteAccountScreen() {
    const errors = ui.auth.errors || {};
    return screen({
      white: true,
      top: backBar("Conta", "/conta"),
      body: `<form data-submit="delete-account" novalidate>
          <h1 class="title-1" tabindex="-1">Excluir a conta</h1>
          <div class="callout callout--danger">${icon("warning")}<div><strong>Não é possível desfazer</strong><p>A conta e todos os lançamentos, salários e dados da reserva serão apagados para sempre.</p></div></div>
          ${passwordField("f-password", "Senha", "auth.password", errors, { field: "password", help: "Para confirmar, informe a senha da conta." })}
          <div style="margin-top:24px"><button type="submit" class="btn btn--danger">Excluir a conta para sempre</button></div>
          <button type="button" class="link-btn link-btn--center" data-action="back" data-fallback="/conta">Cancelar</button>
        </form>`,
    });
  }

  function documentScreen(kind) {
    const title = kind === "privacidade" ? "Política de Privacidade" : "Termos de Uso";
    const lines = [1, 1, 1, 0.6, 1, 1, "h", 0.7, 1, 1, 1, 0.6, 1, 1, "h", 1, 0.8, 1, 0.5];
    const skeleton = lines.map((w) => (w === "h" ? `<span class="is-heading"></span>` : `<span style="width:${w * 100}%"></span>`)).join("");
    return screen({
      white: true,
      top: backBar("Voltar", account() ? "/conta" : "/criar-conta"),
      body: `<h1 class="title-1" tabindex="-1">${title}</h1>
        <p class="doc-meta">Versão e data de publicação</p>
        <div class="doc-skeleton" aria-hidden="true"><span class="is-heading" style="margin-top:0"></span>${skeleton}</div>
        <p class="help" style="text-align:center;margin-top:24px">O texto completo entra antes da publicação nas lojas.</p>`,
    });
  }

  // ------------------------------------------------------------------ folhas e diálogos

  function openSalary(ym) {
    const acc = account();
    ui.overlay = { type: "salary", month: ym, value: String(R.salaryOf(acc, ym)), errors: {} };
    ui.overlayOpened = true;
  }

  function openReplicate(ym) {
    const acc = account();
    const plan = R.replicationPlan(acc, ym, ym);
    ui.overlay = plan.copied.length ? { type: "replicate-destination", from: ym, to: null, errors: {} } : { type: "no-recurring", from: ym };
    ui.overlayOpened = true;
  }

  function overlayHtml() {
    const o = ui.overlay;
    const f = ui.form;
    if (f && f.sheet) return scopeSheet(f.sheet);
    if (f && f.dialog) return deleteDialog(f.dialog.scope);
    if (!o) return "";
    if (o.type === "salary") {
      return sheet(`<form data-submit="save-salary" novalidate>
          <h2 class="title-2" id="titulo-camada" tabindex="-1">Salário de ${R.monthLong(o.month)}</h2>
          ${moneyField("f-salary", "Salário líquido", "overlay.value", o.errors, "value", "Vale também para os meses seguintes que não têm salário próprio.")}
          <div style="margin-top:20px"><button type="submit" class="btn btn--primary">Salvar</button></div>
          <button type="button" class="link-btn link-btn--center" data-action="close-overlay">Cancelar</button>
        </form>`);
    }
    if (o.type === "replicate-destination") {
      const acc = account();
      const months = new Set(acc.entries.map((e) => R.monthOf(e.date)));
      const options = R.replicationDestinations(o.from, state.today, 12)
        .map((m) => `<li><button type="button" class="radio-item" role="radio" aria-checked="${o.to === m}" data-action="pick-destination" data-month="${m}"><span class="radio-dot"></span>${R.monthLong(m)}${months.has(m) ? "<small>tem lançamentos</small>" : ""}</button></li>`)
        .join("");
      return sheet(`<h2 class="title-2" id="titulo-camada" tabindex="-1">Replicar gastos fixos e variáveis</h2>
        <p class="subtitle" style="margin:0">De ${R.monthLong(o.from)} para:</p>
        <ul class="radio-list" role="radiogroup" aria-label="Mês destino">${options}</ul>
        ${errorHtml(o.errors, "to")}
        <p class="help" style="font-size:14px">Os gastos fixos e variáveis do mês destino são trocados pelos de ${R.monthName(o.from)}. Parcelas, gastos avulsos e a reserva do destino não mudam.</p>
        <div style="margin-top:16px"><button type="button" class="btn btn--primary" data-action="replicate-continue">Continuar</button></div>
        <button type="button" class="link-btn link-btn--center" data-action="close-overlay">Cancelar</button>`);
    }
    if (o.type === "replicate-confirm") {
      const plan = R.replicationPlan(account(), o.from, o.to);
      const removed = plan.removed.length;
      const copied = plan.copied.length;
      const toName = R.monthName(o.to);
      const removedText = removed === 0 ? `Nenhum gasto de ${toName} será apagado.` : removed === 1 ? `1 gasto fixo ou variável de ${toName} será apagado.` : `${removed} gastos fixos ou variáveis de ${toName} serão apagados.`;
      const copiedText = copied === 1 ? `1 gasto de ${R.monthName(o.from)} será copiado, não pago.` : `${copied} gastos de ${R.monthName(o.from)} serão copiados, não pagos.`;
      return dialog(`<h2 class="title-2" id="titulo-camada" tabindex="-1">Replicar para ${R.monthLong(o.to)}?</h2>
        <p><strong>${removedText}</strong></p>
        <p>${copiedText}</p>
        <p class="help" style="font-size:14px">Parcelas, gastos avulsos e a reserva de ${toName} não mudam.</p>
        <div class="dialog-actions"><button type="button" class="btn btn--secondary" data-action="close-overlay">Cancelar</button><button type="button" class="btn btn--primary" data-action="replicate-confirm">Replicar</button></div>`);
    }
    if (o.type === "no-recurring") {
      return dialog(`<h2 class="title-2" id="titulo-camada" tabindex="-1">Não há gastos para replicar</h2>
        <p>${R.capitalize(R.monthLong(o.from))} não tem gastos fixos nem variáveis, além de parcelas.</p>
        <div style="margin-top:20px"><button type="button" class="btn btn--primary" data-action="close-overlay" data-autofocus>Entendi</button></div>`);
    }
    return "";
  }

  function sheet(content) {
    return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="titulo-camada"><div class="scrim" data-action="close-overlay"></div><div class="sheet"><div class="sheet-handle" aria-hidden="true"></div>${content}</div></div>`;
  }

  function dialog(content) {
    return `<div class="overlay" role="alertdialog" aria-modal="true" aria-labelledby="titulo-camada"><div class="scrim"></div><div class="dialog">${content}</div></div>`;
  }

  function scopeSheet(kind) {
    const title = kind === "scope-save" ? "Salvar a alteração em" : "Excluir qual parte da compra?";
    return sheet(`<h2 class="title-2" id="titulo-camada" tabindex="-1">${title}</h2>
      <div style="margin-top:16px"><button type="button" class="btn btn--secondary" data-action="pick-scope" data-scope="this">Só esta parcela</button>
      <button type="button" class="btn btn--secondary" data-action="pick-scope" data-scope="following">Esta e as seguintes</button></div>
      <button type="button" class="link-btn link-btn--center" data-action="close-overlay">Cancelar</button>`);
  }

  function deleteDialog(scope) {
    const f = ui.form;
    const e = findEntry(f.id);
    let title;
    let text;
    if (e.kind === "balance") {
      const acc = account();
      const month = R.monthOf(e.date);
      const rest = Object.assign({}, acc, { entries: acc.entries.filter((x) => x !== e) });
      const after = R.reserveBalance(rest, month);
      title = "Excluir esta atualização do montante?";
      text = after ? `O montante de ${R.monthName(month)} volta a ser ${R.money(after.amount)}, o da última atualização anterior.` : `Sem outra atualização, o montante de ${R.monthName(month)} passa a ser ${R.money(0)}.`;
    } else if (e.kind === "contribution") {
      title = "Excluir este aporte?";
      text = `${esc(e.description)}, ${R.money(e.amount)}, de ${R.formatDate(e.date)}, deixa de contar no valor guardado de ${R.monthName(e.date.slice(0, 7))}.`;
    } else if (e.installment && scope === "following") {
      const last = e.installment.total;
      const count = account().entries.filter((x) => x.installment && x.installment.purchaseId === e.installment.purchaseId && x.installment.number >= e.installment.number).length;
      title = count === 1 ? "Excluir esta parcela?" : `Excluir ${count} parcelas?`;
      text = `${esc(e.description)}, da parcela ${e.installment.number}/${last} à ${last}/${last}, de ${R.money(e.amount)} cada, deixa de contar nos indicadores.`;
    } else if (e.installment) {
      title = "Excluir esta parcela?";
      text = `${esc(e.description)} ${e.installment.number}/${e.installment.total}, ${R.money(e.amount)}, de ${R.formatDate(e.date)}, deixa de contar nos indicadores.`;
    } else {
      title = "Excluir este gasto?";
      text = `${esc(e.description)}, ${R.money(e.amount)}, de ${R.formatDate(e.date)}, deixa de contar nos indicadores.`;
    }
    return dialog(`<h2 class="title-2" id="titulo-camada" tabindex="-1">${title}</h2>
      <p>${text}</p><p><strong>Não é possível desfazer.</strong></p>
      <div class="dialog-actions"><button type="button" class="btn btn--secondary" data-action="close-overlay">Cancelar</button><button type="button" class="btn btn--danger" data-action="confirm-delete">Excluir</button></div>`);
  }

  function toastHtml(tabs) {
    const t = ui.toast;
    if (!t || Date.now() > t.until) return "";
    return `<div class="toast${tabs ? "" : " toast--low"}" aria-hidden="true">${icon("checkCircle")}<span>${esc(t.text)}</span></div>`;
  }

  function showToast(text) {
    ui.toast = { text, until: Date.now() + 4500 };
    announcer.textContent = "";
    setTimeout(() => {
      announcer.textContent = text;
    }, 50);
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
      ui.toast = null;
      const el = root.querySelector(".toast");
      if (el) el.remove();
    }, 4600);
  }

  // ------------------------------------------------------------------ ações

  function closeOverlay() {
    if (ui.form && (ui.form.sheet || ui.form.dialog)) {
      ui.form.sheet = null;
      ui.form.dialog = null;
    } else {
      ui.overlay = null;
    }
    render();
  }

  function startDelete() {
    const e = findEntry(ui.form.id);
    if (e.installment) ui.form.sheet = "scope-delete";
    else ui.form.dialog = { scope: "this" };
    ui.overlayOpened = true;
  }

  function newEntryPath(el) {
    const route = parseHash();
    const month = route.parts[0] === "painel" ? route.parts[1] : route.parts[0] === "detalhe" ? route.parts[2] : currentMonth();
    const category = el.dataset.category;
    let path = `/lancamento/novo?mes=${month}`;
    if (category) path += `&categoria=${R.CATEGORIES[category].slug}`;
    if (el.dataset.kind) path += `&tipo=${el.dataset.kind === "balance" ? "montante" : "aporte"}`;
    return `${path}&volta=${encodeURIComponent(currentPath())}`;
  }

  function validEmail(value) {
    return EMAIL_PATTERN.test(value);
  }

  // Simulação: qualquer senha com 8 ou mais caracteres é a certa
  function rightPassword(value) {
    return (value || "").length >= 8;
  }

  function clockPlus(minutes) {
    const d = new Date(Date.now() + minutes * 60000);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  const actions = {
    go(el) {
      go(el.dataset.to);
    },
    back(el) {
      back(el.dataset.fallback);
    },
    "welcome-done"() {
      state.onboarded = true;
      save();
      go("/criar-conta");
    },
    "toggle-show"(el) {
      ui.show[el.dataset.id] = !ui.show[el.dataset.id];
      render();
    },
    "toggle-accept"() {
      ui.auth.accepted = !ui.auth.accepted;
      if (ui.auth.errors) delete ui.auth.errors.accept;
      render();
    },
    "create-account"() {
      const f = ui.auth;
      const email = (f.email || "").trim().toLowerCase();
      const errors = {};
      if (!validEmail(email)) errors.email = "Informe um e-mail válido, como nome@exemplo.com.";
      if ((f.password || "").length < 8) errors.password = "A senha precisa ter pelo menos 8 caracteres.";
      if (!f.accepted) errors.accept = "Para continuar, aceite a Política de Privacidade e os Termos de Uso.";
      f.errors = errors;
      f.exists = false;
      if (Object.keys(errors).length) {
        ui.focusError = true;
        render();
        return;
      }
      if (state.accounts[email]) {
        f.exists = true;
        render();
        return;
      }
      state.accounts[email] = { firstMonth: currentMonth(), salaryDone: false, salaries: {}, entries: [] };
      state.session = email;
      state.onboarded = true;
      save();
      replace("/salario-e-reserva");
    },
    "sign-in"() {
      const f = ui.auth;
      const email = (f.email || "").trim().toLowerCase();
      const errors = {};
      if (!email) errors.email = "Informe o e-mail.";
      if (!f.password) errors.password = "Informe a senha.";
      f.errors = errors;
      f.wrong = false;
      if (Object.keys(errors).length) {
        ui.focusError = true;
        render();
        return;
      }
      const record = state.loginFailures[email] || { count: 0, until: 0 };
      if (record.until && Date.now() < record.until) {
        render();
        return;
      }
      if (!state.accounts[email] || !rightPassword(f.password)) {
        record.count += 1;
        if (record.count >= 5) {
          record.count = 0;
          record.until = Date.now() + 15 * 60000;
          f.blockedUntil = clockPlus(15);
        } else {
          f.wrong = true;
        }
        state.loginFailures[email] = record;
        save();
        render();
        return;
      }
      delete state.loginFailures[email];
      state.session = email;
      state.onboarded = true;
      save();
      replace(startRoute());
    },
    "send-reset"() {
      const f = ui.auth;
      const email = (f.email || "").trim();
      f.errors = validEmail(email) ? {} : { email: "Informe um e-mail válido, como nome@exemplo.com." };
      if (f.errors.email) {
        ui.focusError = true;
      } else {
        f.sent = email;
      }
      render();
    },
    "save-new-password"() {
      const f = ui.auth;
      f.errors = (f.password || "").length < 8 ? { password: "A senha precisa ter pelo menos 8 caracteres." } : {};
      if (f.errors.password) {
        ui.focusError = true;
        render();
        return;
      }
      state.session = null;
      save();
      showToast("Senha alterada. Entre com a nova senha.");
      replace("/entrar");
    },
    "save-initial"() {
      const f = ui.auth;
      const errors = {};
      if (!f.salary) errors.salary = "Informe o salário líquido.";
      if (f.reserve === undefined || f.reserve === "") errors.reserve = "Informe quanto já tem guardado. Se não tiver nada, informe R$ 0,00.";
      f.errors = errors;
      if (Object.keys(errors).length) {
        ui.focusError = true;
        render();
        return;
      }
      const acc = account();
      acc.salaries[acc.firstMonth] = Number(f.salary);
      acc.entries.push({ id: "n" + nextSeq(), seq: state.seq, category: "reserve", kind: "balance", description: "Montante da reserva", amount: Number(f.reserve), date: state.today });
      acc.salaryDone = true;
      save();
      replace("/painel/" + currentMonth());
    },
    month(el) {
      replace("/painel/" + el.dataset.month);
    },
    "toggle-reserve"(el) {
      ui.reserveOpen[el.dataset.month] = !ui.reserveOpen[el.dataset.month];
      render();
    },
    "open-salary"() {
      openSalary(parseHash().parts[1]);
      render();
    },
    "save-salary"() {
      const o = ui.overlay;
      if (o.value === "" || o.value === undefined) {
        o.errors = { value: "Informe o salário líquido. Se não houver renda no mês, informe R$ 0,00." };
        ui.focusError = true;
        render();
        return;
      }
      account().salaries[o.month] = Number(o.value);
      save();
      ui.overlay = null;
      showToast(`Salário de ${R.monthName(o.month)} atualizado.`);
      render();
    },
    "open-replicate"() {
      openReplicate(parseHash().parts[1]);
      render();
    },
    "shortcut-replicate"(el) {
      ui.overlay = { type: "replicate-confirm", from: el.dataset.month, to: parseHash().parts[1] };
      ui.overlayOpened = true;
      render();
    },
    "pick-destination"(el) {
      ui.overlay.to = el.dataset.month;
      ui.overlay.errors = {};
      render();
    },
    "replicate-continue"() {
      const o = ui.overlay;
      if (!o.to) {
        o.errors = { to: "Escolha o mês destino." };
        render();
        return;
      }
      ui.overlay = { type: "replicate-confirm", from: o.from, to: o.to };
      ui.overlayOpened = true;
      render();
    },
    "replicate-confirm"() {
      const o = ui.overlay;
      const acc = account();
      const plan = R.replicationPlan(acc, o.from, o.to);
      acc.entries = acc.entries.filter((e) => plan.removed.indexOf(e) === -1);
      plan.copied.forEach((e) => {
        acc.entries.push({ id: "n" + nextSeq(), seq: state.seq, category: e.category, kind: "expense", description: e.description, amount: e.amount, date: R.dateIn(o.to, R.dayOf(e.date)), paid: false });
      });
      save();
      ui.overlay = null;
      showToast(`${plan.copied.length} ${plural(plan.copied.length, "gasto copiado", "gastos copiados")} para ${R.monthLong(o.to)}. Ajuste os valores que mudaram.`);
      replace("/painel/" + o.to);
    },
    "close-overlay"() {
      closeOverlay();
    },
    "new-entry"(el) {
      go(newEntryPath(el));
    },
    "edit-entry"(el) {
      const route = parseHash();
      const month = route.parts[0] === "painel" ? route.parts[1] : route.parts[2];
      go(`/lancamento/${el.dataset.id}?mes=${month}&volta=${encodeURIComponent(currentPath())}`);
    },
    "toggle-paid"(el) {
      const e = findEntry(el.dataset.id);
      e.paid = !e.paid;
      save();
      render();
    },
    "pick-category"(el) {
      const f = ui.form;
      const category = el.dataset.category;
      f.category = category;
      const kind = category === "reserve" ? (f.kind === "expense" ? "contribution" : f.kind) : "expense";
      if (kind !== f.kind) {
        f.kind = kind;
        if (f.descriptionAuto || !f.description) {
          f.description = defaultDescription(kind);
          f.descriptionAuto = true;
        }
      }
      delete f.errors.category;
      render();
    },
    "pick-kind"(el) {
      const f = ui.form;
      f.kind = el.dataset.kind;
      if (f.descriptionAuto || !f.description) {
        f.description = defaultDescription(f.kind);
        f.descriptionAuto = true;
      }
      render();
    },
    "toggle-form-paid"() {
      ui.form.paid = !ui.form.paid;
      ui.form.paidTouched = true;
      render();
    },
    "toggle-installment"() {
      ui.form.installment = !ui.form.installment;
      render();
    },
    "save-entry"() {
      const f = ui.form;
      const acc = account();
      const errors = {};
      if (f.amount === "") errors.amount = f.kind === "balance" ? "Informe o montante. Se a reserva estiver vazia, informe R$ 0,00." : "Informe o valor.";
      else if (f.kind !== "balance" && Number(f.amount) === 0) errors.amount = "O valor precisa ser maior que zero.";
      if (!f.category) errors.category = "Escolha a categoria.";
      if (!f.description.trim()) errors.description = "Informe a descrição.";
      if (!f.date) errors.date = "Informe a data.";
      else if (R.monthOf(f.date) < acc.firstMonth) errors.date = `Só é possível registrar lançamentos a partir de ${R.monthLong(acc.firstMonth)}.`;
      if (f.mode === "new" && f.kind === "expense" && f.installment) {
        const total = Number(f.total);
        const start = Number(f.start);
        if (!/^\d+$/.test(f.total) || total < 2 || total > 420) errors.total = "O número de parcelas vai de 2 a 420.";
        else if (!/^\d+$/.test(f.start) || start < 1) errors.start = "Informe a parcela inicial, a partir de 1.";
        else if (start > total) errors.start = "A parcela inicial não pode passar do total.";
      }
      f.errors = errors;
      if (Object.keys(errors).length) {
        ui.focusError = true;
        render();
        return;
      }
      const entry = f.mode === "edit" ? findEntry(f.id) : null;
      if (entry && entry.installment) {
        f.sheet = "scope-save";
        ui.overlayOpened = true;
        render();
        return;
      }
      commitEntry("this");
    },
    "pick-scope"(el) {
      const f = ui.form;
      const kind = f.sheet;
      f.sheet = null;
      if (kind === "scope-save") {
        commitEntry(el.dataset.scope);
      } else {
        f.dialog = { scope: el.dataset.scope };
        ui.overlayOpened = true;
        render();
      }
    },
    "delete-entry"() {
      startDelete();
      render();
    },
    "confirm-delete"() {
      const f = ui.form;
      const acc = account();
      const e = findEntry(f.id);
      const scope = f.dialog.scope;
      if (e.installment && scope === "following") {
        acc.entries = acc.entries.filter((x) => !(x.installment && x.installment.purchaseId === e.installment.purchaseId && x.installment.number >= e.installment.number));
      } else {
        acc.entries = acc.entries.filter((x) => x !== e);
      }
      save();
      ui.form = null;
      showToast("Lançamento excluído.");
      back(f.volta);
    },
    "sign-out"() {
      state.session = null;
      save();
      replace("/entrar");
    },
    "save-email"() {
      const f = ui.auth;
      const email = (f.email || "").trim().toLowerCase();
      const errors = {};
      if (!validEmail(email)) errors.email = "Informe um e-mail válido, como nome@exemplo.com.";
      else if (email === state.session) errors.email = "Informe um e-mail diferente do atual.";
      else if (state.accounts[email]) errors.email = "Este e-mail não pode ser usado. Informe outro.";
      if (!rightPassword(f.password)) errors.password = "A senha atual está incorreta.";
      f.errors = errors;
      if (Object.keys(errors).length) {
        ui.focusError = true;
        render();
        return;
      }
      state.accounts[email] = state.accounts[state.session];
      delete state.accounts[state.session];
      state.session = email;
      save();
      showToast("E-mail alterado. O e-mail anterior recebe um aviso da troca.");
      back("/conta");
    },
    "save-password"() {
      const f = ui.auth;
      const errors = {};
      if (!rightPassword(f.current)) errors.current = "A senha atual está incorreta.";
      if ((f.password || "").length < 8) errors.password = "A nova senha precisa ter pelo menos 8 caracteres.";
      f.errors = errors;
      if (Object.keys(errors).length) {
        ui.focusError = true;
        render();
        return;
      }
      showToast("Senha alterada. As sessões em outros aparelhos foram encerradas.");
      back("/conta");
    },
    "delete-account"() {
      const f = ui.auth;
      if (!rightPassword(f.password)) {
        f.errors = { password: "Senha incorreta. A conta não foi excluída." };
        ui.focusError = true;
        render();
        return;
      }
      delete state.accounts[state.session];
      state.session = null;
      state.onboarded = false;
      save();
      showToast("A conta e todos os dados foram excluídos.");
      replace("/boas-vindas/1");
    },
  };

  function commitEntry(scope) {
    const f = ui.form;
    const acc = account();
    const amount = Number(f.amount);
    const description = f.description.trim();
    const month = R.monthOf(f.date);
    if (f.mode === "new") {
      if (f.kind === "expense" && f.installment) {
        const purchaseId = "c" + nextSeq();
        const start = Number(f.start);
        R.installmentDates(f.date, start, Number(f.total)).forEach((date, i) => {
          acc.entries.push({ id: "n" + nextSeq(), seq: state.seq, category: f.category, kind: "expense", description, amount, date, paid: i === 0 ? f.paid : false, installment: { purchaseId, number: start + i, total: Number(f.total) } });
        });
      } else {
        const entry = { id: "n" + nextSeq(), seq: state.seq, category: f.category, kind: f.kind, description, amount, date: f.date };
        if (f.kind === "expense") entry.paid = f.paid;
        acc.entries.push(entry);
      }
      showToast(month === f.month ? "Lançamento salvo." : `Lançamento salvo em ${R.monthLong(month)}.`);
    } else {
      const e = findEntry(f.id);
      const apply = (target, isThis) => {
        target.description = description;
        target.amount = amount;
        if (target.kind === "expense") target.category = f.category;
        if (isThis) {
          target.date = f.date;
          if (target.kind === "expense") target.paid = f.paid;
        }
      };
      if (e.installment && scope === "following") {
        acc.entries.filter((x) => x.installment && x.installment.purchaseId === e.installment.purchaseId && x.installment.number >= e.installment.number).forEach((x) => apply(x, x === e));
      } else {
        apply(e, true);
      }
      showToast(month === f.month ? "Lançamento salvo." : `Lançamento movido para ${R.monthLong(month)}.`);
    }
    save();
    ui.form = null;
    back(f.volta);
  }

  // ------------------------------------------------------------------ eventos

  root.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-action]");
    const link = ev.target.closest('a[href^="#/"]');
    // Vale o elemento mais interno: um link dentro de um texto clicável abre o link
    if (el && root.contains(el) && (!link || link.contains(el))) {
      const fn = actions[el.dataset.action];
      if (fn) {
        ev.preventDefault();
        fn(el, ev);
        return;
      }
    }
    if (link && root.contains(link)) {
      ev.preventDefault();
      const to = link.getAttribute("href").slice(1);
      if (link.hasAttribute("data-replace")) replace(to);
      else go(to);
    }
  });

  root.addEventListener("submit", (ev) => {
    const form = ev.target.closest("form[data-submit]");
    if (!form) return;
    ev.preventDefault();
    const fn = actions[form.dataset.submit];
    if (fn) fn(form, ev);
  });

  root.addEventListener("input", (ev) => {
    const t = ev.target;
    if (t.dataset.money) {
      const digits = t.value.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 9);
      setPath(t.dataset.money, digits);
      t.value = moneyFromDigits(digits);
      t.setSelectionRange(t.value.length, t.value.length);
      clearError(t);
      return;
    }
    if (t.dataset.bind) {
      setPath(t.dataset.bind, t.value);
      if (t.dataset.bind === "form.description") {
        ui.form.descriptionAuto = false;
        const counter = root.querySelector("#count-description");
        if (counter) counter.textContent = `${t.value.length}/${R.MAX_DESCRIPTION}`;
      }
      clearError(t);
    }
  });

  root.addEventListener("change", (ev) => {
    const t = ev.target;
    if (t.dataset.date && t.value) {
      setPath(t.dataset.date, t.value);
      if (ui.form && !ui.form.paidTouched) ui.form.paid = t.value <= state.today;
      if (ui.form) delete ui.form.errors.date;
      render();
    }
  });

  root.addEventListener("click", (ev) => {
    const t = ev.target;
    if (t.classList && t.classList.contains("date-native") && typeof t.showPicker === "function") {
      try {
        t.showPicker();
      } catch (e) {
        /* o navegador abre o seletor do jeito dele */
      }
    }
  });

  function clearError(input) {
    const field = input.id ? input.id.replace(/^f-/, "") : null;
    const store = input.dataset.money && input.dataset.money.startsWith("overlay") ? ui.overlay : input.dataset.bind && input.dataset.bind.startsWith("form") ? ui.form : input.dataset.money && input.dataset.money.startsWith("form") ? ui.form : ui.auth;
    const errors = store && store.errors;
    const keys = [field, input.dataset.money ? input.dataset.money.split(".")[1] : null, input.dataset.bind ? input.dataset.bind.split(".")[1] : null].filter(Boolean);
    keys.forEach((k) => {
      if (errors && errors[k]) {
        delete errors[k];
        const node = root.querySelector("#e-" + k);
        if (node) node.remove();
      }
    });
    input.removeAttribute("aria-invalid");
  }

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && (ui.overlay || (ui.form && (ui.form.sheet || ui.form.dialog)))) {
      ev.preventDefault();
      closeOverlay();
    }
  });

  window.addEventListener("popstate", () => render());
  window.addEventListener("hashchange", () => {
    if (!history.state) {
      history.replaceState({ depth: 0 }, "", location.hash);
      render();
    }
  });

  // ------------------------------------------------------------------ painel de revisão (fora do celular)

  const REVIEW_SCREENS = [
    {
      group: "Antes de entrar",
      items: [
        ["Boas-vindas", "/boas-vindas/1?cenario=primeiro-acesso"],
        ["Criar conta", "/criar-conta?cenario=primeiro-acesso"],
        ["Entrar", "/entrar?cenario=primeiro-acesso"],
        ["Recuperar a senha", "/recuperar-senha?cenario=primeiro-acesso"],
        ["Nova senha, pelo link do e-mail", "/nova-senha?cenario=primeiro-acesso"],
        ["Nova senha, com o link expirado", "/nova-senha?link=expirado&cenario=primeiro-acesso"],
        ["Salário e reserva atuais", "/salario-e-reserva?cenario=cadastro"],
      ],
    },
    {
      group: "Painel do mês",
      items: [
        ["Mês atual", "/painel/2027-01?cenario=meio-do-mes"],
        ["Mês futuro", "/painel/2027-03?cenario=meio-do-mes"],
        ["Mês que já terminou", "/painel/2026-12?cenario=meio-do-mes"],
        ["Mês ainda sem contas", "/painel/2027-02?cenario=virada-do-mes"],
        ["Lista da reserva aberta", "/painel/2027-01?reserva=aberta&cenario=meio-do-mes"],
        ["Método", "/metodo?cenario=meio-do-mes"],
        ["Editar o salário", "/painel/2027-01?abrir=salario&cenario=meio-do-mes"],
        ["Replicar", "/painel/2027-01?abrir=replicar&cenario=meio-do-mes"],
      ],
    },
    {
      group: "Detalhe da categoria",
      items: [
        ["Gastos Fixos, com um gasto não pago", "/detalhe/fixos/2027-01?cenario=meio-do-mes"],
        ["Gastos Avulsos, com um planejado", "/detalhe/avulsos/2027-01?cenario=meio-do-mes"],
        ["Categoria sem gastos", "/detalhe/variaveis/2027-02?cenario=virada-do-mes"],
      ],
    },
    {
      group: "Lançamento",
      items: [
        ["Novo lançamento", "/lancamento/novo?mes=2027-01&cenario=meio-do-mes"],
        ["Compra parcelada", "/lancamento/novo?mes=2027-01&categoria=variaveis&parcelada=sim&cenario=meio-do-mes"],
        ["Aporte", "/lancamento/novo?mes=2027-01&categoria=reserva&tipo=aporte&cenario=meio-do-mes"],
        ["Editar uma parcela", "/lancamento/jan-geladeira?cenario=meio-do-mes"],
        ["Excluir um gasto", "/lancamento/jan-cinema?excluir=sim&cenario=meio-do-mes"],
      ],
    },
    {
      group: "Conta",
      items: [
        ["Conta", "/conta?cenario=meio-do-mes"],
        ["Alterar o e-mail", "/conta/email?cenario=meio-do-mes"],
        ["Alterar a senha", "/conta/senha?cenario=meio-do-mes"],
        ["Excluir a conta", "/conta/excluir?cenario=meio-do-mes"],
        ["Política de Privacidade", "/documentos/privacidade"],
        ["Termos de Uso", "/documentos/termos"],
      ],
    },
  ];

  function reviewHtml() {
    const scenarios = Object.keys(D.SCENARIOS)
      .map((id) => `<label><input type="radio" name="cenario" value="${id}"><span>${D.SCENARIOS[id].name}<small>${D.SCENARIOS[id].description}</small></span></label>`)
      .join("");
    const groups = REVIEW_SCREENS.map((g) => `<h2>${g.group}</h2><ul>${g.items.map(([name, path]) => `<li><a href="#${path}">${name}</a></li>`).join("")}</ul>`).join("");
    return `<h1>Finanx · protótipo</h1>
      <p>Protótipo navegável do MVP, com dados fictícios. Num celular, ele ocupa a tela toda.</p>
      <h2>Cenário</h2>${scenarios}
      <button type="button" class="review-reset" data-review="reset">Reiniciar o cenário</button>
      ${groups}
      <h2>Como simular</h2>
      <ul class="review-tips">
        <li><b>Entrar:</b> pessoa@exemplo.com, com qualquer senha de 8 caracteres ou mais. Uma senha mais curta simula a senha errada, e 5 erros bloqueiam as tentativas.</li>
        <li><b>Criar conta:</b> pessoa@exemplo.com simula um e-mail que já tem conta.</li>
        <li><b>Alterar o e-mail:</b> outra@exemplo.com simula um e-mail que não pode ser usado.</li>
        <li><b>Senha atual:</b> nas telas da conta, uma senha com menos de 8 caracteres simula a senha errada.</li>
        <li>Os dados ficam só nesta aba do navegador. "Reiniciar o cenário" desfaz as mudanças.</li>
      </ul>`;
  }

  function renderReview() {
    const el = document.getElementById("revisao");
    if (!el) return;
    if (!el.dataset.ready) {
      el.innerHTML = reviewHtml();
      el.dataset.ready = "1";
      el.addEventListener("click", (ev) => {
        const link = ev.target.closest('a[href^="#/"]');
        if (link) {
          ev.preventDefault();
          go(link.getAttribute("href").slice(1));
        }
        if (ev.target.closest('[data-review="reset"]')) {
          loadScenario(state.scenario);
          replace(startRoute());
        }
      });
      el.addEventListener("change", (ev) => {
        if (ev.target.name === "cenario") {
          loadScenario(ev.target.value);
          replace(startRoute());
        }
      });
    }
    el.querySelectorAll('input[name="cenario"]').forEach((input) => {
      input.checked = input.value === state.scenario;
    });
  }

  // ------------------------------------------------------------------ início

  history.replaceState({ depth: 0 }, "", location.hash || "#" + startRoute());
  render();
})();
