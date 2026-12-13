const KEY = "pspo1_v1";
const vazio = () => ({ feitos: {}, datas: {}, cards: [], erros: [], quiz: { total: 0, certas: 0 }, tema: "light" });
const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
function limpar(d) {
  d = obj(d);
  const txt = v => typeof v === "string" ? v : "";
  return {
    feitos: obj(d.feitos), datas: obj(d.datas),
    cards: (Array.isArray(d.cards) ? d.cards : []).map(c => ({ p: txt(obj(c).p), r: txt(obj(c).r), porque: txt(obj(c).porque) })).filter(c => c.p),
    erros: (Array.isArray(d.erros) ? d.erros : []).map(e => { e = obj(e); return { sim: txt(e.sim), p: txt(e.p), marquei: txt(e.marquei), certa: txt(e.certa), regra: txt(e.regra), revisar: !!e.revisar }; }),
    quiz: { total: Number(obj(d.quiz).total) || 0, certas: Number(obj(d.quiz).certas) || 0 },
    tema: d.tema === "dark" ? "dark" : "light"
  };
}
let S;
try { S = limpar(JSON.parse(localStorage.getItem(KEY))); } catch { S = vazio(); }
const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast("Não consegui salvar neste navegador"); } };
let tt;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2200); }

/* ---------- sequência de dias (fim de semana não quebra) ---------- */
const dia = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function streak() {
  const d = new Date(); let n = 0;
  if (!S.datas[dia(d)]) d.setDate(d.getDate() - 1);
  for (let i = 0; i < 1000; i++, d.setDate(d.getDate() - 1)) {
    if (S.datas[dia(d)]) n++;
    else if (d.getDay() % 6 !== 0) break;
  }
  return n;
}
function estudei() { S.datas[dia(new Date())] = true; salvar(); topo(); }
function topo() { const n = streak(); $("#streak").textContent = `🔥 ${n} ${n === 1 ? "dia" : "dias"}`; }

