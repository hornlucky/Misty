// Utilidades, efeitos de tela e armazenamento
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches;
const espera = ms => new Promise(r => setTimeout(r, calmo ? Math.min(ms, 30) : ms));
const mod = (a, n) => ((a % n) + n) % n;
const rnd = n => { const u = new Uint32Array(1), lim = 4294967296 - 4294967296 % n; do crypto.getRandomValues(u); while (u[0] >= lim); return u[0] % n; };
const embaralha = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const img = id => `cartas/${id}.webp`;
const hojeISO = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dataBR = ts => new Date(ts).toLocaleDateString("pt-BR", { day: "numeric", month: "long" });

// Guarda no aparelho; quando há conta, sincroniza no espaço privado da pessoa
const Cofre = {
  dados: {}, col: null, aviso: [],
  ini() { try { this.dados = JSON.parse(localStorage.getItem("misty") || "{}"); } catch { } this.liga(); },
  salvaLocal() { try { localStorage.setItem("misty", JSON.stringify(this.dados)); } catch { } },
  async liga() {
    try {
      if (!window.claude?.use) return;
      const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
      const id = db && user && await user.id(); if (!id) return;
      const col = db.collection("data/users/" + id); let primeira = true;
      col.onSnapshot(s => {
        if (s.metadata?.fromCache) return;
        const novo = {}; s.docs.forEach(d => novo[d.id] = d.data());
        for (const k in this.dados) if (this.dados[k].novo && (!novo[k] || (novo[k].ts || 0) < (this.dados[k].ts || 0))) novo[k] = this.dados[k];
        this.dados = novo; this.salvaLocal(); this.col = col;
        if (primeira) { primeira = false; for (const k in novo) if (novo[k].novo) this.envia(k); }
        this.aviso.forEach(f => f());
      }, () => { });
    } catch { }
  },
  async envia(k) {
    if (!this.col || !this.dados[k]) return; const { novo, ...v } = this.dados[k];
    try { await this.col.doc(k).set(v); if (this.dados[k]?.ts === v.ts) { delete this.dados[k].novo; this.salvaLocal(); } } catch { }
  },
  le(k) { return this.dados[k]; },
  grava(k, v) { this.dados[k] = { ...v, ts: v.ts || Date.now(), novo: true }; this.salvaLocal(); this.envia(k); this.aviso.forEach(f => f()); },
  apaga(k) { delete this.dados[k]; this.salvaLocal(); this.col?.doc(k).delete().catch(() => { }); this.aviso.forEach(f => f()); }
};
const perfil = () => Cofre.le("perfil") || {};

// Faíscas
const Fx = {
  c: $("#fx"), p: [], on: false,
  solta(x, y, n = 26, cores = ["#f7eeff", "#d9b8f5", "#ff5470"], f = 1) {
    if (calmo) return; const c = this.c; if (c.width !== innerWidth || c.height !== innerHeight) { c.width = innerWidth; c.height = innerHeight; }
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (1 + Math.random() * 4) * f; this.p.push({ x, y, a: Math.cos(a) * v, b: Math.sin(a) * v - 1, l: 1, d: .012 + Math.random() * .02, s: 1 + Math.random() * 2.6, c: cores[i % cores.length] }); }
    if (!this.on) { this.on = true; requestAnimationFrame(() => this.passo()); }
  },
  em(el, n, cores, f) { const r = el.getBoundingClientRect(); this.solta(r.left + r.width / 2, r.top + r.height / 2, n, cores, f); },
  passo() {
    const x = this.c.getContext("2d"); x.clearRect(0, 0, this.c.width, this.c.height); this.p = this.p.filter(p => (p.l -= p.d) > 0);
    for (const p of this.p) { p.x += p.a; p.y += p.b; p.a *= .97; p.b = p.b * .97 + .03; const s = p.s * (.4 + p.l) * 1.7; x.globalAlpha = Math.min(1, p.l * 1.6); x.fillStyle = p.c; x.beginPath(); x.moveTo(p.x, p.y - s * 2); x.quadraticCurveTo(p.x, p.y, p.x + s * 2, p.y); x.quadraticCurveTo(p.x, p.y, p.x, p.y + s * 2); x.quadraticCurveTo(p.x, p.y, p.x - s * 2, p.y); x.quadraticCurveTo(p.x, p.y, p.x, p.y - s * 2); x.fill(); }
    if (this.p.length) requestAnimationFrame(() => this.passo()); else this.on = false;
  }
};
