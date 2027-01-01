// Huset på forsiden: trykk på en del for å se hva vi gjør med den.
const huset = document.querySelector(".huset");
if (huset) {
  const knapper = [...huset.querySelectorAll("button")];
  const deler = [...huset.querySelectorAll(".del")];
  const svar = [...document.querySelectorAll("[data-svar]")];
  let valgt = null;

  const velg = (del) => {
    valgt = valgt === del ? null : del; // Trykk igjen for å gå tilbake
    huset.classList.toggle("valgt", valgt !== null);
    deler.forEach((d) => d.classList.toggle("pa", d.dataset.del === valgt));
    knapper.forEach((k) => k.setAttribute("aria-pressed", k.dataset.del === valgt));
    svar.forEach((s) => (s.hidden = s.dataset.svar !== (valgt ?? "start")));
  };
  [...knapper, ...deler].forEach((el) => el.addEventListener("click", () => velg(el.dataset.del)));
}

// Gata: pilene blar ett bygg om gangen.
for (const gata of document.querySelectorAll(".gata")) {
  const gate = gata.querySelector(".gate");
  const piler = [...gata.querySelectorAll("[data-bla]")];
  const oppdater = () => {
    const slutt = gate.scrollWidth - gate.clientWidth;
    piler.forEach((p) => (p.disabled = p.dataset.bla < 0 ? gate.scrollLeft < 4 : gate.scrollLeft > slutt - 4));
  };
  piler.forEach((p) => p.addEventListener("click", () => {
    const rolig = matchMedia("(prefers-reduced-motion: reduce)").matches;
    gate.scrollBy({ left: p.dataset.bla * Math.min(520, gate.clientWidth * 0.8), behavior: rolig ? "auto" : "smooth" });
  }));
  gate.addEventListener("scroll", oppdater, { passive: true });
  addEventListener("resize", oppdater);
  oppdater();
}

// Kledningen: ta av ett bord, eller alle.
for (const del of document.querySelectorAll(".kledning")) {
  const bord = [...del.querySelectorAll(".bord")];
  const riv = del.querySelector("[data-riv]");
  const start = bord.map((b) => b.classList.contains("av"));
  const oppdater = () => {
    const synlige = bord.filter((b) => b.offsetParent && !b.classList.contains("av"));
    riv.textContent = synlige.length ? "Riv resten" : "Sett bordene på igjen";
    return synlige;
  };
  bord.forEach((b) => b.addEventListener("click", () => { b.classList.add("av"); oppdater(); }));
  riv.addEventListener("click", () => {
    const synlige = oppdater();
    if (synlige.length) synlige.forEach((b, i) => { b.style.transitionDelay = `${i * 55}ms`; b.classList.add("av"); });
    else bord.forEach((b, i) => { b.style.transitionDelay = ""; b.classList.toggle("av", start[i]); });
    oppdater();
  });
}

// Skjemaet er en demo: det sender og lagrer ingenting.
const skjema = document.querySelector("form");
const takk = document.querySelector(".takk");
skjema?.addEventListener("submit", (e) => {
  e.preventDefault();
  skjema.hidden = true;
  takk.hidden = false;
  takk.focus();
});
takk?.querySelector("button").addEventListener("click", () => {
  takk.hidden = true;
  skjema.hidden = false;
});