/* ---------- telas ---------- */
let tela = "inicio", aberta = null, modo = "cards", ingles = false;
let ic = 0, virado = false, iq = 0, sel = [], respondido = false, acertos = 0, filtro = false, editando = null;
const todos = () => SEMANAS.flatMap(s => s.dias);
const nFeitos = () => todos().filter(d => S.feitos[d.id]).length;
const pct = () => Math.round(nFeitos() / todos().length * 100);
const barra = p => `<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;

const TELAS = {
  inicio() {
    const prox = todos().find(d => !S.feitos[d.id]);
    return `<div class="card"><div class="big">${pct()}%</div><div class="mut">${nFeitos()} de ${todos().length} dias concluídos</div>${barra(pct())}</div>
    <div class="card">${prox ? `<div class="mut">Próximo estudo · ${prox.min} min</div><b>${esc(prox.titulo)}</b><div>${esc(prox.objetivo)}</div><div class="row"><button class="btn" data-a="ir">Abrir trilha</button></div>` : "<b>Trilha concluída 🎉</b>"}</div>
    ${S.quiz.total ? `<div class="mut">Quiz: ${Math.round(S.quiz.certas / S.quiz.total * 100)}% de acerto em ${S.quiz.total} respostas. A prova exige 85%.</div>` : ""}
    <h2>Links oficiais</h2><div class="links">${LINKS.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.nome)}</a>`).join("")}</div>
    <details><summary>Sobre a prova</summary><p class="mut">80 questões em 60 minutos, mínimo de 85%, US$ 200 por tentativa. É em inglês; a Scrum.org informa que muita gente usa o Google Tradutor no Chrome. Leia as instruções dela antes.</p></details>
    <details><summary>Backup</summary><p class="mut">Seus dados ficam só neste navegador. Exporte de vez em quando.</p><div class="row"><button class="btn sec" data-a="exportar">Exportar</button><label class="btn sec">Importar<input type="file" id="arquivo" accept=".json,application/json" hidden></label></div></details>`;
  },
  trilha() {
    if (aberta === null) aberta = Math.max(0, SEMANAS.findIndex(s => s.dias.some(d => !S.feitos[d.id])));
    return `<h1>Trilha de 3 semanas</h1>${barra(pct())}<div class="mut">${pct()}%</div><br>` + SEMANAS.map((s, i) => `
    <details data-sem="${i}" ${i === aberta ? "open" : ""}><summary>${esc(s.titulo)} (${s.dias.filter(d => S.feitos[d.id]).length}/${s.dias.length})</summary>
    ${s.dias.map((d, j) => `<label class="dia ${S.feitos[d.id] ? "feito" : ""}"><input type="checkbox" data-dia="${esc(d.id)}" ${S.feitos[d.id] ? "checked" : ""}><span><b>Dia ${j + 1}: ${esc(d.titulo)}</b><br>${esc(d.objetivo)}<br><span class="mut">${d.min} min</span></span></label>`).join("")}</details>`).join("");
  },
  revisar() {
    const abas = [["cards", "Flashcards"], ["quiz", "Quiz"], ["novo", "Criar card"]].map(([m, n]) => `<button class="btn ${modo === m ? "" : "sec"}" data-a="modo" data-v="${m}">${n}</button>`).join("");
    const lang = modo === "novo" ? "" : `<button class="chip" data-a="lang">${ingles ? "Ver em português" : "Ver em inglês"}</button>`;
    return `<h1>Revisão ativa</h1><div class="row">${abas}</div>${lang}<br><br>` + { cards, quiz, novo }[modo]();
  },
  erros() {
    const e = editando === null ? { revisar: true } : S.erros[editando];
    const lista = S.erros.map((x, i) => [x, i]).filter(([x]) => !filtro || x.revisar).reverse();
    return `<h1>Caderno de erros</h1>
    <details ${editando !== null ? "open" : ""}><summary>${editando === null ? "Registrar um erro" : "Editar erro"}</summary><form id="fErro">
    <label>Simulado<select name="sim">${["Product Owner Open", "Scrum Open", "Outro"].map(o => `<option ${e.sim === o ? "selected" : ""}>${o}</option>`).join("")}</select></label>
    ${[["p", "Pergunta ou tema"], ["marquei", "O que eu marquei"], ["certa", "Resposta correta"], ["regra", "Regra do Guia do Scrum"]].map(([n, r]) => `<label>${r}<textarea name="${n}" ${n === "p" ? "required" : ""}>${esc(e[n])}</textarea></label>`).join("")}
    <label><input type="checkbox" name="revisar" ${e.revisar ? "checked" : ""}> Preciso revisar</label>
    <div class="row"><button class="btn">Salvar</button></div></form></details>
    <label>Mostrar<select id="filtro"><option value="">Todos (${S.erros.length})</option><option value="1" ${filtro ? "selected" : ""}>Preciso revisar (${S.erros.filter(x => x.revisar).length})</option></select></label>
    ${lista.map(([x, i]) => `<div class="card"><div class="mut">${esc(x.sim)}${x.revisar ? " · Preciso revisar" : " · Revisado"}</div><b>${esc(x.p)}</b>
    <div>❌ ${esc(x.marquei)}</div><div>✅ ${esc(x.certa)}</div><div class="mut">${esc(x.regra)}</div>
    <div class="row"><button class="btn sec" data-a="status" data-v="${i}">${x.revisar ? "Já revisei" : "Revisar de novo"}</button><button class="btn sec" data-a="editar" data-v="${i}">Editar</button><button class="btn sec" data-a="apagar" data-v="${i}">Apagar</button></div></div>`).join("") || `<p class="mut">Nada por aqui ainda.</p>`}`;
  }
};

