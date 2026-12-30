// Cenário vivo: névoa em WebGL, lua, esfera, som, mostrador e a Lily animada
const RUIDO = `precision highp float;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return v;}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
`;
function telaGL(c, frag, nomes) {
  const g = c.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true }); if (!g) return null;
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); return x; };
  const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}")); g.attachShader(p, sh(g.FRAGMENT_SHADER, RUIDO + frag)); g.linkProgram(p); g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, "a"); g.vertexAttribPointer(g.getAttribLocation(p, "a"), 2, g.FLOAT, false, 0, 0);
  const u = Object.fromEntries(nomes.map(k => [k, g.getUniformLocation(p, k)]));
  return { g, u, pinta(v) { g.viewport(0, 0, c.width, c.height); for (const k in v) { const x = v[k]; Array.isArray(x) ? g["uniform" + x.length + "f"](u[k], ...x) : g.uniform1f(u[k], x); } g.drawArrays(g.TRIANGLES, 0, 3); } };
}
const rgb = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
const CORES = { lily: ["#10072a", "#43209a", "#a13aa0"], taro: ["#190519", "#7a1240", "#4a22a0"], ceu: ["#060a30", "#2a45c0", "#7a3ac0"], arcanos: ["#130733", "#5426b8", "#b03a7a"], lua: ["#04061c", "#1c2c80", "#7a86e0"], oraculo: ["#1a041c", "#861540", "#6a2fc0"] };
const Nevoa = {
  ini() {
    const c = $("#nevoa"); let G; try {
      G = telaGL(c, `uniform vec2 r,o,q;uniform float t,f,k;uniform vec3 a,b,c;
void main(){vec2 s=(gl_FragCoord.xy-.5*r)/r.y,p=s;vec2 d=s-o;p=o+rt(f*2.2*exp(-dot(d,d)*22.))*d;vec2 e=p-q;p=q+rt(k*3.6*exp(-dot(e,e)*3.))*e*(1.-k*.45);
p*=1.9;vec2 w=vec2(fb(p+vec2(t*.05,-t*.03)),fb(p+vec2(5.2-t*.04,1.3)));vec2 z=vec2(fb(p+2.4*w+vec2(1.7,9.2)+t*.045),fb(p+2.4*w+vec2(8.3,2.8)-t*.03));float m=fb(p+2.8*z);
vec3 x=mix(a,b,smoothstep(.22,.82,m));x=mix(x,c,smoothstep(.45,.95,z.x)*.5);x+=c*pow(max(w.y*z.y,0.),2.)*.9;x+=(b+c)*f*.28*exp(-dot(d,d)*16.);x+=c*k*.55*exp(-dot(e,e)*5.);
vec2 g=gl_FragCoord.xy/3.5;vec2 id=floor(g);float st=h(id);if(st>.9945){float tw=.5+.5*sin(t*(1.+st*40.-39.)+st*900.);vec2 l=fract(g)-.5;x+=vec3(.95,.85,1.)*tw*smoothstep(.42,0.,length(l))*(1.-smoothstep(.4,.75,m));}
x*=1.-.55*dot(s,s);gl_FragColor=vec4(x,1.);}`, ["r", "o", "q", "t", "f", "k", "a", "b", "c"]);
    } catch (e) { console.warn(e); } if (!G) return;
    const cor = CORES.lily.map(rgb); this.alvo = cor.map(x => [...x]); let o = [0, 0], al = [0, 0], fo = 0; this.f = 0; this.k = 0; this.q = [0, 0]; const med = () => { const e = .5; c.width = innerWidth * e; c.height = innerHeight * e; }; med(); addEventListener("resize", med);
    addEventListener("pointermove", e => { const x = (e.clientX - innerWidth / 2) / innerHeight, y = -(e.clientY - innerHeight / 2) / innerHeight; this.f = Math.min(1, this.f + Math.hypot(x - al[0], y - al[1]) * 3); al = [x, y]; }, { passive: true }); addEventListener("pointerdown", e => { al = [(e.clientX - innerWidth / 2) / innerHeight, -(e.clientY - innerHeight / 2) / innerHeight]; if (this.f < .1) o = [...al]; this.f = Math.min(1, this.f + .5); }, { passive: true });
    let u = 0; const l = now => { if (!document.hidden && now - u > 30) { u = now; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) cor[i][j] += (this.alvo[i][j] - cor[i][j]) * .05; o[0] += (al[0] - o[0]) * .14; o[1] += (al[1] - o[1]) * .14; fo += (this.f - fo) * .12; this.f *= .965; this.k *= .955; G.pinta({ r: [c.width, c.height], o, q: this.q, t: now / 1000 % 4000, f: fo, k: this.k, a: cor[0], b: cor[1], c: cor[2] }); } if (!calmo) requestAnimationFrame(l); }; requestAnimationFrame(l);
  },
  cor(c) { if (this.alvo) this.alvo = c.map(rgb); }, cena(v) { this.cor(CORES[v]); },
  gira(x = innerWidth / 2, y = innerHeight / 2, k = 1) { this.q = [(x - innerWidth / 2) / innerHeight, -(y - innerHeight / 2) / innerHeight]; this.k = k; }
};
// Som sintetizado, desligado por padrão
const Som = {
  on: false, c: null,
  ini() { try { this.on = localStorage.getItem("misty-som") === "1"; } catch { } this.bt(); },
  bt() { const b = $("#som"); b.setAttribute("aria-pressed", this.on); b.setAttribute("aria-label", this.on ? "Desligar som" : "Ligar som"); },
  muda() { this.on = !this.on; try { localStorage.setItem("misty-som", this.on ? "1" : ""); } catch { } this.bt(); if (this.on) { this.pad(); this.sino(3); setTimeout(() => this.sino(5), 160); } else if (this.p) { this.p.gain.linearRampToValueAtTime(0, this.c.currentTime + .6); this.p = null; } },
  ctx() { if (!this.c) this.c = new (window.AudioContext || webkitAudioContext)(); if (this.c.state === "suspended") this.c.resume(); return this.c; },
  pad() { if (this.p) return; const c = this.ctx(), g = this.p = c.createGain(), f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 420; g.gain.value = 0; g.gain.linearRampToValueAtTime(.05, c.currentTime + 4);[110, 164.8, 220.6, 277.2].forEach((h, i) => { const o = c.createOscillator(), l = c.createOscillator(), a = c.createGain(); o.type = "triangle"; o.frequency.value = h; l.frequency.value = .05 + i * .03; a.gain.value = 1.6; l.connect(a).connect(o.frequency); o.connect(f); o.start(); l.start(); }); f.connect(g).connect(c.destination); },
  sino(n = 0, v = .1) { if (!this.on) return; if (!this.p) this.pad(); const c = this.ctx(), t = c.currentTime, b = 440 * 2 ** ([0, 3, 5, 7, 10, 12, 15, 17, 19, 22][mod(n, 10)] / 12);[[1, 1], [2.01, .4], [3.02, .16]].forEach(([k, a]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = b * k; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + 1.9 / k); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 2); }); },
  sopro() { if (!this.on) return; const c = this.ctx(), n = c.sampleRate * .22, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = "bandpass"; f.frequency.value = 1500; g.gain.value = .11; s.connect(f).connect(g).connect(c.destination); s.start(); }
};
// Lua com relevo, iluminada pixel a pixel
const LuaV = {
  tex: null, N: 260,
  prep() {
    if (this.tex) return; const N = this.N, T = new Float32Array(N * N * 4); let s = 11; const R = () => (s = s * 16807 % 2147483647) / 2147483647, G = Array.from({ length: 4096 }, R);
    const no = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, f = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b), q = (i, j) => G[((i & 63) + (j & 63) * 64)]; return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - g) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * g; }, fb = (x, y) => no(x, y) * .5 + no(x * 2.1, y * 2.1) * .27 + no(x * 4.3, y * 4.3) * .15 + no(x * 9, y * 9) * .08;
    const cr = Array.from({ length: 70 }, () => { const a = R() * 6.283, d = Math.sqrt(R()) * .95; return [Math.cos(a) * d, Math.sin(a) * d, .015 + R() ** 3 * .13]; }), H = new Float32Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = (x + .5) / N * 2 - 1, v = (y + .5) / N * 2 - 1; let h = fb(u * 5 + 20, v * 5 + 20) * .5; for (const c of cr) { const d = Math.hypot(u - c[0], v - c[1]) / c[2]; if (d < 1.35) h += (d < 1 ? (d * d - 1) * .55 + .12 : .12 * (1 - (d - 1) / .35)) * Math.min(1, c[2] * 11); } H[y * N + x] = h; }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = (x + .5) / N * 2 - 1, v = (y + .5) / N * 2 - 1, r = u * u + v * v, i = (y * N + x) * 4; if (r > 1) { T[i + 3] = -1; continue; } const hx = H[y * N + Math.min(N - 1, x + 1)] - H[y * N + Math.max(0, x - 1)], hy = H[Math.min(N - 1, y + 1) * N + x] - H[Math.max(0, y - 1) * N + x]; T[i] = u - hx * 2.4; T[i + 1] = v - hy * 2.4; T[i + 2] = Math.sqrt(1 - r); const m = fb(u * 1.7 + 7, v * 1.7 + 3); T[i + 3] = .62 + .38 * Math.min(1, Math.max(0, (m - .38) * 5)) + H[y * N + x] * .12; }
    this.tex = T;
  },
  pinta(c, f) {
    this.prep(); const N = this.N, T = this.tex; if (c.width !== N) c.width = c.height = N; const x = c.getContext("2d"), I = x.createImageData(N, N), D = I.data, a = f * Math.PI / 180, lx = -Math.sin(a), lz = -Math.cos(a);
    for (let i = 0; i < T.length; i += 4) { const al = T[i + 3]; if (al < 0) continue; const z = T[i + 2]; let l = T[i] * lx + z * lz; l = l > 0 ? Math.pow(l, .62) : 0; const q = l * al, e = .05 + .05 * (1 - z); D[i] = 255 * Math.min(1, q * 1.03 + e * .8); D[i + 1] = 255 * Math.min(1, q * .95 + e * .75); D[i + 2] = 255 * Math.min(1, q * 1.06 + e * 1.9); D[i + 3] = 255 * Math.min(1, z * 9); }
    x.putImageData(I, 0, 0);
  }
};
// Esfera de cristal
function esferaGL(c) {
  c.width = c.height = 420; let G; try { G = telaGL(c, `uniform vec2 r;uniform float t,e,s;void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y*2.34;float d=dot(p,p);if(d>1.){float g=exp(-(sqrt(d)-1.)*15.)*(.25+e*.6)*smoothstep(1.16,1.04,sqrt(d));gl_FragColor=vec4(vec3(.85,.45,.9)*g,g);return;}
float z=sqrt(1.-d);vec2 q=p/(1.+z*.75)*1.7;q=rt(t*.12+e*3.*(1.-d))*q;vec2 w=vec2(fb(q*2.+t*.16),fb(q*2.-t*.13+4.));float m=fb(q*2.+w*2.6+t*(.1+e*.5));vec3 a=vec3(.09,.03,.22),b=vec3(.36,.18,.85),k=s>.5?vec3(.35,.55,1.):s<-.5?vec3(1.,.2,.38):vec3(.95,.5,.95);
vec3 x=mix(a,b,smoothstep(.25,.75,m));x=mix(x,k,smoothstep(.45,.85,w.x+e*.25)*(.35+e*.6));x+=k*e*.5*exp(-d*3.);x*=.45+.75*z;x+=pow(1.-z,2.6)*vec3(.75,.55,1.);vec2 l=p-vec2(-.42,.5);x+=exp(-dot(l*vec2(1.,1.5),l*vec2(1.,1.5))*26.)*.9;l=p-vec2(.45,-.55);x+=exp(-dot(l,l)*18.)*vec3(.35,.3,.7);gl_FragColor=vec4(x,1.);}`, ["r", "t", "e", "s"]); } catch (e) { console.warn(e); } if (!G) { c.style.background = "radial-gradient(circle at 34% 28%,#fff 0 3%,#b9a2ea 9%,#5a34b4 38%,#1b0c3b 78%)"; c.style.borderRadius = "50%"; return { e: 0, s: 0 }; }
  const o = { e: 0, s: 0 }; let e = 0, s = 0, u = 0; const l = n => { if (!c.isConnected) { G.g.getExtension("WEBGL_lose_context")?.loseContext(); return; } if (n - u > 25 && !document.hidden) { u = n; e += (o.e - e) * .06; s += (o.s - s) * .08; G.pinta({ r: [420, 420], t: n / 1000 % 4000, e, s }); } requestAnimationFrame(l); }; requestAnimationFrame(l); return o;
}
// Anel arrastável com inércia: usado no mostrador, no altar e na roda do mapa
function giro(el, { passo, pega, muda, solta, eixo = "x", fator = .3 }) {
  let a = 0, alvo = 0, v = 0, d = null, mov = 0, raf = 0;
  const l = () => { if (d == null) { if (Math.abs(v) > .15) { alvo += v; v *= .92; } else { v = 0; const q = passo ? Math.round(alvo / passo) * passo : alvo; if (alvo !== q) { alvo = q; } } a += (alvo - a) * .13; } else a = alvo; muda(a); if (d != null || Math.abs(alvo - a) > .02 || Math.abs(v) > .15) raf = requestAnimationFrame(l); else { a = alvo; muda(a); raf = 0; solta?.(a); } };
  const vai = () => { if (!raf) raf = requestAnimationFrame(l); };
  const ang = e => { const b = el.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 57.2958; };
  el.addEventListener("pointerdown", e => { d = eixo === "x" ? e.clientX : ang(e); mov = 0; v = 0; o.mov = 0; pega?.(); });
  const mv = e => { if (d == null) return; const n = eixo === "x" ? e.clientX : ang(e); let x = n - d; if (eixo !== "x") x = mod(x + 180, 360) - 180; d = n; mov += Math.abs(x); o.mov = mov; v = x * fator; alvo += v; vai(); }, up = () => { if (d == null) return; d = null; vai(); };
  addEventListener("pointermove", mv, { passive: true }); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  const o = { mov: 0, get a() { return alvo; }, para(x, ja) { alvo = x; v = 0; if (ja || calmo) { a = x; muda(a); solta?.(a); } else vai(); }, fim() { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); cancelAnimationFrame(raf); } }; return o;
}
// Lily: cabeça, olhos e cabelo acompanham o toque
const Corpo = {
  ini() {
    const B = $("#bruxa"), cab = $(".cabeca", B), ir = $(".iris", B), pal = $(".palpebra", B); let x = 0, y = 0, ax = 0, ay = 0, ult = 0, prox = 2600, pi = 0;
    const m = e => { const b = B.getBoundingClientRect(); ax = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / (innerWidth * .5))); ay = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height * .48) / (innerHeight * .5))); ult = performance.now(); };
    addEventListener("pointermove", m, { passive: true }); addEventListener("pointerdown", m, { passive: true });
    const l = n => { if (tela === "lily" && !document.hidden) { if (n - ult > 3500) { ax = Math.sin(n / 2900) * .45; ay = Math.sin(n / 3700) * .25; } x += (ax - x) * .055; y += (ay - y) * .055; const r = Math.sin(n / 1900); cab.style.transform = `translate(${x * 1.5}%,${y * .7 + r * .12}%) rotate(${x * 1.7}deg)`; $(".tras", B).style.transform = `translateX(${-x * .8}%) skewX(${Math.sin(n / 2600) * .7}deg)`; $(".frente", B).style.transform = `skewX(${Math.sin(n / 2300 + 1) * .8}deg)`; $(".corpo", B).style.transform = `scaleY(${1 + r * .0035})`; ir.style.transform = `translate(${x * .85}%,${y * .3}%)`; if (n > prox) { pi = n; prox = n + 2600 + Math.random() * 4200; } pal.style.opacity = n - pi < 130 ? 1 : 0; } if (!calmo) requestAnimationFrame(l); }; pal.style.opacity = 0; requestAnimationFrame(l);
  },
  pisca() { const p = $(".palpebra"); p.style.opacity = 1; }
};
