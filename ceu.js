// Cálculos do céu (zodíaco tropical, casas por signo inteiro)
const Ceu = {
  // hora local -> UTC, respeitando horário de verão histórico do lugar
  utc(data, hora, fuso) {
    const [a, m, d] = data.split("-").map(Number), [h, n] = hora.split(":").map(Number), alvo = Date.UTC(a, m - 1, d, h, n);
    const f = new Intl.DateTimeFormat("en-US", { timeZone: fuso, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
    const dif = t => { const p = Object.fromEntries(f.formatToParts(new Date(t)).map(q => [q.type, +q.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - t; };
    let t = alvo - dif(alvo); t = alvo - dif(t); return new Date(t);
  },
  lon(corpo, dt) {
    const A = Astronomy;
    if (corpo === "Sun") return A.SunPosition(dt).elon; if (corpo === "Moon") return A.EclipticGeoMoon(dt).lon;
    return A.Ecliptic(A.GeoVector(corpo, dt, true)).elon;
  },
  asc(dt, lat, lon) {
    const r = Math.PI / 180, R = (Astronomy.SiderealTime(dt) * 15 + lon) * r, T = (dt.getTime() / 864e5 - 10957.5) / 36525, e = (23.4393 - .013 * T) * r;
    return mod(Math.atan2(Math.cos(R), -(Math.sin(R) * Math.cos(e) + Math.tan(lat * r) * Math.sin(e))) / r, 360);
  },
  signo: g => Math.floor(mod(g, 360) / 30),
  mapa(p) {
    if (!p.data || !window.Astronomy) return null;
    const temHora = !!(p.hora && p.cidade), dt = this.utc(p.data, p.hora || "12:00", p.cidade?.fuso || "America/Sao_Paulo");
    const pl = PLANETAS.map(([k, n, t]) => { const g = this.lon(k, dt); return { k, n, t, g, s: this.signo(g), gr: Math.floor(g % 30) }; });
    const m = { pl, sol: pl[0].s, lua: pl[1].s };
    if (temHora) { m.asc = this.asc(dt, p.cidade.lat, p.cidade.lon); m.ascS = this.signo(m.asc); }
    if (!p.hora) { const a = this.signo(this.lon("Moon", this.utc(p.data, "00:00", p.cidade?.fuso || "America/Sao_Paulo"))), b = this.signo(this.lon("Moon", this.utc(p.data, "23:59", p.cidade?.fuso || "America/Sao_Paulo"))); if (a !== b) m.luaDuv = [a, b]; }
    return m;
  },
  hoje(dt = new Date()) {
    if (!window.Astronomy) return null;
    const f = Astronomy.MoonPhase(dt), merc = mod(this.lon("Mercury", new Date(+dt + 432e5)) - this.lon("Mercury", new Date(+dt - 432e5)) + 180, 360) - 180;
    return { f, i: mod(Math.floor((f + 22.5) / 45), 8), luz: Math.round((1 - Math.cos(f * Math.PI / 180)) * 50), lua: this.signo(this.lon("Moon", dt)), sol: this.signo(this.lon("Sun", dt)), venus: this.signo(this.lon("Venus", dt)), marte: this.signo(this.lon("Mars", dt)), retro: merc < 0 };
  },
  fases() { const d = new Date(); return [[0, "Nova"], [90, "Crescente"], [180, "Cheia"], [270, "Minguante"]].map(([g, n]) => ({ g, n, d: Astronomy.SearchMoonPhase(g, d, 35).date })).sort((a, b) => a.d - b.d); }
};
const glifo = i => String.fromCodePoint(0x2648 + i) + "\uFE0E";
// Lua desenhada na fase f (0 a 360). Hemisfério sul: crescente ilumina à esquerda
const luaSVG = (f, tam = 100) => {
  const r = 46, k = Math.cos(f * Math.PI / 180), cresc = f < 180, rx = Math.abs(k) * r, v = cresc ? 0 : 1;
  const d = `M50 4A46 46 0 0 ${v} 50 96A${rx} 46 0 0 ${(k > 0) === cresc ? 1 : 0} 50 4Z`;
  const id = "l" + Math.round(f) + "_" + tam;
  return `<svg viewBox="0 0 100 100" width="${tam}" role="img" aria-label="Lua ${esc(FASES[mod(Math.floor((f + 22.5) / 45), 8)][0])}"><circle cx="50" cy="50" r="47" fill="#2a2f6e"/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><circle cx="50" cy="50" r="46" fill="#f3e8ff"/><g fill="#d6c1f0"><circle cx="34" cy="32" r="9"/><circle cx="62" cy="26" r="5"/><circle cx="28" cy="58" r="6"/><circle cx="60" cy="62" r="12"/><circle cx="44" cy="80" r="5"/><circle cx="78" cy="46" r="6"/></g></g></svg>`;
};
// Roda do mapa: gira inteira; os rótulos (.fx) giram ao contrário para ficar de pé
const rodaSVG = (m, it) => {
  const pt = (g, r) => { const a = (180 - g) * Math.PI / 180; return [200 + r * Math.cos(a), 200 + r * Math.sin(a)].map(v => +v.toFixed(1)); }, cor = { fogo: "#a3173c", terra: "#5a2f9a", ar: "#3f66c8", água: "#24399c" }, ab = { Sun: "Sol", Moon: "Lua", Mercury: "Mer", Venus: "Vên", Mars: "Mar", Jupiter: "Júp", Saturn: "Sat", Uranus: "Ura", Neptune: "Net", Pluto: "Plu", Asc: "Asc" };
  let s = `<circle cx="200" cy="200" r="197" stroke="#f0cfe6" fill="none"/><circle cx="200" cy="200" r="190" stroke="#f0cfe6" stroke-width="7" stroke-dasharray=".7 2.616" fill="none" opacity=".6"/>`;
  SIGNOS.forEach((g, i) => { const a = i * 30, p = [pt(a, 184), pt(a + 30, 184), pt(a + 30, 148), pt(a, 148)], t = pt(a + 15, 166); s += `<path d="M${p[0]}A184 184 0 0 0 ${p[1]}L${p[2]}A148 148 0 0 1 ${p[3]}Z" fill="${cor[g.el]}" fill-opacity=".82" stroke="#f0cfe6" stroke-width=".7"/><text class="fx" x="${t[0]}" y="${t[1]}" font-size="23" fill="#fff" text-anchor="middle" dominant-baseline="central">${glifo(i)}</text>`; });
  s += `<circle cx="200" cy="200" r="148" fill="#060a30" fill-opacity=".55"/>`;
  for (let i = 0; i < m.pl.length; i++) for (let j = i + 1; j < m.pl.length; j++) { const d = Math.abs(mod(m.pl[i].g - m.pl[j].g + 180, 360) - 180), k = [[120, "#8fb0ff"], [90, "#ff6b8c"], [180, "#ff6b8c"], [60, "#c9adff"]].find(x => Math.abs(d - x[0]) < 5); if (k) s += `<path d="M${pt(m.pl[i].g, 92)}L${pt(m.pl[j].g, 92)}" stroke="${k[1]}" stroke-width="1" opacity=".75" pathLength="1" stroke-dasharray="1"><animate attributeName="stroke-dashoffset" from="1" to="0" dur="1.6s"/></path>`; }
  s += `<circle cx="200" cy="200" r="92" fill="none" stroke="#f0cfe6" stroke-width=".6" opacity=".6"/>`; const us = [];
  [...it.map((q, i) => ({ ...q, i }))].sort((a, b) => a.g - b.g).forEach(p => { let r = 129; while (r > 66 && us.some(u => Math.hypot(u[0] - pt(p.g, r)[0], u[1] - pt(p.g, r)[1]) < 28)) r -= 4; const c = pt(p.g, r), o = pt(p.g, 148), l = /Sun|Moon|Asc/.test(p.k); us.push(c); s += `<circle cx="${o[0]}" cy="${o[1]}" r="2.6" fill="#fff"/><g class="fx pn" data-pl="${p.i}" style="cursor:pointer"><circle cx="${c[0]}" cy="${c[1]}" r="13.5" fill="${l ? "#f9f0ff" : "#2c38a8"}" stroke="#f0cfe6" stroke-width=".8"/><text x="${c[0]}" y="${c[1]}" font-size="11" font-weight="600" fill="${l ? "#141a58" : "#fff"}" text-anchor="middle" dominant-baseline="central">${ab[p.k]}</text></g>`; });
  return `<svg viewBox="0 0 400 400" aria-hidden="true" font-family="Figtree,sans-serif"><g class="gg">${s}</g></svg>`;
};
// Arcano pessoal: soma dia + mês + ano e reduz os algarismos até 22 (22 é O Louco)
const arcano = (data, ano) => { const [a, m, d] = data.split("-").map(Number), y = ano || a, tot = d + m + y, passos = [`${d} + ${m} + ${y} = ${tot}`]; let n = tot; while (n > 22) { const c = String(n).split(""), q = c.reduce((s, v) => s + +v, 0); passos.push(`${c.join(" + ")} = ${q}`); n = q; } if (n === 22) { passos.push("22 é O Louco, número 0"); n = 0; } return { n, passos }; };