const enun = q => ingles ? q.en : q.p;
const opcoes = q => ingles ? q.ops_en : q.ops;
function cards() {
  const lista = [...QUESTOES, ...S.cards.map((c, i) => ({ ...c, meu: i }))];
  ic = (ic + lista.length) % lista.length;
  const c = lista[ic], meu = c.meu !== undefined;
  const frente = meu ? esc(c.p) : esc(enun(c)) + (c.certas.length > 1 || c.ops.length > 2 ? "" : `<br><span class="mut">${opcoes(c).map(esc).join(" ou ")}?</span>`);
  const verso = meu ? `<b>${esc(c.r)}</b><p>${esc(c.porque)}</p>` : `<b>${c.certas.map(i => esc(opcoes(c)[i])).join(" + ")}</b><p>${esc(c.porque)}</p>`;
  return `<div class="mut">Card ${ic + 1} de ${lista.length}. Toque para virar.</div>
  <button class="flip" data-a="virar">${virado ? verso : frente}</button>
  <div class="row"><button class="btn sec" data-a="card" data-v="-1">← Voltar</button><button class="btn" data-a="card" data-v="1">Próximo →</button>${meu ? `<button class="btn sec" data-a="apagarCard" data-v="${c.meu}">Apagar</button>` : ""}</div>`;
}
function quiz() {
  if (iq >= QUESTOES.length) return `<div class="card"><div class="big">${acertos}/${QUESTOES.length}</div><p>${Math.round(acertos / QUESTOES.length * 100)}% de acerto. A meta é 85%.</p><button class="btn" data-a="refazer">Refazer</button></div>`;
  const q = QUESTOES[iq];
  const cls = i => respondido ? (q.certas.includes(i) ? "ok" : sel.includes(i) ? "no" : "") : sel.includes(i) ? "sel" : "";
  const certo = sel.length === q.certas.length && sel.every(i => q.certas.includes(i));
  return `<div class="mut">Questão ${iq + 1} de ${QUESTOES.length}</div><p><b>${esc(enun(q))}</b></p>
  ${opcoes(q).map((o, i) => `<button class="op ${cls(i)}" data-a="op" data-v="${i}" aria-pressed="${sel.includes(i)}">${respondido && q.certas.includes(i) ? "✓ " : respondido && sel.includes(i) ? "✗ " : ""}${esc(o)}</button>`).join("")}
  ${respondido ? `<div class="card"><b>${certo ? "Acertou!" : "Não foi dessa vez."}</b><p>${esc(q.porque)}</p></div><button class="btn" data-a="prox">Próxima →</button>` : `<button class="btn" data-a="conferir">Conferir</button>`}
  <button class="btn sec" data-a="fim">Encerrar</button>`;
}
function novo() {
  return `<form id="fCard"><label>Pergunta<textarea name="p" required></textarea></label><label>Resposta<textarea name="r" required></textarea></label><label>Justificativa (opcional)<textarea name="porque"></textarea></label><button class="btn">Salvar card</button></form><p class="mut">Seus cards aparecem em Flashcards, depois dos 15 iniciais.</p>`;
}

function render() {
  document.documentElement.dataset.theme = S.tema;
  $("meta[name=theme-color]").content = S.tema === "dark" ? "#141416" : "#ffffff";
  $("#app").innerHTML = TELAS[tela]();
  document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("on", b.dataset.t === tela));
  topo();
}
function ir(t) { tela = t; editando = null; render(); scrollTo(0, 0); }

