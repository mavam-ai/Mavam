// Present the existing library page inside the documentation catalog.
(() => {
  if (parent === window || !new URLSearchParams(location.search).has("specimen")) return;
  document.documentElement.classList.add("catalog-specimen");
  const main = document.getElementById("main");
  const send = (type, data = {}) => parent.postMessage({ source: "mavam-specimen", type, ...data }, "*");
  const report = () => send("page", { hash: location.hash, height: Math.ceil(main.getBoundingClientRect().height) });
  new ResizeObserver(report).observe(main);
  window.addEventListener("hashchange", () => { send("variant", {hash: location.hash}); report(); });
  window.addEventListener("message", (event) => {
    const message = event.data;
    if (event.source !== parent || message?.source !== "mavam-catalog") return;
    if (message.type === "appearance") applyLibraryPalette(message.palette, message.brand);
    if (message.type === "route" && typeof message.hash === "string" && /^#[\w-]+(?:\/[^#]*)?$/.test(message.hash) && message.hash !== location.hash) {
      location.replace(message.hash);
    }
  });
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.target || !link.hash) return;
    if (!Object.hasOwn(pages, link.hash.slice(1).split("/")[0])) return;
    event.preventDefault();
    send("navigate", { hash: link.hash });
  });
  send("ready");
  report();
})();
