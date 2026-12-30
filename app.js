// Cenas do Misty
const AVA = `<span class="ava" aria-hidden="true"><img src="lily/mini.webp" alt=""></span>`;
const TELAS = ["lily", "taro", "ceu", "arcanos", "lua", "oraculo"]; let tela = "lily";
const NOMES = { taro: "Tarô", ceu: "Céu", arcanos: "Arcanos", lua: "Lua", oraculo: "Oráculo" };
const ICO = { taro: '<rect x="8" y="3" width="11" height="17" rx="2"/><path d="M8 6 4.5 7.2 8 18M13.5 8.5l1.2 2.5-1.2 2.5-1.2-2.5z"/>', ceu: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>', arcanos: '<path d="M12 3l2.6 6 6.4.6-4.9 4.3 1.5 6.3L12 16.8 6.4 20.2l1.5-6.3L3 9.6 9.4 9z"/>', lua: '<path d="M19 15A8.5 8.5 0 1 1 10 4a7 7 0 0 0 9 11z"/>', oraculo: '<circle cx="12" cy="10" r="7"/><path d="M6.5 20.5h11M8 17l-1.5 3.5M16 17l1.5 3.5"/>' };
const TABS = { ceu: [["mapa", "Mapa"], ["hoje", "Hoje"]], arcanos: [["seu", "Seu arcano"], ["baralho", "Baralho"], ["deusa", "Deusa"]], lua: [["fase", "Fase"], ["ritual", "Ritual"], ["ciclo", "Ciclo"]], oraculo: [["dia", "Carta do dia"], ["esfera", "Esfera"]] };
const cam = { ceu: "mapa", arcanos: "seu", lua: "fase", oraculo: "dia" }; let limpa = []; const PORTAS = Object.keys(NOMES);
const min = s => s.charAt(0).toLowerCase() + s.slice(1);
function pintaTela(v = tela) {
  limpa.forEach(f => f()); limpa = []; $("#tabs").innerHTML = (TABS[v] || []).map(([k, n]) => `<button data-a="cam:${k}" aria-pressed="${cam[v] === k}">${n}</button>`).join("");
  ({ lily() { }, taro: () => T.pinta(), ceu: pintaCeu, arcanos: pintaArcanos, lua: pintaLua, oraculo: pintaOraculo })[v]();
}
function vai(v, jato, de) {
  if (!TELAS.includes(v)) return; if (v === tela && !jato) { if (v === "lily" && !Lily.passo) { document.body.classList.remove("conversa"); Lily.comeca(); } return; }
  fechaFoco(); fechaFolha(); const r = de?.getBoundingClientRect?.(), x = r ? r.left + r.width / 2 : innerWidth / 2, y = r ? r.top + r.height / 2 : innerHeight * .6;
  tela = v; document.body.dataset.v = v; Nevoa.cena(v); if (!jato) { Nevoa.gira(x, y); Som.sopro(); Som.sino(TELAS.indexOf(v)); Fx.solta(x, y, 30, undefined, 1.8); }
  $$(".cena").forEach(t => { const a = t.id === "t-" + v; t.classList.toggle("on", a); t.classList.toggle("novo", a && !jato); t.inert = !a; if (a) { t.style.setProperty("--x", x + "px"); t.style.setProperty("--y", y + "px"); } });
  Grim.ctx = CTX[v] || null; pintaTela(v); Dial.vai(v); if (Grim.aberto && !Grim.escreve) Grim.pinta(); if (location.hash.slice(1) !== v) history.replaceState(null, "", "#" + v);
}
// Mostrador giratório
const Dial = {
  ini() {
    const D = $("#dial"); D.insertAdjacentHTML("beforeend", Array.from({ length: 15 }, (_, i) => { const v = PORTAS[i % 5]; return `<button data-d="${i}" ${i > 4 ? 'tabindex="-1" aria-hidden="true"' : ""} aria-label="${NOMES[v]}"><svg viewBox="0 0 24 24">${ICO[v]}</svg>${NOMES[v]}</button>`; }).join("")); const bs = $$("button", D); let at = -1;
    this.g = giro(D, { passo: 24, fator: .26, muda: a => { $(".tic", D).style.transform = `rotate(${a}deg)`; const k = mod(Math.round(-a / 24), 15); bs.forEach((b, i) => { const g = i * 24 + a, z = Math.abs(mod(g + 180, 360) - 180); b.style.transform = `rotate(${g}deg) translateY(-186px)`; b.style.visibility = z > 40 ? "hidden" : ""; b.classList.toggle("at", i === k); }); if (k !== at) { at = k; if (tela !== "lily" && this.g?.mov > 8) { navigator.vibrate?.(8); Som.sino(k, .05); } } }, solta: a => { const v = PORTAS[mod(Math.round(-a / 24), 5)]; if (tela !== "lily" && v !== tela && this.g?.mov > 8) { this.g.mov = 0; vai(v, false, D); } } });
    this.g.para(0, true); D.onclick = e => { const b = e.target.closest("button"); if (!b || this.g.mov > 8) return; const v = PORTAS[+b.dataset.d % 5]; vai(v, false, b); };
  },
  vai(v) { const i = PORTAS.indexOf(v); if (i < 0) return; const a = this.g.a, k = -i * 24, d = mod(k - a + 60, 120) - 60; this.g.para(a + d); }
};
// Altar da entrada: cinco portais em órbita
const Altar = {
  ini() {
    const A = $("#altar"), arte = { taro: `<i class="cd dorso"></i><i class="cd dorso"></i><i class="cd dorso"></i>`, ceu: `<svg viewBox="0 0 100 100" fill="none" stroke="#f0cfe6"><circle cx="50" cy="50" r="46" fill="#1c2a80"/><circle cx="50" cy="50" r="33"/><path d="M50 4v13M50 83v13M4 50h13M83 50h13M17.5 17.5l9 9M73.5 73.5l9 9M82.5 17.5l-9 9M26.5 73.5l-9 9"/><path d="M50 19 77 66H23Z" stroke="#8fb0ff"/><path d="M50 81 23 34h54Z" stroke="#ff8aa5"/><circle cx="50" cy="50" r="9" fill="#f0cfe6"/></svg>`, arcanos: `<img class="cd" src="${img("17")}" alt="" style="transform:rotate(-6deg);border:2px solid #f9f0ff">`, lua: `<canvas></canvas>`, oraculo: `<i class="bola"></i>` };
    A.innerHTML = PORTAS.map(v => `<button class="astro" data-p="${v}"><span>${arte[v]}</span>${NOMES[v]}</button>`).join(""); const bs = $$(".astro", A), h = Ceu.hoje(); LuaV.pinta($("canvas", A), h ? h.f : 120);
    this.g = giro(A, { fator: .42, muda: a => { const rx = Math.min(innerWidth * .37, 300); bs.forEach((b, i) => { const t = (i * 72 + a) * Math.PI / 180, z = Math.cos(t); b.style.transform = `translate3d(${Math.sin(t) * rx}px,${4 + z * 44}px,0) scale(${.74 + z * .26})`; b.style.zIndex = Math.round(z * 10) + 20; b.style.opacity = .82 + z * .18; }); } }); this.g.para(0, true);
    let u = performance.now(), n = 0; A.addEventListener("pointerdown", () => u = performance.now() + 5000); if (!calmo) setInterval(() => { if (tela === "lily" && !document.hidden && performance.now() > u + 2500 && !document.body.matches(".conversa,.digita")) this.g.para(this.g.a - .5, false); }, 60);
    A.onclick = e => { const b = e.target.closest(".astro"); if (!b || this.g.mov > 8) return; b.animate([{ transform: b.style.transform }, { transform: b.style.transform + " scale(2.6)", opacity: 0 }], { duration: 520, easing: "ease-in" }); vai(b.dataset.p, false, b); };
    addEventListener("resize", () => this.g.para(this.g.a, true));
  }
};
// O Grimório percebe a carta que volta
function notaCarta(id) { const v = Grim.vezes(id); if (v.length) { setTimeout(() => { Grim.recebe(); Grim.sussurra(`${CARTAS[id].nome} já está no seu Grimório${v.length > 1 ? `, ${v.length} vezes` : `, em ${dataBR(v[0])}`}.`); }, 700); } }


/* ---------- Tarô ---------- */
const LUG = { conselho: [[50, 50]], tempo: [[20, 50], [50, 50], [80, 50]], amor: [[20, 26], [80, 26], [50, 26], [34, 76], [66, 76]], celta: [[38, 50], [38, 50, 90], [38, 82], [13.5, 50], [38, 18], [62.5, 50], [87, 85], [87, 61.5], [87, 38], [87, 14.5]] };
const LARG = { conselho: [.52, .92], tempo: [.27, .6], amor: [.265, .44], celta: [.2, .285] };
const T = {
  et: "escolha", tir: "tempo", inv: true, perg: "", ord: [], picks: [], v: null, salvo: false,
  pinta() { cancelAnimationFrame(this.raf); this[this.et](); }, passa(e) { this.et = e; this.pinta(); },
  get cfg() { return TIRAGENS.find(t => t.id === this.tir); },
  coloca(cx, tp, tir) { const W = tp.clientWidth, H = tp.clientHeight, [a, b] = LARG[tir], w = Math.min(W * a, H * b * .62), h = w / .62, L = LUG[tir]; cx.forEach((c, i) => { const p = L[i]; c.style.width = w + "px"; c.style.height = h + "px"; c.style.opacity = p ? 1 : 0; const q = p || [50, 50]; c.style.transform = `translate(${W * q[0] / 100 - w / 2}px,${H * q[1] / 100 - h / 2}px) rotate(${q[2] || 0}deg) scale(${q[2] ? .82 : p ? 1 : .6})`; c.style.zIndex = q[2] ? 3 : p ? 2 : 1; }); },
  escolha() {
    const c = this.cfg; $("#taro").innerHTML = `<div class="tarocena"><h1 class="foil e">O que você quer saber?</h1><div class="tampo incl e e1" id="tp"><div class="chao">${Array.from({ length: 10 }, () => `<div class="cx dorso"></div>`).join("")}</div></div>
<div class="nomes e e2"><button data-t="muda:-1" aria-label="Tiragem anterior">‹</button><div><h2 id="tN"></h2><p class="sub" id="tD"></p><div class="ptn">${TIRAGENS.map(() => "<i></i>").join("")}</div></div><button data-t="muda:1" aria-label="Próxima tiragem">›</button></div>
<div class="form e e3" style="width:100%;text-align:center"><input type="text" id="tPerg" aria-label="Sua pergunta" maxlength="160" style="text-align:center" placeholder="Escreva sua pergunta, ou só pense nela" value="${esc(this.perg)}"></div><div class="lin e e4"><button class="bt" data-t="mist">Embaralhar</button><label class="sw"><input type="checkbox" id="tInv" ${this.inv ? "checked" : ""}>Invertidas</label></div></div>`;
    $("#tPerg").oninput = e => this.perg = e.target.value; $("#tInv").onchange = e => this.inv = e.target.checked; this.nome(); const P = $("#tp"); let x0 = null; P.onpointerdown = e => x0 = e.clientX; P.onpointerup = e => { if (x0 != null && Math.abs(e.clientX - x0) > 40) this.acao("muda:" + (e.clientX < x0 ? 1 : -1)); x0 = null; };
  },
  nome() { const c = this.cfg, i = TIRAGENS.indexOf(c); $("#tN").textContent = c.nome; $("#tD").textContent = c.sub; $$(".ptn i").forEach((e, k) => e.classList.toggle("on", k === i)); this.coloca($$("#tp .cx"), $("#tp"), c.id); },
  ...Mesa,
  jogo() {
    const c = this.cfg, n = this.picks.filter(p => p.a).length, fim = n === this.picks.length; $("#taro").innerHTML = `<div class="tarocena"><h2 class="e" id="jT">${esc(this.perg || c.nome)}</h2><div class="tampo" id="jg"><div class="chao">${this.picks.map((p, i) => `<div class="cx"><button class="ct${p.a ? " a" : ""}${p.inv ? " r" : ""}" data-j="${i}" aria-label="${p.a ? CARTAS[p.id].nome : "Virar carta: " + p.pos}"><span class="g"><span class="dorso"></span><img class="fr" src="${img(p.id)}" alt=""></span></button></div>`).join("")}</div></div><div id="jA" class="lin"></div></div>`;
    const cx = $$("#jg .cx"), tp = $("#jg"); cx.forEach(e => { e.style.transition = "none"; e.style.transform = `translate(${tp.clientWidth / 2 - 40}px,${tp.clientHeight}px)`; }); void tp.offsetWidth; cx.forEach((e, i) => { e.style.transition = ""; e.style.transitionDelay = i * 70 + "ms"; }); this.coloca(cx, tp, c.id); this.pe();
    $("#jg").onclick = e => { const b = e.target.closest("[data-j]"); if (b) this.foca(+b.dataset.j, b); };
  },
  pe() { const k = this.picks.findIndex(p => !p.a), A = $("#jA"); if (!A) return; $$("#jg .ct").forEach((b, i) => b.classList.toggle("prox", i === k)); A.innerHTML = k >= 0 ? `<button class="bt" data-t="prox">${k ? "Próxima carta" : "Virar a primeira"}</button>` : `<button class="bt" data-t="ler">A leitura da Lily</button><button class="ch" data-t="nova">Nova tiragem</button>`; if (Grim.aberto && !Grim.escreve) Grim.pinta(); },
  foca(i, de) { abreFoco(this.picks.map((p, k) => ({ ...p, ps: this.cfg.pos[k] })), i, de, k => { const p = this.picks[k]; if (!p.a) { p.a = true; const b = $(`[data-j="${k}"]`); b?.classList.add("a"); b?.setAttribute("aria-label", CARTAS[p.id].nome); notaCarta(p.id); this.pe(); } }); },
  resumo() {
    const cs = this.picks.map(p => CARTAS[p.id]), m = cs.filter(c => c.maior).length, inv = this.picks.filter(p => p.inv).length, n = {}; cs.forEach(c => c.naipe && (n[c.naipe] = (n[c.naipe] || 0) + 1)); const t = Object.entries(n).sort((a, b) => b[1] - a[1])[0], o = [];
    if (cs.length < 3) return ""; if (m >= cs.length / 2) o.push(`Muitos arcanos maiores (${m} de ${cs.length}): o assunto é maior que o dia a dia.`); else if (!m) o.push("Nenhum arcano maior: está tudo nas suas mãos, em gestos pequenos.");
    if (t && t[1] > 1) o.push(`${NAIPES[t[0]].nome} aparece ${t[1]} vezes: ${NAIPES[t[0]].el}, ${NAIPES[t[0]].tema}.`); if (inv > cs.length / 2) o.push("Mais da metade invertida: a energia existe, mas está presa por dentro."); return o.join(" ") || "Forças variadas na mesa: nenhum elemento manda sozinho.";
  },
  sintese() {
    const r = this.resumo(); abreFolha(`<h2>${esc(this.perg || this.cfg.nome)}</h2>${r ? `<p>${r}</p>` : ""}<div class="lilyfala">${AVA}<p id="tv" style="white-space:pre-wrap">${esc(this.v || (Lily.ia ? "Quer que eu una as cartas em uma história só?" : "As cartas já falaram. Agora escute o que mexe em você."))}</p></div><div class="lin">${Lily.ia && !this.v ? `<button class="bt" data-t="unir">Sim, una as cartas</button>` : ""}<button class="bt${Lily.ia && !this.v ? " v" : ""}" data-t="guarda" ${this.salvo ? "disabled" : ""}>${this.salvo ? "Guardada" : "Guardar no Grimório"}</button></div>`);
  },
  descr() { return `Tiragem "${this.cfg.nome}". Pergunta: ${this.perg || "não dita"}.\n` + this.picks.map((p, i) => `${p.pos} (${this.cfg.pos[i][1]}): ${CARTAS[p.id].nome}${p.inv ? " invertida" : ""}. ${p.inv ? CARTAS[p.id].sombra : CARTAS[p.id].luz}`).join("\n"); },
  async acao(a, el) {
    const [c, v] = a.split(":");
    if (c === "muda") { const i = TIRAGENS.indexOf(this.cfg); this.tir = TIRAGENS[mod(i + +v, TIRAGENS.length)].id; Som.sino(i + 2); Som.sopro(); return this.nome(); }
    if (c === "prox") { const k = this.picks.findIndex(p => !p.a); return this.foca(k, $(`[data-j="${k}"]`)); } if (c === "ler") return this.sintese();
    if (c === "mist") return this.passa("mistura"); if (c === "auto") { el.disabled = true; return this.auto(); }
    if (c === "nova") { fechaFolha(); this.v = null; this.salvo = false; this.picks = []; return this.passa("escolha"); }
    if (c === "guarda") { if (this.salvo) return; this.salvo = true; Grim.guarda({ tipo: "tiragem", titulo: this.perg || this.cfg.nome, cartas: this.picks.map(({ id, inv, pos }) => ({ id, inv, pos })), texto: this.v || this.resumo() }, $("#folha.on .bt:not(.v)") || $("#jA")); if ($("#folha").classList.contains("on")) this.sintese(); return; }
    if (c === "unir") {
      el.disabled = true; el.textContent = "Lendo..."; const o = $("#tv"); o.textContent = "Shhh... elas estão falando.";
      try { const r = await Lily.pede("Una estas cartas em uma leitura só, ligando uma à outra e à pergunta. Até 150 palavras, em 2 ou 3 parágrafos curtos. Termine com um gesto concreto para hoje.\n" + this.descr(), t => { if (o.isConnected && t) o.textContent = t; }); this.v = r; Lily.conv.push({ role: "user", content: "Tirei cartas na mesa. " + this.descr() }, { role: "assistant", content: r }); if (this.salvo) { const k = Grim.itens("tiragem")[0]; if (k) { const { k: id, ...e } = k; Cofre.grava(id, { ...e, texto: r }); } } }
      catch (e) { if (e?.code === "not_granted") Lily.ia = null; o.textContent = "Desta vez elas pedem silêncio. Leia cada carta e escute o que mexe em você."; el.disabled = false; el.textContent = "Tentar de novo"; return; }
      if ($("#folha").classList.contains("on") && tela === "taro") this.sintese();
    }
  }
};


/* ---------- Carta em foco ---------- */
const F = { l: [], i: 0, cb: null, de: null };
function abreFoco(l, i, de, cb) { F.l = l; F.cb = cb; F.volta = document.activeElement; $("#foco").classList.add("on"); mostraFoco(i, de); }
function mostraFoco(i, de) {
  F.i = i; const p = F.l[i], c = CARTAS[p.id], n = F.l.length, E = $("#foco"), virada = !!p.a, v = Grim.vezes(p.id).length; E.style.setProperty("--cor", c.cor);
  E.innerHTML = `<button class="x" data-a="ffoco" aria-label="Fechar">×</button><div class="gc" id="gc"><div class="tl"><span class="ct ${virada ? "a" : ""} ${p.inv ? "r" : ""}"><span class="g"><span class="dorso"></span><img class="fr" src="${img(p.id)}" alt="${c.nome}"></span></span></div></div><div class="tx" id="fx1"></div>`; E.scrollTop = 0;
  const g = $("#gc"), ct = $(".ct", g); if (de && !calmo) { const a = de.getBoundingClientRect(), b = g.getBoundingClientRect(); g.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${Math.min(a.width, a.height) / b.width})` }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.2,.9,.25,1)" }); } else g.animate([{ transform: "translateX(60px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "ease-out" });
  const cor = c.maior ? ["#1a0618", "#8a1244", c.cor] : { c: ["#060a30", "#2447b8", "#8fb0ff"], o: ["#150630", "#6a2fa8", "#e0a8f0"], e: ["#080a26", "#3a4488", "#c3d6ff"], p: ["#220410", "#a01638", "#ff7a5c"] }[c.naipe]; Nevoa.cor(cor);
  const txt = () => { if (F.i !== i || !E.classList.contains("on")) return; $("#fx1").innerHTML = `${p.ps ? `<p class="sub e">${p.ps[0]}: ${min(p.ps[1])}</p>` : c.arq ? `<p class="sub e">Arcano ${c.num}. ${c.arq}</p>` : `<p class="sub e">${NAIPES[c.naipe].nome}, ${NAIPES[c.naipe].el}</p>`}<h2 class="foil e e1">${c.nome}${p.inv ? " (invertida)" : ""}</h2>${p.ps ? `<p class="e e2">${p.inv ? c.sombra : c.luz}</p>` : `<p class="e e2">${c.luz}</p><p class="sub e e2">Na sombra: ${min(c.sombra)}</p>`}${c.dica ? `<p class="dica e e3">${c.dica}</p>` : ""}${v && !p.ps ? `<p class="sub peq e e3">Já apareceu ${v} ${v > 1 ? "vezes" : "vez"} no seu Grimório.</p>` : ""}<div class="nv e e4">${n > 1 && i ? `<button class="ch" data-a="fv:${i - 1}">Anterior</button>` : ""}${n > 1 ? `<button class="bt" data-a="${i < n - 1 ? "fv:" + (i + 1) : "ffim"}">${i < n - 1 ? "Próxima" : "Ver a mesa"}</button>` : `<button class="bt" data-a="pcarta:${c.id}">Perguntar à Lily</button><button class="ch" data-a="ncarta:${c.id}">Anotar</button>`}</div>`; };
  if (virada) txt(); else setTimeout(() => { if (F.i !== i || !ct.isConnected) return; ct.classList.add("a"); p.a = true; Som.sopro(); Som.sino(c.maior ? 9 : 4 + i); navigator.vibrate?.(18); setTimeout(() => { if (!ct.isConnected) return; Fx.em(g, c.maior ? 90 : 40, [c.cor, "#f9f0ff", "#f0cfe6"], c.maior ? 2.4 : 1.5); Nevoa.gira(innerWidth / 2, innerHeight * .35, c.maior ? .9 : .45); }, 380); F.cb?.(i); setTimeout(txt, 480); }, calmo ? 0 : de ? 640 : 260);
  const tl = $(".tl", g); g.onpointermove = e => { const b = g.getBoundingClientRect(); tl.style.transform = `rotateY(${((e.clientX - b.left) / b.width - .5) * 30}deg) rotateX(${-((e.clientY - b.top) / b.height - .5) * 22}deg)`; }; g.onpointerleave = () => tl.style.transform = ""; $(".x", E).focus({ preventScroll: true });
}
function fechaFoco() { const E = $("#foco"); if (!E.classList.contains("on")) return; E.classList.remove("on"); Nevoa.cena(tela); F.i = -1; F.volta?.isConnected && F.volta.focus({ preventScroll: true }); }
const abreFicha = (id, inv, de) => abreFoco([{ id, inv, a: true }], 0, de);
function abreFolha(h) { const f = $("#folha"); f.innerHTML = `<button class="x" data-a="ffolha" aria-label="Fechar">×</button><div class="in">${h}</div>`; f.classList.add("on"); }
function fechaFolha() { $("#folha").classList.remove("on"); }

/* ---------- Céu ---------- */
let sigSel = null, edita = false, novaCid = null, horosc = {}, plSel = 0;
let CID = null; const semAc = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
async function cidades() { if (!CID) CID = fetch("cidades.csv").then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => t.trim().split("\n").slice(1).map(l => { const [n, u, la, lo, f, c] = l.split(","); return { nome: `${n}, ${u}`, lat: +la, lon: +lo, fuso: f, cap: +c, b: semAc(n) }; })).catch(e => { CID = null; throw e; }); return CID; }
function buscaCidade(inp, res, ok) {
  let z = 0; inp.addEventListener("input", async () => { ok(null); const q = semAc(inp.value.trim()).split(",")[0], m = ++z; if (q.length < 2) return res.innerHTML = ""; let l; try { l = await cidades(); } catch { res.innerHTML = "<span style='padding:12px'>Não consegui abrir a lista de cidades. Tente de novo.</span>"; return; } if (m !== z) return;
    const r = l.filter(c => c.b.startsWith(q)).sort((a, b) => b.cap - a.cap || a.b.length - b.b.length).concat(q.length > 3 ? l.filter(c => !c.b.startsWith(q) && c.b.includes(q)) : []).slice(0, 5); res.innerHTML = r.length ? r.map((c, i) => `<button type="button" data-c="${i}">${esc(c.nome)}</button>`).join("") : "<span style='padding:12px'>Não achei. Tente a cidade grande mais próxima.</span>";
    $$("[data-c]", res).forEach(b => b.onclick = () => { const c = r[+b.dataset.c]; inp.value = c.nome; res.innerHTML = ""; ok({ nome: c.nome, lat: c.lat, lon: c.lon, fuso: c.fuso }); }); });
}
const semCeu = `<div class="rol"><h1>O céu está encoberto</h1><p>Os cálculos não carregaram. Verifique a conexão e abra o app de novo.</p></div>`;
function pintaCeu() { if (!window.Astronomy) return $("#ceu").innerHTML = semCeu; cam.ceu === "hoje" ? ceuHoje() : ceuMapa(); }
function ceuMapa() {
  const p = perfil(), m = Ceu.mapa(p), C = $("#ceu");
  if (!m || edita) {
    C.innerHTML = `<div class="rol"><h1 class="foil e">Quando o céu viu você?</h1><form class="form e e1" id="fNasc"><label>Nome<input type="text" id="nNome" maxlength="30" value="${esc(p.nome || "")}"></label><div class="dois"><label>Nascimento<input type="date" id="nData" required min="1920-01-01" max="${hojeISO()}" value="${esc(p.data || "")}"></label><label>Hora<input type="time" id="nHora" value="${esc(p.hora || "")}"></label></div><label>Cidade<input type="text" id="nCid" autocomplete="off" placeholder="Digite e escolha na lista" value="${esc(p.cidade?.nome || "")}"></label><div class="res" id="nRes"></div><p class="sub peq">Sem a hora, eu mostro tudo menos o ascendente.</p><div class="lin"><button class="bt">Revelar meu céu</button>${p.data ? `<button type="button" class="ch" id="nCan">Cancelar</button>` : ""}</div></form></div>`;
    novaCid = p.cidade || null; buscaCidade($("#nCid"), $("#nRes"), c => novaCid = c); $("#nCan")?.addEventListener("click", () => { edita = false; pintaCeu(); });
    $("#fNasc").onsubmit = e => { e.preventDefault(); if ($("#nCid").value.trim() && !novaCid) { $("#nRes").innerHTML = "<span style='padding:12px'>Escolha a cidade na lista para eu saber as coordenadas.</span>"; return $("#nCid").focus(); } Cofre.grava("perfil", { ...perfil(), nome: $("#nNome").value.trim(), data: $("#nData").value, hora: $("#nHora").value, cidade: novaCid, ts: Date.now() }); edita = false; sigSel = null; horosc = {}; Nevoa.gira(innerWidth / 2, innerHeight * .4); Som.sino(7); pintaTela(); Fx.em($("#roda"), 90, undefined, 2.4); }; return;
  }
  const it = m.pl.map(q => ({ ...q })); if (m.asc != null) it.splice(2, 0, { k: "Asc", n: "Ascendente", t: "como o mundo vê você primeiro", g: m.asc, s: m.ascS, gr: Math.floor(m.asc % 30) });
  C.innerHTML = `<div class="rol" style="gap:12px"><div class="roda e" id="roda">${rodaSVG(m, it)}<i class="pt"></i></div><div id="plT" style="min-height:150px;display:grid;gap:6px;align-content:start;justify-items:center" aria-live="polite"></div><div class="lin e e2"><button class="ch" data-a="editar">Editar nascimento</button><button class="ch" data-a="mapa">Guardar no Grimório</button></div></div>`;
  const R = $("#roda"), gg = $(".gg", R), fx = $$(".fx", R), pn = $$("[data-pl]", R); let at = -1; const ang = q => -(180 - q.g) - 90; // leva o astro ao topo
  const diz = i => { const q = it[i]; $("#plT").innerHTML = `<h2 class="foil e">${q.n} em ${q.k === "Moon" && m.luaDuv ? m.luaDuv.map(s => SIGNOS[s].nome).join(" ou ") : SIGNOS[q.s].nome}</h2><p class="sub peq e">${q.t.charAt(0).toUpperCase() + q.t.slice(1)}, a ${q.gr}°</p><p class="e e1">${q.k === "Sun" ? SIGNOS[q.s].texto : q.k === "Moon" ? (m.luaDuv ? "A Lua mudou de signo nesse dia. A hora exata decide." : `Por dentro, você ${LUA_EM[q.s]}.`) : q.k === "Asc" ? `À primeira vista, você ${SIGNOS[q.s].asc}.` : `Aqui o tom é de ${SIGNOS[q.s].chave}. ${SIGNOS[q.s].texto}`}</p>`; };
  const g = giro(R, { eixo: "ang", fator: 1, muda: a => { gg.style.transform = `rotate(${a}deg)`; fx.forEach(e => e.style.transform = `rotate(${-a}deg)`); const k = it.map((q, i) => [Math.abs(mod(a - ang(q) + 180, 360) - 180), i]).sort((x, y) => x[0] - y[0])[0][1]; if (k !== at) { at = k; plSel = k; pn.forEach(e => e.classList.toggle("at", +e.dataset.pl === k)); diz(k); Som.sino(k, .06); navigator.vibrate?.(6); } }, solta: a => { const d = mod(ang(it[at]) - a + 180, 360) - 180; if (Math.abs(d) > .5) g.para(a + d); } });
  limpa.push(g.fim); plSel = Math.min(plSel, it.length - 1); g.para(ang(it[plSel]) - 140, true); g.para(ang(it[plSel])); R.addEventListener("click", e => { const b = e.target.closest("[data-pl]"); if (b && g.mov < 8) { const d = mod(ang(it[+b.dataset.pl]) - g.a + 180, 360) - 180; g.para(g.a + d); } });
  R.tabIndex = 0; R.setAttribute("role", "slider"); R.setAttribute("aria-label", "Roda do mapa. Setas para trocar de astro"); R.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = mod(at + d, it.length); g.para(g.a + mod(ang(it[n]) - g.a + 180, 360) - 180); } };
}
function ceuHoje() {
  const p = perfil(), m = Ceu.mapa(p), h = Ceu.hoje(); if (sigSel == null) sigSel = m?.sol ?? h.sol;
  $("#ceu").innerHTML = `<div class="rol"><div class="zod e" id="zod" role="group" aria-label="Escolha o signo">${SIGNOS.map(g => `<button data-s="${g.i}"><b>${glifo(g.i)}</b>${g.nome}</button>`).join("")}</div><div id="hT" style="display:grid;gap:11px;justify-items:center;min-height:270px;align-content:start" aria-live="polite"></div></div>`;
  const Z = $("#zod"), bs = $$("button", Z); let at = -1; const diz = s => { const c = mod(h.lua - s, 12), v = mod(h.venus - s, 12); $("#hT").innerHTML = `<h1 class="foil e">${CASAS[c][0]}</h1><p class="e e1">${CASAS[c][1]}</p><p class="e e2">${VENUS_CASA[v]}</p><p class="dica e e3">${CASAS[c][2]}</p><p class="sub peq e e3">Lua em ${SIGNOS[h.lua].nome}, casa ${c + 1}. Vênus em ${SIGNOS[h.venus].nome}, casa ${v + 1}.${h.retro ? " Mercúrio retrógrado: releia antes de enviar." : ""}</p>${Lily.ia ? `<button class="ch e e4" data-a="hor:${s}">Lily, conte mais</button>` : ""}`; };
  const poe = () => { const k = Math.max(0, Math.min(11, Math.round(Z.scrollLeft / 120))); if (k !== at) { at = k; sigSel = k; bs.forEach((b, i) => b.classList.toggle("at", i === k)); Som.sino(k, .06); diz(k); } }; const s0 = sigSel; Z.scrollLeft = s0 * 120; poe(); Z.onscroll = poe; Z.onclick = e => { const b = e.target.closest("button"); if (b) Z.scrollTo({ left: b.dataset.s * 120, behavior: calmo ? "auto" : "smooth" }); };
}
function guardaMapa() { const p = perfil(), m = Ceu.mapa(p); if (!m) return; Grim.guarda({ tipo: "nota", titulo: "Meu mapa astral", texto: m.pl.map(q => `${q.n} em ${SIGNOS[q.s].nome}`).join("\n") + (m.ascS != null ? `\nAscendente em ${SIGNOS[m.ascS].nome}` : "") }, $("#roda")); }


/* ---------- Arcanos ---------- */
let aba = "maior", qz = null, cofI = 0;
function pintaArcanos() { ({ seu: arcSeu, baralho: arcBaralho, deusa: arcDeusa })[cam.arcanos](); }
function arcSeu() {
  const p = perfil(), A = $("#arcanos"); if (!p.data) { A.innerHTML = `<div class="rol"><h1 class="foil e">Qual arcano mora em você?</h1><p class="e e1">A soma da sua data de nascimento aponta uma das 22 grandes cartas.</p><form class="form e e2" id="fArc"><label>Nascimento<input type="date" id="aData" required min="1920-01-01" max="${hojeISO()}"></label><div class="lin"><button class="bt">Somar</button></div></form></div>`; $("#fArc").onsubmit = e => { e.preventDefault(); Cofre.grava("perfil", { ...perfil(), data: $("#aData").value, ts: Date.now() }); arcSeu(); }; return; }
  const a = arcano(p.data), y = new Date().getFullYear(), b = arcano(p.data, y), c = CARTAS[a.n], d = CARTAS[b.n];
  A.innerHTML = `<div class="rol"><p class="soma" id="soma" style="min-height:2.6em"></p><button class="cartao" id="aC" aria-label="Ver ${c.nome} de perto"><span class="ct"><span class="g"><span class="dorso"></span><img class="fr" src="${img(c.id)}" alt="${c.nome}"></span></span></button><div id="aT" style="min-height:170px;display:grid;gap:9px;justify-items:center;align-content:start"></div></div>`;
  const S = $("#soma"), ct = $("#aC .ct"); (async () => { for (const x of a.passos) { S.innerHTML = `<span class="foil e" style="display:block">${x}</span>`; Som.sino(a.passos.indexOf(x) + 2); await espera(1150); if (!S.isConnected) return; } ct.classList.add("a"); Som.sino(9); await espera(450); if (!S.isConnected) return; Fx.em(ct, 80, undefined, 2.2); Nevoa.gira(innerWidth / 2, innerHeight * .4, .7); $("#aT").innerHTML = `<h1 class="foil e">${c.nome}</h1><p class="e e1"><b>${c.arq}.</b> ${c.luz}</p><p class="sub e e2">Em ${y}, você atravessa <button data-carta="${d.id}" style="text-decoration:underline;min-height:30px;color:#fff">${d.nome}</button>,&nbsp;${d.chave}.</p>`; })();
  $("#aC").onclick = () => abreFicha(c.id, false, $("#aC"));
}
function arcBaralho() {
  const cs = Object.values(CARTAS).filter(c => aba === "maior" ? c.maior : c.naipe === aba); cofI = Math.min(cofI, cs.length - 1);
  $("#arcanos").innerHTML = `<div class="rol"><div class="naip">${[["maior", "Maiores"], ...Object.entries(NAIPES).map(([k, n]) => [k, n.nome])].map(([k, n]) => `<button data-a="aba:${k}" aria-pressed="${k === aba}">${n}</button>`).join("")}</div><div class="cof e" id="cof" tabindex="0" aria-label="Baralho. Setas para percorrer">${cs.map((c, i) => `<button data-i="${i}" tabindex="-1" aria-label="${c.nome}"><img alt=""></button>`).join("")}</div><div id="cT" style="min-height:120px;display:grid;gap:6px;align-content:start;justify-items:center" aria-live="polite"></div></div>`;
  const C = $("#cof"), bs = $$("button", C); let at = -1; const w = C.clientHeight * .92 * .62;
  const g = giro(C, { passo: 60, fator: .5, muda: a => { const x = -a / 60; bs.forEach((b, i) => { const d = i - x, m = Math.abs(d); if (m > 4) { b.style.visibility = "hidden"; return; } b.style.visibility = ""; const im = b.firstChild; if (!im.src) im.src = img(cs[i].id); const s = Math.sign(d), k = Math.min(1, m); b.style.transform = `translateX(${-w / 2 + s * (k * w * .72 + Math.max(0, m - 1) * w * .34)}px) translateZ(${-k * 190 - Math.max(0, m - 1) * 60}px) rotateY(${-s * k * 48}deg)`; b.style.zIndex = 20 - Math.round(m * 3); b.style.opacity = 1 - Math.max(0, m - 2) * .45; }); const k = Math.max(0, Math.min(cs.length - 1, Math.round(x))); if (k !== at) { at = cofI = k; const c = cs[k]; $("#cT").innerHTML = `<h2 class="foil e">${c.nome}</h2><p class="e e1">${c.arq ? `${c.arq}. ` : ""}${c.luz}</p>`; Som.sopro(); Som.sino(k, .05); } }, solta: a => { const l = -(cs.length - 1) * 60; if (a > 0) g.para(0); else if (a < l) g.para(l); } });
  limpa.push(g.fim); g.para(-(cofI + 3) * 60, true); g.para(-cofI * 60); C.onclick = e => { const b = e.target.closest("button"); if (!b || g.mov > 8) return; const i = +b.dataset.i; i === at ? abreFicha(cs[i].id, false, b) : g.para(-i * 60); }; C.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) g.para(-Math.max(0, Math.min(cs.length - 1, at + d)) * 60); if (e.key === "Enter") abreFicha(cs[at].id, false, bs[at]); };
}
function arcDeusa() {
  const p = perfil(), D = $("#arcanos"); if (qz) { const q = QUIZ[qz.length]; D.innerHTML = `<div class="rol"><div class="energia"><i style="width:${qz.length / QUIZ.length * 100}%"></i></div><h1 class="foil e">${q[0]}</h1><div class="opq">${q[1].map((o, i) => `<button class="mold e e${i + 1}" data-a="qz:${o[1]}">${o[0]}</button>`).join("")}</div></div>`; }
  else if (p.deusa) { const d = DEUSAS[p.deusa]; D.innerHTML = `<div class="rol"><button class="cartao e" data-carta="${d[5]}" aria-label="Ver ${CARTAS[d[5]].nome}"><img src="${img(d[5])}" alt="${CARTAS[d[5]].nome}"></button><h1 class="foil e e1">${d[0]} rege você</h1><p class="e e2"><b>${d[1]}.</b> ${d[2]}</p><p class="sub e e3">Cuidado com ${min(d[3])} Símbolos: ${d[4].toLowerCase()}.</p><div class="lin e e4"><button class="bt" data-a="gdeusa">Guardar no Grimório</button><button class="ch" data-a="quiz">Refazer</button></div></div>`; }
  else D.innerHTML = `<div class="rol"><h1 class="foil e">Qual deusa rege você?</h1><p class="e e1">Sete perguntas, sete deusas. Responda pelo corpo, não pela cabeça.</p><div class="lin e e2"><button class="bt" data-a="quiz">Começar</button></div></div>`;
}

/* ---------- Lua ---------- */
function cicloHoje(c) { if (!c?.ini) return null; const [a, m, d] = c.ini.split("-").map(Number), h = new Date(), n = Math.round((Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()) - Date.UTC(a, m - 1, d)) / 864e5); if (n < 0) return null; const dur = +c.dur || 28, dia = n % dur + 1, ov = dur - 14; return { dia, dur, ov, f: dia <= 5 ? 0 : dia < ov - 1 ? 1 : dia <= ov + 1 ? 2 : 3, lim: [0, 5, ov - 2, ov + 1, dur] }; }
function anelSVG(z) { const pt = (d, r) => { const a = d / z.dur * 6.28318 - 1.5708; return [150 + r * Math.cos(a), 150 + r * Math.sin(a)].map(v => v.toFixed(1)); }; let s = ""; CICLO.forEach((f, i) => { const a = z.lim[i] + .12, b = z.lim[i + 1] - .12; if (b <= a) return; s += `<path d="M${pt(a, 126)}A126 126 0 ${(b - a) / z.dur > .5 ? 1 : 0} 1 ${pt(b, 126)}" fill="none" stroke="${f[4]}" stroke-width="22"/>`; }); const p = pt(z.dia - .5, 126); return `<svg class="anel" viewBox="0 0 300 300" role="img" aria-label="Dia ${z.dia} de ${z.dur}">${s}<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="#f7eeff" stroke="#0c0f38" stroke-width="4"/><text x="150" y="146" text-anchor="middle" fill="#f7eeff" font-size="46" font-family="Federo,sans-serif">Dia ${z.dia}</text><text x="150" y="176" text-anchor="middle" fill="#cbb6e6" font-size="17" font-family="Figtree,sans-serif">${CICLO[z.f][0]}, ${CICLO[z.f][1]}</text></svg>`; }
let luaDias = 0;
function pintaLua() { if (!window.Astronomy) return $("#lua").innerHTML = semCeu; ({ fase: luaFase, ritual: luaRitual, ciclo: luaCicloT })[cam.lua](); }
function luaFase() {
  const fs = Ceu.fases(); $("#lua").innerHTML = `<div class="rol" style="gap:12px"><canvas id="luaC" class="e" role="slider" tabindex="0" aria-label="Arraste a Lua para viajar no tempo"></canvas><div class="regua e e1" id="reg"></div><div id="lT2" style="min-height:138px;display:grid;gap:5px;align-content:start;justify-items:center" aria-live="polite"></div><div class="fas e e2">${fs.map(x => `<button data-d="${+x.d}">${x.n}<span>${x.d.toLocaleDateString("pt-BR", { day: "numeric", month: "short" }).replace(".", "").replace(" de ", " ")}</span></button>`).join("")}</div></div>`;
  const C = $("#luaC"), t0 = Date.now(); let ch = ""; const mostra = a => { const n = -a / 14; luaDias = n; const d = new Date(t0 + n * 864e5), h = Ceu.hoje(d); LuaV.pinta(C, h.f); $("#reg").style.backgroundPositionX = `calc(50% + ${a}px)`; const dia = Math.round(n), k = dia + h.i; if (k !== ch) { ch = k; const f = FASES[h.i]; $("#lT2").innerHTML = `<p class="sub">${dia === 0 ? "Hoje" : d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</p><h1 class="foil">${f[0]}</h1><p>Em ${SIGNOS[h.lua].nome}, ${h.luz}% iluminada. ${f[2]}</p>${dia ? `<button class="ch" data-a="luah">Voltar para hoje</button>` : ""}`; Som.sino(Math.abs(dia), .04); } };
  const g = giro(C, { fator: .5, muda: mostra }), g2 = giro($("#reg"), { fator: 1, muda: mostra }); limpa.push(g.fim, g2.fim); luaFase.g = g; g.para(calmo ? 0 : 160, true); g.para(0); $(".fas").onclick = e => { const b = e.target.closest("button"); if (b) g.para(-(b.dataset.d - t0) / 864e5 * 14); }; C.onkeydown = e => { const d = { ArrowRight: -14, ArrowLeft: 14 }[e.key]; if (d) g.para(g.a + d); };
}
function luaRitual() {
  const h = Ceu.hoje(), f = FASES[h.i]; let n = 0; $("#lua").innerHTML = `<div class="rol"><h1 class="foil e">Ritual para ${f[1]}</h1><div class="velas e e1" id="vel">${f[3].map((_, i) => `<button class="vela" aria-label="Acender a vela ${i + 1}"><i></i></button>`).join("")}</div><div id="rT" style="min-height:190px;display:grid;gap:12px;align-content:start;justify-items:center" aria-live="polite"><p class="dica e e2">Toque na primeira vela.</p><p class="sub e e3">${f[0]}. ${f[2]}</p></div></div>`;
  $("#vel").onclick = e => { const b = e.target.closest(".vela"); if (!b || b.classList.contains("on")) return; b.classList.add("on"); Som.sino(n * 2 + 1); Fx.solta(...(r => [r.left + r.width / 2, r.top - 20])(b.getBoundingClientRect()), 22, ["#ffd9e6", "#ff5f8a", "#fff"]); const p = f[3][n++]; Nevoa.cor([["#04061c", "#2a2560", "#c06a90"], ["#0a051c", "#4a2060", "#ff7fa0"], ["#140418", "#6a1a50", "#ff9fb0"]][n - 1]);
    $("#rT").innerHTML = `<p class="dica e" style="font-size:24px">${p}</p>${n < 3 ? `<p class="sub e e2">Quando terminar, acenda a próxima.</p>` : `<form class="form e e2" id="fInt" style="width:min(86vw,440px)"><textarea id="iInt" aria-label="Sua intenção" maxlength="600" style="min-height:64px;text-align:center" placeholder="${h.f < 180 ? "Eu escolho..." : "Eu deixo ir..."}"></textarea><div class="lin"><button class="bt">Selar no Grimório</button></div></form>`}`; if (n === 3) { Nevoa.gira(innerWidth / 2, innerHeight * .4, .8); $("#fInt").onsubmit = e => { e.preventDefault(); const t = $("#iInt").value.trim(); if (!t) return $("#iInt").focus(); Grim.guarda({ tipo: "intencao", titulo: `${h.f < 180 ? "Intenção" : "Entrega"} na ${f[0].toLowerCase()}`, texto: t }, $("#iInt")); $("#rT").innerHTML = `<p class="dica e" style="font-size:24px">Está selado. A Lua cuida do resto.</p>`; }; } };
  limpa.push(() => Nevoa.cena(tela));
}
function luaCicloT(ed) {
  const c = Cofre.le("ciclo"), z = cicloHoje(c), L = $("#lua"), nota = `<p class="sub peq">Estimativa simbólica, com base em médias. Não serve para evitar ou planejar gravidez. Os dados ficam só com você.</p>`;
  if (z && ed !== true) { L.innerHTML = `<div class="rol"><div class="e">${anelSVG(z)}</div><h1 class="foil e e1">${CICLO[z.f][1]}</h1><p class="e e2"><b>${CICLO[z.f][2].charAt(0).toUpperCase() + CICLO[z.f][2].slice(1)}.</b> ${CICLO[z.f][3]}</p><p class="sub e e3">${luaCiclo(c.ini)}</p><div class="lin e e4"><button class="ch" data-a="cic">Atualizar</button><button class="ch" data-a="cicx">Apagar</button></div>${nota}</div>`; return; }
  L.innerHTML = `<div class="rol"><h1 class="foil e">Quatro luas dentro de você</h1><p class="e e1">Donzela, Mãe, Feiticeira e Anciã. Descubra quem está no comando hoje.</p><form class="form e e2" id="fCic"><label>Início da última menstruação<input type="date" id="cIni" required max="${hojeISO()}" value="${esc(c?.ini || "")}"></label><label>Duração do ciclo<select id="cDur">${Array.from({ length: 20 }, (_, i) => `<option ${i + 21 === +(c?.dur || 28) ? "selected" : ""} value="${i + 21}">${i + 21} dias</option>`).join("")}</select></label><div class="lin"><button class="bt">Ver minha fase</button></div></form>${nota}</div>`;
  $("#fCic").onsubmit = e => { e.preventDefault(); Cofre.grava("ciclo", { ini: $("#cIni").value, dur: +$("#cDur").value, ts: Date.now() }); Nevoa.gira(); luaCicloT(); };
}
const luaCiclo = i => { const f = Astronomy.MoonPhase(new Date(i + "T12:00")); return f > 315 || f < 45 ? "Na tradição, é a Lua branca: energia de nutrir." : f > 135 && f < 225 ? "Na tradição, é a Lua vermelha: energia de criar e ensinar." : "Você está entre a Lua branca e a vermelha, em transição."; };


/* ---------- Oráculo ---------- */
function cartaDoDia() { const d = Cofre.le("dia"), h = hojeISO(); if (d?.h === h && CARTAS[d.id]) return d; const n = { h, id: embaralha(Object.keys(CARTAS))[0], v: false, ts: Date.now() }; Cofre.grava("dia", n); return n; }
function pintaOraculo() {
  if (cam.oraculo === "esfera") { $("#oraculo").innerHTML = `<div class="rol"><h1 class="foil e">Sim ou não?</h1><button class="esf e e1" id="esf" aria-label="Segurar a esfera para perguntar"><svg class="pr" viewBox="0 0 100 100" fill="none"><circle id="eP" cx="50" cy="50" r="48.5" stroke="#f0cfe6" stroke-width="1.2" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/></svg><canvas></canvas><b id="eR"></b></button><div id="eT" style="min-height:110px;display:grid;gap:6px;justify-items:center;align-content:start" aria-live="polite"><p class="sub e e2">Pense na pergunta. Segure a esfera até ela responder.</p></div></div>`; return esfera(); }
  const d = cartaDoDia(), c = CARTAS[d.id]; $("#oraculo").innerHTML = `<div class="rol"><h2 class="foil e" id="oD">${d.v ? "Sua carta até a meia-noite" : "Limpe a névoa com o dedo"}</h2><div class="raspa e e1 ${d.v ? "fim" : ""}" id="rs"><img src="${img(c.id)}" alt="${d.v ? c.nome : "Carta coberta de névoa"}"><canvas width="250" height="403"></canvas></div><div id="oT" style="min-height:170px"></div></div>`; if (d.v) textoDia(c); else raspa(d, c);
}
function textoDia(c) { $("#oT").innerHTML = `<div style="display:grid;gap:8px;justify-items:center"><h2 class="foil e">${c.nome}</h2><p class="e e1">${c.luz}</p>${c.dica ? `<p class="dica e e2">${c.dica}</p>` : ""}<div class="lin e e3"><button class="bt" data-a="gdia">Guardar no Grimório</button><button class="ch" data-carta="${c.id}">Ver de perto</button></div></div>`; }
function raspa(d, c) {
  const R = $("#rs"), k = $("canvas", R), x = k.getContext("2d"), W = 250, H = 403; x.fillStyle = "#8f74cf"; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) { const a = Math.random() * W, b = Math.random() * H, r = 30 + Math.random() * 60, g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, ["#cdb5f3", "#a78ae0", "#7a5cc4"][i % 3] + "aa"); g.addColorStop(1, "#a78ae000"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  let u = null, n = 0; const cel = new Set(), fim = () => { if (R.classList.contains("fim")) return; R.classList.add("fim"); Fx.em(R, 70, undefined, 1.8); Cofre.grava("dia", { ...d, v: true, ts: Date.now() }); $("#oD").textContent = "Sua carta até a meia-noite"; Som.sino(8); Nevoa.gira(innerWidth / 2, innerHeight * .4, .6); textoDia(c); notaCarta(c.id); };
  const pt = e => { const b = R.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H]; };
  const pas = p => { x.globalCompositeOperation = "destination-out"; const a = u || p, D = Math.hypot(p[0] - a[0], p[1] - a[1]), m = Math.max(1, Math.ceil(D / 9)); for (let i = 1; i <= m; i++) { const q = [a[0] + (p[0] - a[0]) * i / m, a[1] + (p[1] - a[1]) * i / m], g = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], 34); g.addColorStop(0, "#000"); g.addColorStop(.5, "#000b"); g.addColorStop(1, "#0000"); x.fillStyle = g; x.beginPath(); x.arc(q[0], q[1], 34, 0, 7); x.fill(); for (let s = -1; s < 2; s++) for (let t = -1; t < 2; t++) cel.add(Math.floor((q[0] + s * 18) / 25) + "," + Math.floor((q[1] + t * 18) / 25)); } u = p; if (cel.size > 92) fim(); };
  R.onpointerdown = e => { try { R.setPointerCapture(e.pointerId); } catch { } u = null; pas(pt(e)); }; R.onpointermove = e => { if (u) pas(pt(e)); }; R.onpointerup = R.onpointercancel = () => u = null; R.tabIndex = 0; R.setAttribute("role", "button"); R.setAttribute("aria-label", "Limpar a névoa da carta do dia"); R.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fim(); } };
}
function esfera() {
  const E = $("#esf"), O = esferaGL($("canvas", E)); let t0 = 0, raf; const P = $("#eP"), poe = v => P.setAttribute("stroke-dasharray", `${v} 100`);
  const ini = () => { if (t0) return; t0 = performance.now(); E.classList.add("s"); O.s = 0; Som.sino(0); $("#eR").textContent = ""; $("#eT").innerHTML = ""; const l = n => { const v = Math.min(100, (n - t0) / 18); poe(v); O.e = v / 60; Nevoa.f = v / 110; if (v >= 100) return ok(); raf = requestAnimationFrame(l); }; raf = requestAnimationFrame(l); };
  const sol = () => { if (!t0) return; cancelAnimationFrame(raf); t0 = 0; O.e = 0; E.classList.remove("s"); poe(0); if (!$("#eR").textContent) $("#eT").innerHTML = "<p>Quase. Segure um pouco mais.</p>"; };
  const ok = () => { const id = embaralha(Object.keys(CARTAS))[0], c = CARTAS[id]; $("#eR").textContent = c.sim > 0 ? "Sim" : c.sim < 0 ? "Não" : "Talvez"; t0 = 0; O.s = c.sim; O.e = .35; E.classList.remove("s"); poe(0); Fx.em(E, 70, undefined, 2.2); Som.sino(c.sim > 0 ? 9 : c.sim < 0 ? 1 : 5); Nevoa.gira(innerWidth / 2, innerHeight * .4, .8); navigator.vibrate?.(30); $("#eT").innerHTML = `<p class="e">Quem responde é <button data-carta="${id}" style="font-weight:600;text-decoration:underline;min-height:32px">${c.nome}</button>. ${c.sim ? c.luz : "Ainda falta uma informação. Pergunte de outro jeito, ou espere."}</p>`; notaCarta(id); };
  E.onpointerdown = e => { try { E.setPointerCapture(e.pointerId); } catch { } ini(); }; E.onpointerup = E.onpointercancel = sol; E.oncontextmenu = e => e.preventDefault(); E.onkeydown = e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); ini(); } }; E.onkeyup = sol;
}

/* ---------- O que o Grimório oferece em cada tela ---------- */
const CTX = {
  taro: () => T.et === "jogo" && T.picks.every(p => p.a) && !T.salvo ? { txt: "Guardar a tiragem desta mesa", faz: () => T.acao("guarda") } : null,
  ceu: () => perfil().data ? { txt: "Guardar meu mapa nesta página", faz: guardaMapa } : null,
  lua: () => { const h = Ceu.hoje(); return h ? { txt: `Escrever para a ${FASES[h.i][0].toLowerCase()}`, faz: () => Grim.nova("intencao") } : null; },
  oraculo: () => { const d = Cofre.le("dia"); return d?.v && d.h === hojeISO() ? { txt: `Guardar ${CARTAS[d.id].nome}, carta de hoje`, faz: () => gDia() } : null; },
  arcanos: () => perfil().data ? { txt: "Anotar sobre meu arcano", faz: () => Grim.nova("nota", CARTAS[arcano(perfil().data).n].nome + ": ") } : null,
  lily: () => { const l = Lily.conv.filter(m => m.role === "assistant").pop(); return l ? { txt: "Guardar o que a Lily disse", faz: () => Grim.guarda({ tipo: "nota", titulo: "Palavras da Lily", texto: l.content }) } : null; }
};
function gDia() { const d = Cofre.le("dia"), c = CARTAS[d.id]; Grim.guarda({ tipo: "tiragem", titulo: "Carta do dia", cartas: [{ id: c.id, inv: false, pos: "Hoje" }], texto: c.luz }, $("#rs")); }

/* ---------- Eventos gerais ---------- */
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-ir],[data-t],[data-a],[data-l],[data-carta]"); if (!b) return; const D = b.dataset;
  if (D.ir) return vai(D.ir, false, b); if (D.t) return T.acao(D.t, b); if (D.carta) return abreFicha(D.carta, b.classList.contains("inv"), b);
  if (D.l) { const l = D.l; if (l.startsWith("ir:")) return vai(l.slice(3)); if (l === "rever") return abreFolha(`<h2>Nossa conversa</h2>${Lily.conv.map(m => `<p class="${m.role === "user" ? "sub" : ""}" style="white-space:pre-wrap">${esc(m.content.split("\nDados da carta:")[0])}</p>`).join("")}`); if (l === "naosei") return Lily.avanca(false); if (l === "apresenta") return Lily.apresenta(); if (l.startsWith("q:")) return Lily.diz(l.slice(2)); if (l === "carta") { if (Lily.ocup) return; const c = { id: embaralha(Object.keys(CARTAS))[0], inv: rnd(4) === 0 }, k = CARTAS[c.id]; document.body.classList.add("conversa"); Lily.eu("Tire uma carta para mim"); const r = `${k.nome}${c.inv ? " (invertida)" : ""}. ${c.inv ? k.sombra : k.luz}`; Lily.fala(r); Lily.mostra([c]); Lily.conv.push({ role: "user", content: "Tire uma carta para mim" }, { role: "assistant", content: r }); Lily.acoes([["O que faço com isso?", "q:O que eu faço com essa carta hoje?"], ["Outra carta", "carta"], ["Ir para a mesa", "ir:taro"]]); Lily.rola(); } return; }
  const [a, v] = D.a.split(":");
  if (a === "cam") { cam[tela] = v; Som.sopro(); Nevoa.gira(innerWidth / 2, 60, .35); return pintaTela(); } if (a === "ffoco") fechaFoco(); if (a === "ffim") { fechaFoco(); if (tela === "taro" && T.picks.length && T.picks.every(p => p.a)) T.sintese(); } if (a === "fv") mostraFoco(+v); if (a === "ffolha") fechaFolha(); if (a === "luah") luaFase.g.para(0); if (a === "editar") { edita = true; pintaTela(); } if (a === "mapa") guardaMapa();
  if (a === "aba") { aba = v; cofI = 0; pintaTela(); } if (a === "quiz") { qz = []; arcDeusa(); } if (a === "qz") { qz.push(v); Fx.em(b, 24); Som.sino(qz.length); Nevoa.gira(innerWidth / 2, innerHeight / 2, .3); if (qz.length === QUIZ.length) { const n = {}; qz.forEach(q => n[q] = (n[q] || 0) + 1); const g = Object.entries(n).sort((x, y) => y[1] - x[1])[0][0]; qz = null; Cofre.grava("perfil", { ...perfil(), deusa: g, ts: Date.now() }); arcDeusa(); Nevoa.gira(); Fx.em($(".cartao"), 90, undefined, 2.2); } else arcDeusa(); }
  if (a === "gdeusa") { const d = DEUSAS[perfil().deusa]; Grim.guarda({ tipo: "nota", titulo: `${d[0]} rege você`, texto: `${d[1]}. ${d[2]}` }, b); } if (a === "gdia") gDia(); if (a === "cic") luaCicloT(true); if (a === "cicx") { Cofre.apaga("ciclo"); pintaLua(); }
  if (a === "ncarta") { fechaFoco(); Grim.nova("nota", CARTAS[v].nome + ": "); } if (a === "pcarta") { vai("lily"); Lily.diz(`Fale mais sobre ${CARTAS[v].nome}`, `Dados da carta: ${CARTAS[v].luz} Sombra: ${CARTAS[v].sombra}`); }
  if (a === "hor") { const s = +v, h = Ceu.hoje(); abreFolha(`<h2>${SIGNOS[s].nome} hoje</h2><div class="lilyfala">${AVA}<p id="hv" style="white-space:pre-wrap">${esc(horosc[s] || "Olhando para cima...")}</p></div>`); if (horosc[s]) return; const o = $("#hv"); try { horosc[s] = await Lily.pede(`Escreva o horóscopo de hoje para ${SIGNOS[s].nome}, em até 100 palavras: amor, trabalho e energia. Céu real: Lua em ${SIGNOS[h.lua].nome} (casa ${mod(h.lua - s, 12) + 1}), Sol em ${SIGNOS[h.sol].nome} (casa ${mod(h.sol - s, 12) + 1}), Vênus em ${SIGNOS[h.venus].nome} (casa ${mod(h.venus - s, 12) + 1}), Marte em ${SIGNOS[h.marte].nome} (casa ${mod(h.marte - s, 12) + 1}), Mercúrio ${h.retro ? "retrógrado" : "direto"}.`, t => { if (t) o.textContent = t; }); } catch { o.textContent = "O céu fechou por um instante. Tente de novo daqui a pouco."; } }
});
document.addEventListener("submit", e => { if (e.target.id === "fPasso") { e.preventDefault(); Lily.avanca(true); } if (e.target.id === "fLily") { e.preventDefault(); const i = $("#iLily"), t = i.value.trim(); if (t && !Lily.ocup) { i.value = ""; Lily.diz(t); } } });
document.addEventListener("keydown", e => { if (e.key === "Escape") { fechaFoco(); fechaFolha(); } });
$("#bruxa").onclick = e => { Lily.mexe(1400); Fx.solta(e.clientX || innerWidth / 2, e.clientY || 300, 26); Som.sino(rnd(8)); };
$("#marca").onclick = () => vai("lily"); $("#som").onclick = () => Som.muda();
addEventListener("hashchange", () => { const h = location.hash.slice(1); if (TELAS.includes(h) && h !== tela) vai(h); });
addEventListener("ia", () => { if (tela === "ceu" && cam.ceu === "hoje") pintaTela(); });

// Estado preservado quando o app é atualizado com a página aberta
const campos = () => $$("input[id],textarea[id]").filter(e => e.type !== "checkbox" && e.value).map(e => [e.id, e.value]);
window.claude?.hot?.snapshot?.(() => ({ v: tela, f: campos(), t: { et: T.et === "jogo" ? "jogo" : "escolha", tir: T.tir, inv: T.inv, perg: T.perg, picks: T.et === "jogo" ? T.picks : [], v: T.v, salvo: T.salvo }, c: cam, g: { e: Grim.escreve, r: Grim.rasc, a: Grim.aberto } }));
function inicia(d) {
  Cofre.ini(); Som.ini(); Nevoa.ini(); Grim.ini(); Lily.ini(); if (d?.t) Object.assign(T, d.t); if (d?.c) Object.assign(cam, d.c); Dial.ini(); Altar.ini(); Corpo.ini(); Lily.comeca(); const h = location.hash.slice(1); vai(d?.v || (TELAS.includes(h) ? h : "lily"), true);
  d?.f?.forEach(([i, v]) => { const e = document.getElementById(i); if (e && !e.value) e.value = v; }); if (d?.g?.a) { Grim.escreve = d.g.e; Grim.rasc = d.g.r || ""; Grim.abre(); }
  let n = perfil().nome; Cofre.aviso.push(() => { const m = perfil().nome; if (m && m !== n && !Lily.passo && !Lily.conv.length) Lily.comeca(); n = m; });
}
window.claude?.hot?.ready ? claude.hot.ready(inicia) : inicia(window.claude?.hot?.data);
