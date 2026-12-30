// Só na versão instalada: botão voltar do Android e uso sem internet
window.__volta = () => {
  if (Grim.aberto) { $("#lvX").click(); return true; }
  if ($("#foco").classList.contains("on")) { fechaFoco(); return true; }
  if ($("#folha").classList.contains("on")) { fechaFolha(); return true; }
  if (tela !== "lily") { vai("lily"); return true; }
  if (document.body.classList.contains("conversa") && !Lily.passo) { vai("lily"); return true; }
  return false;
};
if ("serviceWorker" in navigator && !/MistyApp/.test(navigator.userAgent)) navigator.serviceWorker.register("sw.js").catch(() => { });
