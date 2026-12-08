// Acciones por delegación de eventos.
// El HTML que genera la app no lleva manejadores en línea (onclick="…"): una CSP sin
// 'unsafe-inline' los bloquearía. Cada elemento declara `data-action="nombre"` y, si
// hace falta, `data-arg="valor"`; este módulo los ejecuta desde un único listener.
// `data-key="enter"` o `data-key="enter-space"` hace que el elemento (un role="button"
// o role="link" que no es <button>) también responda al teclado cuando tiene el foco.
// Con elementos anidados gana el más interno, como antes con stopPropagation().

const ACTIONS = {
  reload: () => window.location.reload(),
  randomTerm: (App) => {
    const terms = App.data.terms;
    if (terms && terms.length) App.viewTerm(terms[Math.floor(Math.random() * terms.length)].term_id);
  },
  switchTab: (App, arg) => App.switchTab(arg),
  viewTerm: (App, arg) => App.viewTerm(arg),
  shareTerm: (App, arg) => App.shareTerm(arg),
  speakTerm: (App, arg) => App.speakTerm(arg),
  closeTerm: (App) => App.closeTerm(),
  viewDomainDetails: (App, arg) => App.viewDomainDetails(arg),
  closeDomainDetails: (App) => App.closeDomainDetails(),
  renderCase: (App, arg) => App.renderCase(arg),
  renderCases: (App) => App.renderCases(),
  revealAnalysis: (App, arg, el) => {
    const content = document.getElementById("analysis-content");
    if (content) content.classList.remove("hidden");
    el.classList.add("hidden");
  },
  gameRestart: (App) => App.game.restart(),
  goToStep: (App, arg) => App.integrator.goToStep(Number(arg)),
  toggleTerm: (App, arg) => App.integrator.toggleTerm(arg),
  pwaInstall: (App) => App.pwa.install(),
};

export function bindActions(App) {
  const run = (el, event) => {
    const fn = ACTIONS[el.dataset.action];
    if (fn) fn(App, el.dataset.arg, el, event);
  };

  document.addEventListener("click", (event) => {
    const el = event.target instanceof Element ? event.target.closest("[data-action]") : null;
    if (el) run(el, event);
  });

  document.addEventListener("keydown", (event) => {
    const el = event.target instanceof Element ? event.target.closest("[data-key]") : null;
    if (!el || event.target !== el) return;
    const withSpace = el.dataset.key === "enter-space";
    if (event.key === "Enter" || (withSpace && event.key === " ")) {
      if (withSpace) event.preventDefault();
      run(el, event);
    }
  });
}