const ACOES = {
  ir: () => ir("trilha"),
  modo: v => { modo = v; virado = false; },
  lang: () => { ingles = !ingles; },
  virar: () => { virado = !virado; if (virado) estudei(); },
  card: v => { ic += Number(v); virado = false; },
  apagarCard: v => { if (confirm("Apagar este card?")) { S.cards.splice(Number(v), 1); salvar(); virado = false; } },
  op: v => {
    if (respondido) return;
    const i = Number(v), multi = QUESTOES[iq].certas.length > 1;
    sel = sel.includes(i) ? sel.filter(x => x !== i) : multi ? [...sel, i] : [i];
  },
  conferir: () => {
    const c = QUESTOES[iq].certas;
    if (!sel.length) return toast("Escolha uma resposta");
    respondido = true; S.quiz.total++;
    if (sel.length === c.length && sel.every(i => c.includes(i))) { acertos++; S.quiz.certas++; }
    estudei();
  },
  prox: () => { iq++; sel = []; respondido = false; },
  refazer: () => { iq = 0; sel = []; respondido = false; acertos = 0; },
  fim: () => { ACOES.refazer(); ir("inicio"); },
  status: v => { const e = S.erros[v]; e.revisar = !e.revisar; salvar(); },
  editar: v => { editando = Number(v); setTimeout(() => scrollTo(0, 0)); },
  apagar: v => { if (confirm("Apagar este erro?")) { S.erros.splice(Number(v), 1); editando = null; salvar(); } },
  exportar: () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: "application/json" }));
    a.download = `backup-pspo-${dia(new Date())}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
};

$("#app").addEventListener("click", e => {
  const s = e.target.closest("summary");
  if (s && s.parentElement.dataset.sem !== undefined) aberta = s.parentElement.open ? -1 : Number(s.parentElement.dataset.sem);
  if (s && !s.parentElement.open) document.querySelectorAll("#app details").forEach(d => { if (d !== s.parentElement) d.open = false; });
  const b = e.target.closest("[data-a]");
  if (b) { ACOES[b.dataset.a](b.dataset.v); if (b.dataset.a !== "ir" && b.dataset.a !== "fim") render(); }
});
$("#app").addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.dia) {
    S.feitos[t.dataset.dia] = t.checked;
    if (t.checked) { estudei(); toast(pct() === 100 ? "Trilha completa! 🎉" : "Dia concluído ✓"); } else salvar();
    render();
  }
  if (t.id === "filtro") { filtro = !!t.value; render(); }
  if (t.id === "arquivo" && t.files[0]) t.files[0].text().then(txt => {
    const d = JSON.parse(txt);
    if (!d || !d.feitos || !Array.isArray(d.erros)) throw 0;
    if (!confirm("Substituir os dados atuais pelo backup?")) return;
    S = limpar(d); salvar(); render(); toast("Backup restaurado");
  }).catch(() => toast("Arquivo inválido"));
});
$("#app").addEventListener("submit", e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  if (e.target.id === "fCard") S.cards.push(f);
  else {
    f.revisar = !!f.revisar;
    if (editando === null) S.erros.push(f); else S.erros[editando] = f;
    editando = null;
  }
  estudei(); render(); toast("Salvo ✓");
});
$("#nav").addEventListener("click", e => { if (e.target.dataset.t) ir(e.target.dataset.t); });
$("#tema").onclick = () => { S.tema = S.tema === "dark" ? "light" : "dark"; salvar(); render(); };

/* ---------- Pomodoro (usa o relógio, não atrasa em segundo plano) ---------- */
let foco = true, resta = 25 * 60, fim = null;
function pintar() {
  const s = fim ? Math.max(0, Math.round((fim - Date.now()) / 1000)) : resta;
  const t = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  $("#pomoTempo").textContent = t; $("#pomoBtn").textContent = (foco ? "⏱ " : "☕ ") + t;
  $("#pomoFase").textContent = foco ? "Foco" : "Pausa";
  $("#pomoStart").textContent = fim ? "Pausar" : "Começar";
  if (fim && s === 0) {
    fim = null; if (foco) estudei();
    foco = !foco; resta = (foco ? 25 : 5) * 60;
    navigator.vibrate?.(300); toast(foco ? "Pausa acabou" : "Hora da pausa ☕"); pintar();
  }
}
$("#pomoBtn").onclick = () => { const p = $("#pomo"); p.hidden = !p.hidden; $("#pomoBtn").setAttribute("aria-expanded", !p.hidden); };
$("#pomoStart").onclick = () => { if (fim) { resta = Math.max(0, Math.round((fim - Date.now()) / 1000)); fim = null; } else fim = Date.now() + resta * 1000; pintar(); };
$("#pomoReset").onclick = () => { fim = null; foco = true; resta = 25 * 60; pintar(); };
setInterval(pintar, 500);
render(); pintar();
