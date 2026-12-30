// Mesa de tarô: embaralhar com o dedo, cortar e escolher no leque
const Mesa = {
  mistura() {
    this.ord = embaralha(Object.keys(CARTAS)); this.picks = []; let en = 0;
    $("#taro").innerHTML = `<div class="tarocena"><div class="sec"><h2 id="tT">Passe o dedo pelas cartas</h2><p class="sub" id="tS">${this.perg ? "“" + esc(this.perg) + "”" : "Pense na sua pergunta enquanto elas se misturam."}</p><div class="energia"><i id="tE"></i></div></div><div class="mesa" id="mesa"></div><div class="lin" id="tB"><button class="ch" data-t="auto">Lily, embaralhe por mim</button></div></div>`;
    const M = $("#mesa"), W = M.clientWidth, H = M.clientHeight, N = 24;
    const cs = Array.from({ length: N }, () => { const el = document.createElement("div"); el.className = "m dorso"; M.append(el); return { el, x: W / 2 - 39, y: H / 2 - 63, r: Math.random() * 20 - 10, a: (Math.random() - .5) * 22, b: (Math.random() - .5) * 20, w: Math.random() * 8 - 4 }; });
    let u = null; const mexe = (x, y, dx, dy) => { const f = Math.min(1, Math.hypot(dx, dy) / 26); for (const c of cs) { const ex = c.x + 39 - x, ey = c.y + 63 - y, d = Math.hypot(ex, ey); if (d < 105) { const k = (1 - d / 105) * f; c.a += dx * .42 * k + ex / (d + 1) * 3.4 * k; c.b += dy * .42 * k + ey / (d + 1) * 3.4 * k; c.w += (ex * dy - ey * dx) * .004 * k + (Math.random() - .5) * 3 * k; } } en = Math.min(100, en + Math.hypot(dx, dy) * .042); $("#tE").style.width = en + "%"; if (en >= 100 && !this.pr) { this.pr = 1; fim(); } };
    this.pr = 0; const loop = () => { for (const c of cs) { c.x += c.a; c.y += c.b; c.r += c.w; c.a *= .9; c.b *= .9; c.w *= .9; if (c.x < -18) { c.x = -18; c.a *= -.5; } if (c.x > W - 60) { c.x = W - 60; c.a *= -.5; } if (c.y < -12) { c.y = -12; c.b *= -.5; } if (c.y > H - 112) { c.y = H - 112; c.b *= -.5; } c.el.style.transform = `translate3d(${c.x}px,${c.y}px,0) rotate(${c.r}deg)`; } if (!this.pr) this.raf = requestAnimationFrame(loop); }; loop();
    M.onpointerdown = e => { u = [e.offsetX, e.offsetY]; const b = M.getBoundingClientRect(); u = [e.clientX - b.left, e.clientY - b.top]; try { M.setPointerCapture(e.pointerId); } catch { } };
    M.onpointermove = e => { if (!u && e.pointerType !== "mouse") return; const b = M.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (u) mexe(x, y, x - u[0], y - u[1]); u = [x, y]; if (Math.random() < .09) Som.sopro(); if (Math.random() < .12) Fx.solta(e.clientX, e.clientY, 2, undefined, .5); };
    M.onpointerup = M.onpointercancel = () => u = null;
    this.auto = async () => { for (let i = 0; i < 90 && !this.pr && this.et === "mistura"; i++) { const a = i * .42, x = W / 2 + Math.cos(a) * W * .3, y = H / 2 + Math.sin(a * 1.4) * H * .3; mexe(x, y, -Math.sin(a) * 46, Math.cos(a * 1.4) * 46); if (calmo) en = 100; await new Promise(r => setTimeout(r, 45)); } };
    const fim = () => {
      cancelAnimationFrame(this.raf); this.ord = embaralha(this.ord); $("#tT").textContent = "Agora corte"; $("#tS").textContent = "Três montes. Um deles chama você."; $("#tB").innerHTML = ""; $(".energia").style.visibility = "hidden"; M.onpointermove = M.onpointerdown = null; M.classList.add("junta");
      const e = Math.min(116, W / 3.3); cs.forEach((c, i) => { const g = i % 3, k = Math.floor(i / 3); c.el.style.transform = `translate3d(${W / 2 - 39 + (g - 1) * e - k * .8}px,${H / 2 - 80 - k * 1.8}px,0) rotate(${(g - 1) * 4}deg)`; });
      setTimeout(() => { if (this.et !== "mistura") return; ["Passado", "Presente", "Futuro"].forEach((n, g) => { const b = document.createElement("button"); b.className = "monte"; b.style.cssText = `left:${W / 2 - 48 + (g - 1) * e}px;top:${H / 2 - 90}px;bottom:auto;height:190px;padding-top:150px`; b.textContent = ["Primeiro", "Do meio", "Último"][g]; b.onclick = async () => { M.style.pointerEvents = "none"; const n = 26 * g + rnd(26); this.ord = [...this.ord.slice(n), ...this.ord.slice(0, n)]; Fx.em(b, 34); Som.sino(4); cs.forEach((c, i) => c.el.style.transform = `translate3d(${W / 2 - 39 - (i % 3 === g ? 0 : 1)}px,${H / 2 - 80 - i * .6}px,0)`); await espera(760); this.passa("leque"); }; M.append(b); }); }, calmo ? 0 : 720);
    };
  },
  leque() {
    const n = this.cfg.pos.length;
    $("#taro").innerHTML = `<div class="tarocena"><div class="sec"><h2 id="lT"></h2><p class="sub">Arraste o leque para os lados. Toque na carta que puxar você.</p></div><div class="leque" id="lq"></div><div class="vagas" id="vg"></div></div>`;
    const L = $("#lq"), passo = 2.7; let g = 0, alvo = 0, d = null, v = 0, mov = 0;
    L.innerHTML = this.ord.map((_, i) => `<button data-i="${i}" aria-label="Carta ${i + 1} do leque"><span class="dorso"></span></button>`).join(""); const bs = $$("button", L);
    const poe = () => bs.forEach((b, i) => { const a = (i - 38.5) * passo + g; b.style.transform = `rotate(${a}deg)`; b.style.visibility = Math.abs(a) > 34 && !b.matches(":focus") ? "hidden" : ""; });
    const lim = x => Math.max(-104, Math.min(104, x)); g = calmo ? 0 : 95; poe();
    const anda = () => { if (d == null) { if (Math.abs(v) > .02) { alvo = lim(alvo + v); v *= .93; } g += (alvo - g) * .14; } else g = alvo; poe(); if (this.et === "leque") this.raf = requestAnimationFrame(anda); }; anda();
    const st = () => { const k = this.picks.length; $("#lT").textContent = k < n ? `${this.cfg.pos[k][0]}: escolha ${n - k > 1 ? "uma carta" : "a última carta"}` : "Está escolhido"; $("#vg").innerHTML = this.cfg.pos.map((_, i) => `<i class="${i < k ? "dorso" : ""}"></i>`).join(""); }; st();
    L.onpointerdown = e => { d = e.clientX; mov = 0; v = 0; }; const mv = e => { if (d == null) return; const x = e.clientX - d; d = e.clientX; mov += Math.abs(x); v = x * .09; alvo = lim(alvo + v); }; const up = () => d = null;
    L.onpointermove = mv; L.onpointerup = L.onpointerleave = L.onpointercancel = up; L.addEventListener("wheel", e => { alvo = lim(alvo - (e.deltaX || e.deltaY) * .05); if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault(); }, { passive: false });
    L.addEventListener("focusin", e => { const i = +e.target.dataset.i; if (e.target.matches(":focus-visible")) alvo = lim(-(i - 38.5) * passo); });
    L.onclick = async e => {
      const b = e.target.closest("button"); if (!b || mov > 9 || this.picks.length >= n || b.disabled) return; const i = +b.dataset.i, k = this.picks.length; b.disabled = true;
      this.picks.push({ id: this.ord[i], inv: this.inv && rnd(3) === 0, pos: this.cfg.pos[k][0], a: false });
      const a = b.firstElementChild.getBoundingClientRect(), z = $("#vg").children[k].getBoundingClientRect(), f = document.createElement("div"); f.className = "voa dorso"; f.style.cssText = `left:${a.left + a.width / 2 - 52}px;top:${a.top}px;width:104px;height:168px`; document.body.append(f); b.style.opacity = 0; b.style.pointerEvents = "none"; Fx.em(b, 14); Som.sino(k);
      const an = f.animate([{ transform: "none" }, { transform: "translateY(-36px) scale(1.12)", offset: .3 }, { transform: `translate(${z.left - a.left - a.width / 2 + 52 - 34}px,${z.top - a.top - 55}px) scale(.345)` }], { duration: calmo ? 1 : 620, easing: "cubic-bezier(.4,0,.3,1)" });
      an.onfinish = async () => { f.remove(); if (this.et !== "leque") return; st(); if (this.picks.length === n && k === n - 1) { await espera(550); this.passa("jogo"); } };
    };
  },
};
