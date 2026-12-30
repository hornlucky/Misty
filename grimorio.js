// Grimório: livro de canto que acompanha todas as telas
const TIPOS = { tiragem: "Tiragem", sonho: "Sonho", intencao: "Intenção", nota: "Nota" };
const Grim = {
  aberto: false, filtro: "tudo", i: 0, escreve: null, rasc: "", tam: 0, ctx: null, novos: 0,
  itens(f = this.filtro) { return Object.entries(Cofre.dados).filter(([k, v]) => k.startsWith("e_") && (f === "tudo" || v.tipo === f || (f === "nota" && v.tipo === "nota"))).map(([k, v]) => ({ k, ...v })).sort((a, b) => b.ts - a.ts); },
  vezes(id) { return this.itens("tudo").flatMap(e => (e.cartas || []).filter(c => c.id === id).map(() => e.ts)); },
  guarda(e, de) {
    const k = "e_" + Date.now().toString(36) + rnd(1e6).toString(36), h = Ceu.hoje();
    Cofre.grava(k, { texto: "", ...e, lua: h ? h.f : null }); if (!this.aberto) this.novos++;
    if (de && !this.aberto) this.voa(de); else this.recebe();
    if (this.aberto) { this.filtro = "tudo"; this.escreve = null; this.i = 1; this.pinta(); this.lacra(); }
    return k;
  },
  voa(el) {
    const a = el.getBoundingClientRect(), b = $("#lv").getBoundingClientRect(), v = document.createElement("div"); v.className = "voa dorso"; v.style.cssText = `left:${a.left + a.width / 2 - 30}px;top:${Math.min(a.top, innerHeight - 100)}px;width:60px;height:97px`;
    document.body.append(v); const dx = b.left - parseFloat(v.style.left), dy = b.top - parseFloat(v.style.top);
    const fim = () => { v.remove(); this.recebe(); };
    if (calmo) return fim();
    v.animate([{ transform: "none" }, { transform: `translate(${dx * .35}px,${dy * .35 - 130}px) rotate(200deg) scale(1.15)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.3)`, opacity: .6 }], { duration: 850, easing: "cubic-bezier(.4,0,.5,1)" }).onfinish = fim;
  },
  recebe() { const l = $("#lv"); l.classList.remove("recebe"); void l.offsetWidth; l.classList.add("recebe"); if (!this.aberto) Fx.em(l, 24); Som.sino(6); this.conta(); },
  conta() { const e = $("#lvN"); e.hidden = !this.novos; e.textContent = this.novos; },
  lacra() { const s = document.createElement("div"); s.className = "lacre"; s.innerHTML = `<svg viewBox="0 0 80 80"><path fill="#d4274d" d="M40 3c9 0 11 6 19 8s12 7 13 15 6 11 4 19-8 10-11 17-11 8-18 11-13 0-20-2-13-7-16-14-8-12-6-20 6-10 9-17S31 3 40 3Z"/><circle cx="40" cy="40" r="22" fill="#a3143a"/><path fill="#ff8a9b" d="M43 25a16 16 0 1 0 13 23A13 13 0 1 1 43 25Z"/></svg>`; $("#pg").append(s); setTimeout(() => { if (this.aberto) Fx.em(s, 16, ["#d4274d", "#ff8a9b"]); }, 400); setTimeout(() => s.remove(), 1500); },
  sussurra(t, ms = 5200) { const s = $("#sus"); if (this.aberto) return; s.textContent = t; s.classList.add("on"); clearTimeout(this._s); this._s = setTimeout(() => s.classList.remove("on"), ms); },
  abre(i) {
    if (i != null) this.i = i; this.aberto = true; Som.sopro(); setTimeout(() => Som.sino(2), 350); this.novos = 0; this.conta(); $("#sus").classList.remove("on");
    const l = $("#livro"); this.pinta(); l.inert = false; l.classList.remove("fecha"); $("#lv").classList.add("aberto"); requestAnimationFrame(() => l.classList.add("on"));
    if (!calmo) [500, 800, 1100].forEach((t, n) => setTimeout(() => { if (!this.aberto) return; const r = l.getBoundingClientRect(); Fx.solta(r.left + r.width * (.25 + n * .25), r.top + r.height * .45, 22, undefined, 1.3); }, t));
    setTimeout(() => $("#lvX").focus({ preventScroll: true }), 500);
  },
  fecha() { this.aberto = false; const l = $("#livro"); l.inert = true; l.classList.remove("on"); l.classList.add("fecha"); setTimeout(() => { if (!this.aberto) { l.classList.remove("fecha"); $("#lv").classList.remove("aberto"); } }, calmo ? 0 : 880); },
  mini(cs, cel) { return `<div class="minis${cel ? " cel" : ""}">${cs.map(c => `<button data-carta="${esc(c.id)}" class="${c.inv ? "inv" : ""}" aria-label="${esc(CARTAS[c.id]?.nome)}"><img src="${img(esc(c.id))}" alt="">${esc(c.pos || "")}</button>`).join("")}</div>`; },
  indice() {
    const t = this.itens("tudo"), n = {}; t.forEach(e => e.cartas?.forEach(c => n[c.id] = (n[c.id] || 0) + 1)); const top = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
    return `<h3>${perfil().nome ? "Grimório de " + esc(perfil().nome) : "Seu Grimório"}</h3>
${t.length ? `<p class="sub">${t.length} ${t.length > 1 ? "registros" : "registro"}. Vire as páginas com o dedo.</p>` : `<p>Página em branco. Tudo o que você guardar no app vem parar aqui, e só você lê.</p>`}
<div class="lin"><button class="bt" data-g="nova:sonho">Sonho</button><button class="bt v" data-g="nova:intencao">Intenção</button><button class="bt v" data-g="nova:nota">Nota</button></div>
${top && top[1] > 1 ? `<div class="lin" style="flex-wrap:nowrap"><div style="flex:none">${this.mini([{ id: top[0] }], 1)}</div><p><b>${CARTAS[top[0]].nome}</b> procura você: já saiu ${top[1]} vezes.</p></div>` : ""}
${t.length ? `<div class="lista">${t.slice(0, 12).map((e, i) => `<button data-g="ir:${i + 1}"><span>${esc(e.titulo)}</span><span class="sub peq">${dataBR(e.ts)}</span></button>`).join("")}</div>` : ""}
${t.length > 2 && Lily.ia ? `<button class="bt v" data-g="padrao">Lily, o que se repete aqui?</button><p class="txt" id="gPad"></p>` : ""}`;
  },
  pagina(e) {
    return `<div class="lin" style="justify-content:space-between;flex-wrap:nowrap"><span class="sub peq">${TIPOS[e.tipo] || "Nota"}, ${dataBR(e.ts)}</span>${e.lua != null ? `<span title="Lua do dia">${luaSVG(+e.lua || 0, 26)}</span>` : ""}</div><h3>${esc(e.titulo)}</h3>
${e.cartas ? this.mini(e.cartas) : ""}${e.texto && e.texto !== e.titulo ? `<p class="txt">${esc(e.texto)}</p>` : ""}
${e.obs ? `<p class="txt"><b>Sua anotação</b>\n${esc(e.obs)}</p>` : ""}
<div class="lin"><button class="bt v" data-g="obs:${e.k}">${e.obs ? "Editar anotação" : "Anotar"}</button>${e.tipo === "intencao" ? `<button class="bt v" data-g="real:${e.k}">${e.real ? "Realizada ✓" : "Realizou-se?"}</button>` : ""}<button class="bt v" data-g="del:${e.k}">${this.del === e.k ? "Apagar mesmo?" : "Apagar"}</button></div>`;
  },
  editor() {
    const t = this.escreve, obs = t.startsWith("obs:"), T = { sonho: ["O sonho", "Conte antes que ele fuja..."], intencao: ["A intenção", "Escreva no presente, como se já fosse seu."], nota: ["Uma nota", "O que você quer lembrar?"] }[t] || ["Sua anotação", "O que essa página diz hoje?"];
    return `<h3>${T[0]}</h3><textarea id="gTxt" style="flex:1" aria-label="${T[0]}" placeholder="${T[1]}" maxlength="4000">${esc(this.rasc)}</textarea><div class="lin"><button class="bt" data-g="sela">${obs ? "Guardar" : "Selar"}</button><button class="bt v" data-g="volta">Cancelar</button></div>`;
  },
  html() {
    const its = this.itens(), tot = its.length + 1; this.i = Math.max(0, Math.min(this.i, tot - 1)); const c = this.escreve ? null : this.ctx?.();
    return `<div class="pgc">${this.escreve ? this.editor() : this.i ? this.pagina(its[this.i - 1]) : this.filtro === "tudo" ? this.indice() : `<h3>${{ tiragem: "Tiragens", sonho: "Sonhos", intencao: "Intenções", nota: "Notas" }[this.filtro]}</h3>${its.length ? `<div class="lista">${its.map((e, i) => `<button data-g="ir:${i + 1}"><span>${esc(e.titulo)}</span><span class="sub peq">${dataBR(e.ts)}</span></button>`).join("")}</div>` : `<p>Nada aqui ainda.</p>`}${this.filtro !== "tiragem" ? `<div class="lin"><button class="bt" data-g="nova:${this.filtro}">Escrever</button></div>` : `<div class="lin"><button class="bt" data-ir="taro">Tirar cartas</button></div>`}`}</div>
${c ? `<button class="ctx" data-g="ctx">${esc(c.txt)}</button>` : ""}
<div class="pe"><button data-g="ant" aria-label="Página anterior" ${this.i && !this.escreve ? "" : "disabled"}>‹</button><button data-g="tam" style="font-size:14px;padding:0 10px">${["Encolher", "Página inteira", "Tamanho normal"][this.tam]}</button><button data-g="prox" aria-label="Próxima página" ${this.i < tot - 1 && !this.escreve ? "" : "disabled"}>›</button></div>`;
  },
  pinta() {
    $("#pg").innerHTML = this.html();
    $("#fitas").innerHTML = [["tudo", "Tudo"], ["tiragem", "Tarô"], ["sonho", "Sonho"], ["intencao", "Intenção"]].map(([k, n]) => `<button data-g="f:${k}" aria-pressed="${this.filtro === k}">${n}</button>`).join("");
  },
  vira(d, muda) {
    Som.sopro();
    const p = $("#pg"); if (calmo) { muda(); return this.pinta(); }
    $$(".vira").forEach(v => v.remove());
    const f = document.createElement("div"); f.className = "vira"; const clone = h => { f.innerHTML = `<div class="pg">${h}</div><i></i>`; };
    const k = [{ transform: "rotateY(0)" }, { transform: "rotateY(-178deg)" }], o = { duration: 620, easing: "cubic-bezier(.45,.05,.35,1)" };
    if (d > 0) { clone(p.innerHTML); muda(); this.pinta(); p.after(f); f.animate(k, o).onfinish = () => f.remove(); }
    else { const s = p.innerHTML; muda(); clone(this.html()); p.after(f); f.animate([...k].reverse(), o).onfinish = () => { this.pinta(); f.remove(); }; if (!s) this.pinta(); }
    f.inert = true; f.querySelectorAll("[id]").forEach(e => e.removeAttribute("id"));
  },
  nova(t, txt = "") { this.escreve = t; this.rasc = txt; if (this.aberto) this.vira(1, () => { }); else this.abre(); setTimeout(() => $("#gTxt")?.focus(), 800); },
  async acao(a, el) {
    const j = a.indexOf(":"), v = j < 0 ? "" : a.slice(j + 1), c = j < 0 ? a : a.slice(0, j);
    if (c !== "del") this.del = null;
    if (c === "f") return this.vira(1, () => { this.filtro = v; this.i = 0; this.escreve = null; });
    if (c === "ir") return this.vira(1, () => this.i = +v);
    if (c === "prox") return this.vira(1, () => this.i++); if (c === "ant") return this.vira(-1, () => this.i--);
    if (c === "nova") return this.nova(v);
    if (c === "volta") return this.vira(-1, () => { this.escreve = null; this.rasc = ""; });
    if (c === "tam") { this.tam = (this.tam + 1) % 3; $("#livro").classList.toggle("meia", this.tam === 1); $("#livro").classList.toggle("cheia", this.tam === 2); return this.pinta(); }
    if (c === "ctx") return this.ctx?.()?.faz();
    if (c === "obs") return this.nova(a, Cofre.le(v)?.obs || "");
    if (c === "real") { const e = Cofre.le(v); Cofre.grava(v, { ...e, real: !e.real }); if (!e.real) Fx.em($("#pg"), 50); return this.pinta(); }
    if (c === "del") { if (this.del !== v) { this.del = v; return this.pinta(); } this.del = null; Cofre.apaga(v); return this.pinta(); }
    if (c === "sela") {
      const t = $("#gTxt").value.trim(); if (!t) return $("#gTxt").focus(); const q = this.escreve; this.escreve = null; this.rasc = "";
      if (q.startsWith("obs:")) { const k = q.slice(4); if (Cofre.le(k)) Cofre.grava(k, { ...Cofre.le(k), obs: t }); this.pinta(); return this.lacra(); }
      const l = t.split("\n")[0]; return void this.guarda({ tipo: q, titulo: l.length > 46 ? l.slice(0, 44) + "…" : l, texto: t });
    }
    if (c === "padrao") { el.disabled = true; const o = $("#gPad"); o.textContent = "Deixe-me folhear..."; try { await Lily.pede("Leia estes registros do Grimório e diga, em até 90 palavras, que padrão se repete e uma pergunta para a pessoa refletir:\n" + this.resumo(), t => o.textContent = t); } catch { o.textContent = "A página se fechou para mim. Tente daqui a pouco."; } el.disabled = false; }
  },
  resumo() { return this.itens("tudo").slice(0, 15).map(e => `${dataBR(e.ts)} | ${TIPOS[e.tipo]} | ${e.titulo} | ${(e.cartas || []).map(c => CARTAS[c.id]?.nome + (c.inv ? " invertida" : "")).join(", ")} | ${(e.texto || "").slice(0, 240)} ${e.obs || ""}`).join("\n"); },
  ini() {
    const lv = $("#lv"); let s = null, lado = (() => { try { return localStorage.getItem("misty-lado"); } catch { } })();
    const poe = e => { ["#lv", "#livro", "#sus"].forEach(q => $(q).classList.toggle("esq", e)); document.body.classList.toggle("gesq", e); try { localStorage.setItem("misty-lado", e ? "esq" : ""); } catch { } }; if (lado) poe(true);
    lv.onpointerdown = e => { s = { x: e.clientX, y: e.clientY, m: 0 }; lv.setPointerCapture(e.pointerId); };
    lv.onpointermove = e => { if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; s.m = Math.max(s.m, Math.hypot(dx, dy)); if (s.m > 9) lv.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 20}deg)`; };
    lv.onpointerup = e => { const a = s?.m > 9; s = null; lv.style.transform = ""; if (a) { this._arr = 1; setTimeout(() => this._arr = 0, 60); poe(e.clientX < innerWidth / 2); } }; lv.onpointercancel = () => { s = null; lv.style.transform = ""; };
    lv.onclick = () => { if (!this._arr) this.abre(); }; $("#sus").onclick = () => this.abre(); $("#lvX").onclick = () => { this.fecha(); setTimeout(() => $("#lv").focus({ preventScroll: true }), 900); };
    const L = $("#livro"); let g = null;
    L.addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (b) this.acao(b.dataset.g, b); });
    L.addEventListener("input", e => { if (e.target.id === "gTxt") this.rasc = e.target.value; });
    L.addEventListener("pointerdown", e => g = [e.clientX, e.clientY]);
    L.addEventListener("touchend", e => { if (!g || this.escreve) return; const t = e.changedTouches[0], dx = t.clientX - g[0], dy = t.clientY - g[1]; g = null; if (Math.abs(dx) < 55 || Math.abs(dy) > 45) return; const n = this.itens().length; if (dx < 0 && this.i < n) this.acao("prox"); if (dx > 0 && this.i) this.acao("ant"); }, { passive: true });
    L.addEventListener("keydown", e => { if (e.key === "Escape") return $("#lvX").click(); if (/TEXTAREA|INPUT/.test(e.target.tagName)) return; if (e.key === "ArrowRight" && this.i < this.itens().length) this.acao("prox"); if (e.key === "ArrowLeft" && this.i) this.acao("ant"); });
    Cofre.aviso.push(() => { if (this.aberto && !this.escreve && !$(".vira")) { const y = $(".pgc")?.scrollTop; this.pinta(); $(".pgc").scrollTop = y; } });
  }
};
