import Fuse from "fuse.js";
import { getIcon, DOMAIN_ICONS } from "./icons.js";
import { createSearch } from "./search.mjs";

export const dictionary = {
  init: async function () {
    this.cacheDOM();
    this.registerSW();
    this._showSkeletonTerms();
    this.bindEvents();
    this.theme.init();
    // Antes de cargar datos: beforeinstallprompt puede dispararse en cualquier momento
    // y el diálogo de instalación debe poder abrirse y cerrarse desde el primer clic.
    this.pwa.init();
    await this.loadData();
    this.setupSearch();
    this.loadRecentSearches();
    this.renderAllTerms();
    this.renderTermOfTheDay();
    this.donation.init();
    this.handleInitialHash();
    this.checkOnboarding();
    this._setupScrollCompact();
  },
  _showSkeletonTerms: function () {
    if (!this.nodes.allTermsList) return;
    const skeletons = Array.from({
      length: 8
    }, () => `
            <div class="skeleton-card">
                <div class="skeleton-block skeleton-title"></div>
                <div class="skeleton-block skeleton-text"></div>
                <div class="skeleton-block skeleton-text-sm"></div>
            </div>`).join("");
    this.nodes.allTermsList.innerHTML = skeletons;
  },
  _setupScrollCompact: function () {
    const header = document.querySelector(".app-header");
    const main = document.querySelector("main");
    if (!header || !main) return;
    let lastY = 0;
    main.addEventListener("scroll", () => {
      const y = main.scrollTop;
      // Compactar el encabezado cambia la altura de <main> y, al fondo de la vista, el
      // navegador reajusta scrollTop: sin esta zona muerta el encabezado alternaba
      // compacto/normal en cada cuadro (parpadeo y botones imposibles de pulsar).
      const nearBottom = y + main.clientHeight >= main.scrollHeight - 48;
      if (y < 20) {
        header.classList.remove("compact");
      } else if (nearBottom || Math.abs(y - lastY) < 4) {
        return;
      } else if (y > 60 && y > lastY) {
        header.classList.add("compact");
      } else if (y < lastY) {
        header.classList.remove("compact");
      }
      lastY = y;
    }, {
      passive: true
    });
  },
  checkOnboarding: function () {
    try {
      if (!localStorage.getItem("mse_onboarded_v2.2")) {
        setTimeout(() => {
          App.toast.show("Consejo: cada ficha tiene un botón Compartir que genera una tarjeta clínica.", "info", 5000);
          try {
            localStorage.setItem("mse_onboarded_v2.2", "true");
          } catch(e) { console.warn(e); }
        }, 1800);
      }
    } catch(e) { console.warn(e); }
  },
  speakTerm: function (termId) {
    const term = this.data.terms.find(t => t.term_id === termId);
    if (!term) return;
    const text = `${term.canonical_name}. ${term.definition_clinical?.core || ""}`;
    this.utils.speakTerm(text);
    this.utils.haptic();
  },
  handleInitialHash: function () {
    const hash = window.location.hash;
    if (!hash) return;
    if (hash.startsWith("#term/")) {
      const termId = hash.replace("#term/", "");
      this.viewTerm(termId);
    } else if (hash.startsWith("#domain/")) {
      const domainId = hash.replace("#domain/", "");
      this.renderView("domain");
      this.renderDomains();
      this.viewDomainDetails(domainId);
    } else if (hash === "#buscar") {
      const st = history.state;
      if (st && st.view === "search" && st.q) this.handlePopState(st);
      else this.switchTab("nav-dictionary");
    } else if (hash === "#about") {
      this.viewAbout();
    } else if (hash.length > 1) {
      const tabId = `nav-${hash.substring(1)}`;
      this.switchTab(tabId);
    }
  },
  registerSW: function () {
    if (!(("serviceWorker" in navigator))) return;
    const hadController = !!navigator.serviceWorker.controller;
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing || !hadController) return;
      refreshing = true;
      window.location.reload();
    });
    const promote = worker => {
      if (!worker) return;
      worker.addEventListener("statechange", () => {
        if (worker.state === "installed" && navigator.serviceWorker.controller) {
          worker.postMessage({
            type: "SKIP_WAITING"
          });
        }
      });
    };
    navigator.serviceWorker.register("sw.js").then(reg => {
      const checkForUpdate = () => reg.update().catch(() => {});
      checkForUpdate();
      setInterval(checkForUpdate, 1000 * 60 * 60);
      window.addEventListener("focus", checkForUpdate);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") checkForUpdate();
      });
      if (reg.waiting && navigator.serviceWorker.controller) {
        reg.waiting.postMessage({
          type: "SKIP_WAITING"
        });
      }
      reg.addEventListener("updatefound", () => promote(reg.installing));
    }).catch(err => console.error("Service Worker registration failed:", err));
  },
  cacheDOM: function () {
    this.nodes = {
      search: document.getElementById("global-search"),
      content: document.getElementById("app-content"),
      dictionaryView: document.getElementById("dictionary-view"),
      resultsView: document.getElementById("results-view"),
      termView: document.getElementById("term-view"),
      domainView: document.getElementById("domain-view"),
      casesView: document.getElementById("cases-view"),
      integratorView: document.getElementById("integrator-view"),
      aboutView: document.getElementById("about-view"),
      allTermsList: document.getElementById("all-terms-list"),
      recentSearchesBar: document.getElementById("recent-searches"),
      recentList: document.getElementById("recent-list"),
      navButtons: document.querySelectorAll(".bottom-nav button"),
      aboutBtn: document.getElementById("about-btn"),
      themeToggle: document.getElementById("theme-toggle"),
      gameView: document.getElementById("game-view"),
      clearSearchBtn: document.getElementById("clear-search"),
      termOfTheDay: document.getElementById("term-of-the-day")
    };
  },
  bindEvents: function () {
    this.nodes.search.addEventListener("input", e => {
      clearTimeout(this.data.searchDebounceTimer);
      this.data.searchDebounceTimer = setTimeout(() => {
        this.handleSearch(e.target.value);
      }, 180);
    });
    this.nodes.navButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const tabId = btn.id;
        this.switchTab(tabId);
        history.pushState({
          view: tabId
        }, "", `#${tabId.replace("nav-", "")}`);
      });
    });
    this.nodes.aboutBtn.addEventListener("click", () => {
      this.viewAbout();
      history.pushState({
        view: "about"
      }, "", "#about");
    });
    this.nodes.themeToggle.addEventListener("click", () => this.theme.toggle());
    if (this.nodes.clearSearchBtn) {
      this.nodes.clearSearchBtn.addEventListener("click", () => {
        this.nodes.search.value = "";
        this.nodes.clearSearchBtn.classList.add("hidden");
        this.handleSearch("");
        this.nodes.search.focus();
      });
    }
    window.addEventListener("popstate", e => this.handlePopState(e.state));
    document.addEventListener("keydown", e => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        this.nodes.search.focus();
        this.nodes.search.select();
      }
    });
  },
  handlePopState: function (state) {
    if (!state) {
      this.switchTab("nav-dictionary");
      return;
    }
    if (state.view === "search" && state.q) {
      this._setActiveNav("nav-dictionary");
      this.nodes.search.value = state.q;
      this.handleSearch(state.q);
    } else if (state.view === "term" && state.termId) {
      this.viewTerm(state.termId, true);
    } else if (state.view === "domain" && state.domainId) {
      if (!document.getElementById("domain-detail-container")) {
        this.renderView("domain");
        this.renderDomains();
      }
      this.viewDomainDetails(state.domainId, true);
    } else if (state.view.startsWith("nav-")) {
      this.switchTab(state.view);
    } else if (state.view === "about") {
      this.viewAbout();
    } else {
      this.switchTab("nav-dictionary");
    }
  },
  loadData: async function () {
    try {
      const lexiconPromise = fetch("lexicon/lexicon_bundle.json").then(r => r.json());
      const domainIds = Array.from({
        length: 15
      }, (_, i) => `DOM-${(i + 1).toString().padStart(2, "0")}`);
      const domainPromises = domainIds.map(async id => {
        const slug = this.getDomainSlug(id);
        try {
          const response = await fetch(`domains/${id}_${slug}.json`);
          if (!response.ok) throw new Error(`Domain ${id} not found`);
          return await response.json();
        } catch {
          return {
            domain_id: id,
            domain_name: id.replace("-", " "),
            subcomponents: []
          };
        }
      });
      const caseFiles = ["OSCE_001–003.json", "OSCE_004–OSCE_009.json", "OSCE_010–OSCE_015.json", "OSCE_016–025.json", "OSCE_026–035.json"];
      const casePromises = caseFiles.map(file => fetch(file).then(r => r.json()).catch(() => []));
      const [lexiconData, domainsData, casesDataArrays] = await Promise.all([lexiconPromise, Promise.all(domainPromises), Promise.all(casePromises)]);
      this.data.terms = lexiconData.terms || [];
      this.data.domains = domainsData;
      this.data.cases = (casesDataArrays || []).flat();
      this.data.terms.sort((a, b) => (a.canonical_name || "").localeCompare(b.canonical_name || ""));
    } catch (error) {
      console.error("Critical error loading clinical data:", error);
      this.data.terms = this.data.terms || [];
      this.data.domains = this.data.domains || [];
      this.data.cases = this.data.cases || [];
      if (this.nodes.allTermsList) {
        this.nodes.allTermsList.innerHTML = `
                    <div class="card empty-state">
                        <div class="empty-state__icon">${getIcon("alert")}</div>
                        <h3>Sin conexión</h3>
                        <p>No se pudo cargar el diccionario. Verifica tu conexión e intenta de nuevo.</p>
                        <button class="btn secondary" onclick="window.location.reload()">${getIcon("refresh")} Reintentar</button>
                    </div>`;
      }
    }
  },
  getDomainSlug: function (id) {
    const slugs = {
      "DOM-01": "conciencia_orientacion",
      "DOM-02": "apariencia_general",
      "DOM-03": "actitud_interaccion",
      "DOM-04": "psicomotricidad_conacion",
      "DOM-05": "habla_lenguaje",
      "DOM-06": "pensamiento_curso_forma",
      "DOM-07": "pensamiento_contenido",
      "DOM-08": "sensopercepcion",
      "DOM-09": "estado_afectivo_animo_afecto",
      "DOM-10": "funciones_cognitivas",
      "DOM-11": "juicio_insight",
      "DOM-12": "riesgo",
      "DOM-13": "integracion_sindromatica",
      "DOM-14": "docencia",
      "DOM-15": "fenomenologia_historica"
    };
    return slugs[id] || "";
  },
  getDomainIcon: function (id) {
    return getIcon(DOMAIN_ICONS[id] || "compass");
  },
  // Paleta categórica de 6 tonos (EM5): DOM-01 → cat-1 … DOM-07 → cat-1.
  getDomainCat: function (id) {
    const n = parseInt(String(id).replace(/\D/g, ""), 10) || 1;
    return `cat-${((n - 1) % 6) + 1}`;
  },
  setupSearch: function () {
    // Fuse va empaquetado con la app: la búsqueda tolerante funciona sin conexión
    // y aunque la red bloquee CDNs. Lógica y criterios en src/search.mjs.
    this.data.search = createSearch(this.data.terms, Fuse);
  },
  handleSearch: function (query) {
    const cleanQuery = query.trim();
    if (this.nodes.clearSearchBtn) {
      this.nodes.clearSearchBtn.classList.toggle("hidden", cleanQuery.length === 0);
    }
    const st = history.state;
    if (cleanQuery.length < 2) {
      // Al vaciar la búsqueda, la entrada del historial deja de ser una búsqueda.
      if (st && st.view === "search") history.replaceState({ view: "nav-dictionary" }, "", "#dictionary");
      this._setActiveNav("nav-dictionary");
      this.renderAllTerms();
      this.renderView("dictionary");
      return;
    }
    // La consulta vive en el historial: al volver desde una ficha se recuperan los resultados.
    // La búsqueda pertenece al diccionario: la barra inferior lo refleja aunque se busque desde otra pestaña.
    this._setActiveNav("nav-dictionary");
    const searchState = { view: "search", q: cleanQuery };
    if (st && st.view === "search") history.replaceState(searchState, "", "#buscar");
    else history.pushState(searchState, "", "#buscar");
    const results = this.data.search ? this.data.search(cleanQuery).map(item => ({ item })) : [];
    this.renderResults(results);
  },

  renderAllTerms: function () {
    if (!this.nodes.allTermsList || !this.data.terms) return;
    this.nodes.allTermsList.textContent = "";
    const validTerms = this.data.terms.filter(t => t && t.canonical_name);
    validTerms.sort((a, b) => (a.canonical_name || "").localeCompare(b.canonical_name || "")).forEach(term => {
      const card = this.renderTermCard(term);
      this.nodes.allTermsList.appendChild(card);
    });
  },
  _formatDate: function (iso) {
    const d = new Date(`${iso}T12:00:00`);
    return Number.isNaN(d.getTime()) ? String(iso || "") : d.toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" });
  },
  _snippet: function (text, max) {
    const t = String(text || "").trim();
    if (t.length <= max) return t;
    const cut = t.slice(0, max);
    return `${cut.slice(0, cut.lastIndexOf(" ") > 40 ? cut.lastIndexOf(" ") : max).replace(/[,;:.]$/, "")}…`;
  },
  renderTermCard: function (term) {
    const div = document.createElement("button");
    div.type = "button";
    div.className = "term-card-simple";
    div.onclick = () => this.viewTerm(term.term_id);
    div.innerHTML = `
            <span class="term-name">${this.utils.sanitizeHTML(term.canonical_name)}</span>
            <span class="term-snippet">${this.utils.sanitizeHTML(this._snippet(term.definition_clinical?.core, 70))}</span>
        `;
    return div;
  },
  renderResults: function (results) {
    if (results.length === 0) {
      const pearls = ["¿Sabías que la 'Saliencia aberrante' es el mecanismo neurocognitivo central detrás de la formación de delirios?", "La fenomenología (EASE) sugiere que los trastornos de la ipseidad suelen preceder a los síntomas psicóticos positivos.", "En el examen mental, las 'acoasmas' se refieren a alucinaciones auditivas elementales como chasquidos o zumbidos.", "El concepto de 'Insight' en psiquiatría es multidimensional e incluye la conciencia de enfermedad y la adherencia al tratamiento.", "La 'prosopagnosia' es la incapacidad de reconocer rostros conocidos, a menudo por lesiones en el área fusiforme."];
      const randomPearl = pearls[Math.floor(Math.random() * pearls.length)];
      this.nodes.resultsView.innerHTML = `
                <div class="card empty-state">
                    <div class="empty-state__icon">${getIcon("compass")}</div>
                    <h2>Sin coincidencias exactas</h2>
                    <p>No encontramos ese término. Mientras tanto, una perla clínica:</p>
                    <div class="empty-state__pearl">
                        <strong>${getIcon("bulb")} Sabías que…</strong>
                        <p>${randomPearl}</p>
                    </div>
                    <button class="btn primary btn-block" onclick="App.viewTerm(App.data.terms[Math.floor(Math.random()*App.data.terms.length)].term_id)">
                        ${getIcon("shuffle")} Explorar un término al azar
                    </button>
                    <p class="muted-note">O vuelve al <button class="link-btn" onclick="App.switchTab('nav-dictionary')">índice general</button></p>
                </div>
            `;
      this.renderView("results");
      return;
    } else {
      this.nodes.resultsView.innerHTML = `
                <div class="results-head">
                    <span class="section-label">Resultados (${results.length})</span>
                </div>
                ${results.map(r => `
                    <div class="card card--interactive result-card" role="button" tabindex="0" onclick="App.viewTerm('${r.item.term_id}')" onkeydown="if((event.key==='Enter' || event.key===' ') && event.target === this){event.preventDefault();App.viewTerm('${r.item.term_id}')}">
                        <div class="result-card__head">
                            <span class="result-card__title">${this.utils.sanitizeHTML(r.item.canonical_name)}</span>
                            <span class="badge ${this.utils.riskMeta(r.item.risk_weight).badgeClass}">${this.utils.sanitizeHTML(this.utils.humanize(r.item.term_kind))}${r.item.risk_weight >= 5 ? " · Emergencia" : ""}</span>
                        </div>
                        <p class="result-card__def">${this.utils.sanitizeHTML(r.item.definition_clinical?.core || "Sin definición disponible.")}</p>
                    </div>
                `).join("")}
            `;
    }
    this.renderView("results");
  },
  renderTermOfTheDay: function () {
    if (!this.nodes.termOfTheDay || !this.data.terms || this.data.terms.length === 0) return;
    const filterTerms = this.data.terms.filter(t => t && t.definition_clinical && t.definition_clinical.core);
    if (filterTerms.length === 0) return;
    const now = new Date();
    const year = now.getFullYear();
    const dayOfYear = Math.floor((now - new Date(year, 0, 1)) / 86400000);
    let s = year * 0x9e3779b9 >>> 0;
    const rand = () => {
      s = s + 0x6d2b79f5 >>> 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    const indices = filterTerms.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const dailyTerm = filterTerms[indices[dayOfYear % filterTerms.length]];
    const objMarker = dailyTerm.definition_clinical.subjective_marker || dailyTerm.definition_clinical.behavioral_marker || (dailyTerm.teaching_notes ? dailyTerm.teaching_notes[0] : null);
    const tipHtml = objMarker ? `
            <div class="totd-pearl">
                <strong>${getIcon("bulb")} Perla clínica</strong>
                <span>${this.utils.sanitizeHTML(objMarker)}</span>
            </div>
        ` : "";
    const fullDef = dailyTerm.definition_clinical.core || "";
    const truncatedDef = fullDef.length > 160 ? fullDef.substring(0, 160).trim() + "…" : fullDef;
    this.nodes.termOfTheDay.innerHTML = `
            <div class="totd-card" role="link" tabindex="0" onclick="App.viewTerm('${dailyTerm.term_id}')" onkeydown="if(event.key==='Enter' && event.target === this){App.viewTerm('${dailyTerm.term_id}')}">
                <span class="totd-ribbon">${getIcon("bulb")} Término del día</span>
                <div class="totd-content">
                    <h2 class="totd-title">${this.utils.sanitizeHTML(dailyTerm.canonical_name)}</h2>
                    <span class="badge ${this.utils.riskMeta(dailyTerm.risk_weight).badgeClass}">${this.utils.sanitizeHTML(this.utils.humanize(dailyTerm.term_kind))}${dailyTerm.risk_weight >= 5 ? " · Emergencia" : ""}</span>
                    <p class="totd-snippet">${this.utils.sanitizeHTML(truncatedDef)}</p>
                    ${tipHtml}
                    <div class="totd-footer">
                        <span class="totd-action">Ver ficha completa ${getIcon("arrow-right")}</span>
                        <button class="share-pill" onclick="event.stopPropagation(); App.shareTerm('${dailyTerm.term_id}')">
                            ${getIcon("share")} Compartir
                        </button>
                    </div>
                </div>
            </div>
        `;
    this.nodes.termOfTheDay.classList.remove("hidden");
  },
  shareTerm: async function (termId) {
    const term = this.data.terms.find(t => t.term_id === termId);
    if (!term) return;
    this.utils.haptic();
    try {
      const blob = await this.utils.generateShareCard(term);
      // Nombre de archivo válido en cualquier sistema ("ruina/pobreza" llevaba una barra).
      const fileName = `MSE_${this.utils.humanize(term.canonical_name).replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, "_")}.png`;
      const file = new File([blob], fileName, {
        type: "image/png"
      });
      // Algunos navegadores tienen share() pero no aceptan archivos: se comprueba antes.
      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        await navigator.share({
          title: `Diccionario MSE: ${term.canonical_name}`,
          text: `Definición de ${term.canonical_name}: ${term.definition_clinical?.core}`,
          url: this.utils.getTermUrl(termId),
          files: [file]
        });
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        // Revocar en el mismo instante cancela o renombra la descarga en algunos navegadores.
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        App.toast.show("Tarjeta descargada en tu dispositivo", "success");
      }
    } catch (error) {
      // Cerrar la hoja de compartir no es un error: no se abre otra.
      if (error && error.name === "AbortError") return;
      console.error("Error sharing:", error);
      if (navigator.share) {
        navigator.share({
          title: `Diccionario MSE: ${term.canonical_name}`,
          text: `${term.canonical_name}: ${term.definition_clinical?.core}`,
          url: this.utils.getTermUrl(termId)
        }).catch(() => {});
      } else {
        App.toast.show("No se pudo compartir. Copia el enlace manualmente.", "warning");
      }
    }
  },
  viewTerm: function (termId, isPopState = false) {
    try {
      const term = this.data.terms.find(t => t.term_id === termId);
      if (!term) return;
      this.utils.haptic();
      if (!isPopState) {
        history.pushState({
          view: "term",
          termId: termId
        }, "", `#term/${termId}`);
      }
      this.addToRecent(term);
      const teachingNotes = term.teaching_notes || [];
      const exclusions = term.exclusions || [];
      const differentialContext = term.differential_context || [];
      const alerts = term.alerts || [];
      const examples = term.examples || [];
      const knownDomainIds = new Set(this.data.domains.map(d => d.domain_id));
      const domainLinks = (term.domain_links || []).filter(l => knownDomainIds.has(l.domain_id));
      const sanitize = v => this.utils.sanitizeHTML(v);
      const risk = this.utils.riskMeta(term.risk_weight);
      const hasRiskBanner = risk.tier !== "none";
      this.nodes.termView.innerHTML = `
            <div class="view-actions-header">
                <button class="btn-back" onclick="App.closeTerm()">${getIcon("arrow-left")} Volver</button>
                <div class="view-actions">
                    <button class="btn-icon" onclick="App.speakTerm('${term.term_id}')" title="Leer definición">${getIcon("volume")} Leer</button>
                    <button class="btn-icon" onclick="App.shareTerm('${term.term_id}')" title="Compartir" aria-label="Compartir">${getIcon("share")}</button>
                </div>
            </div>
            <div class="card">
                <div class="term-head">
                    <span class="badge ${risk.badgeClass}">${sanitize(this.utils.humanize(term.term_kind || "término"))}${risk.badgeLabel ? ` · ${risk.badgeLabel}` : ""}</span>
                </div>
                <h2 class="term-title">${sanitize(term.canonical_name)}</h2>
                ${term.review?.status === "revisado" ? `<p class="term-reviewed">${getIcon("check")} Revisado clínicamente por ${sanitize(term.review.reviewer)} · ${sanitize(this._formatDate(term.review.date))}</p>` : ""}

                ${hasRiskBanner ? `
                    <div class="${risk.bannerClass}" role="note">
                        <div class="alert-critical-header">${getIcon("alert")} ${risk.bannerTitle}</div>
                        <p class="alert-critical-text">
                            ${sanitize((typeof alerts[0] === "string" ? alerts[0] : alerts[0]?.message) || "Este término implica un riesgo de seguridad o manejo crítico.")}
                        </p>
                    </div>
                ` : ""}

                <div class="definition-section">
                    <span class="section-label">Definición clínica</span>
                    <p>${sanitize(term.definition_clinical?.core || "Sin definición disponible.")}</p>
                </div>

                ${term.definition_clinical?.subjective_marker ? `
                    <div class="definition-section">
                        <span class="section-label">Marcador subjetivo</span>
                        <p><em>"${sanitize(term.definition_clinical.subjective_marker)}"</em></p>
                    </div>
                ` : ""}

                <div class="definition-section">
                    <span class="section-label">Dominios asociados</span>
                    <div class="tag-container">
                        ${domainLinks.length > 0 ? domainLinks.map(link => {
        const domain = this.data.domains.find(d => d.domain_id === link.domain_id);
        const label = domain?.label_es || this.utils.humanize(this.getDomainSlug(link.domain_id), true);
        return `
                                <button class="tag" onclick="event.stopPropagation(); App.viewDomainDetails('${link.domain_id}')">
                                    ${this.getDomainIcon(link.domain_id)} ${sanitize(label)}
                                </button>`;
      }).join("") : '<span class="muted-note">No categorizado</span>'}
                    </div>
                </div>

                ${teachingNotes.length > 0 ? `
                <div class="definition-section">
                    <span class="section-label">Docencia y perlas</span>
                    <ul class="notes-list">
                        ${teachingNotes.map(note => `<li>${sanitize(note)}</li>`).join("")}
                    </ul>
                </div>
                ` : ""}

                ${(exclusions.length > 0 || differentialContext.length > 0) ? `
                <div class="definition-section">
                    <span class="section-label">Diagnóstico diferencial</span>
                    <div class="differential-list">
                        ${exclusions.map(ex => {
        const target = ex.term_id && this.data.terms.find(t => t.term_id === ex.term_id);
        const label = sanitize(target ? target.canonical_name : (ex.canonical_name || ex.external_reference || ex.term_id || ""));
        const head = target
          ? `<button type="button" class="tag tag--term" onclick="App.viewTerm('${sanitize(target.term_id)}')" aria-label="Ver ficha de ${label}">${label} ${getIcon("arrow-right")}</button>`
          : `<span class="tag">${label}</span>`;
        return `
                            <div class="differential-item">
                                ${head}
                                ${ex.reason ? `<p class="differential-reason">${sanitize(ex.reason)}</p>` : ""}
                            </div>`;
      }).join("")}
                        ${differentialContext.map(ctx => `
                            <div class="differential-item">
                                <span class="tag">${sanitize(ctx.concept)}</span>
                                ${ctx.reason ? `<p class="differential-reason">${sanitize(ctx.reason)}</p>` : ""}
                            </div>`).join("")}
                    </div>
                </div>
                ` : ""}

                ${examples.length > 0 ? `
                    <div class="definition-section">
                        <span class="section-label">Ejemplos clínicos</span>
                        <div class="examples-container">
                            ${examples.map(ex => `
                                <div class="example-item">
                                    ${ex.type === "patient_quote"
        ? `<span class="example-type-badge example-type-badge--patient">${getIcon("quote")} Paciente</span>`
        : `<span class="example-type-badge example-type-badge--observation">${getIcon("eye")} Observación</span>`}
                                    <p>${ex.type === "patient_quote" ? `<em>"${sanitize(ex.text)}"</em>` : sanitize(ex.text)}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                ` : ""}

                <div class="support-nudge">
                    <p>¿Te fue útil esta definición? Apoya el proyecto independiente.</p>
                    <a class="donation-cta" href="https://buymeacoffee.com/herramente" target="_blank" rel="noopener noreferrer">${getIcon("coffee")} Invítame un café</a>
                </div>
            </div>
            `;
      this.renderView("term");
      document.title = `${term.canonical_name} | Diccionario MSE`;
      this.nodes.content.scrollTop = 0;
      this.donation.increment();
    } catch (e) {
      console.error("Error rendering term view:", e);
      alert("Error al cargar la ficha. El archivo podría estar incompleto.");
    }
  },
  loadRecentSearches: function () {
    try {
      const saved = localStorage.getItem("recentSearches");
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed)) {
        this.data.recentSearches = parsed.filter(id => typeof id === "string");
        this.renderRecentSearches();
      }
    } catch {
      this.data.recentSearches = [];
    }
  },
  addToRecent: function (term) {
    this.data.recentSearches = [term.term_id, ...this.data.recentSearches.filter(id => id !== term.term_id)].slice(0, 5);
    try {
      localStorage.setItem("recentSearches", JSON.stringify(this.data.recentSearches));
    } catch (e) {
      console.warn("Recientes: no se pudo guardar", e);
    }
    this.renderRecentSearches();
  },
  renderRecentSearches: function () {
    if (this.data.recentSearches.length === 0) {
      this.nodes.recentSearchesBar.classList.add("hidden");
      return;
    }
    this.nodes.recentSearchesBar.classList.remove("hidden");
    this.nodes.recentList.innerHTML = this.data.recentSearches.map(id => {
      const term = this.data.terms.find(t => t.term_id === id);
      if (!term) return "";
      return `<button type="button" class="recent-search-tag" onclick="App.viewTerm('${term.term_id}')">${this.utils.sanitizeHTML(term.canonical_name)}</button>`;
    }).join("");
  },
  viewAbout: function () {
    this.nodes.aboutView.innerHTML = `
            <button class="btn-back" onclick="App.switchTab('nav-dictionary')">${getIcon("arrow-left")} Volver</button>

            <div class="about-grid">
                <article class="profile-card">
                    <img class="profile-card__avatar" src="assets/celada.jpeg" alt="Dr. Cesar Celada">
                    <h2 class="profile-card__name">Dr. Cesar Celada</h2>
                    <span class="profile-card__handle">Autor principal</span>
                    <p class="profile-card__role">Médico psiquiatra</p>
                    <p class="profile-card__bio">
                        Médico Cirujano y Especialista en Psiquiatría (INPRFM). Apasionado por la intersección entre la tecnología y la salud mental de precisión.
                    </p>
                </article>

                <div class="action-row">
                    <a class="action-card cat-1" href="mailto:miniappsminisoluciones@gmail.com">
                        <span class="action-card__icon">${getIcon("mail")}</span>
                        <span>
                            <span class="action-card__title">Contacto</span>
                            <span class="action-card__sub">Aclaraciones y mejoras · miniappsminisoluciones@gmail.com</span>
                        </span>
                    </a>
                    <a class="action-card cat-5" href="https://buymeacoffee.com/herramente" target="_blank" rel="noopener noreferrer">
                        <span class="action-card__icon">${getIcon("coffee")}</span>
                        <span>
                            <span class="action-card__title">Apoyo</span>
                            <span class="action-card__sub">Invítame un café</span>
                        </span>
                    </a>
                </div>
            </div>

            ${this.pwa.renderInstallCard()}

            <div class="card">
                <div class="definition-section">
                    <span class="section-label">Fuentes y referencias (APA 7)</span>
                    <ul class="ref-list">
                        <li><strong>Oyebode, F.</strong> (2022). <em>Sims' Symptoms in the Mind: Textbook of Descriptive Psychopathology</em> (7ª ed.). Elsevier.</li>
                        <li><strong>Jaspers, K.</strong> (1997). <em>General Psychopathology</em>. Johns Hopkins University Press.</li>
                        <li><strong>CIE-11 / ICD-11</strong> for Mortality and Morbidity Statistics. World Health Organization.</li>
                    </ul>
                </div>

                <div class="disclaimer-box" role="note">
                    <span class="section-label">Aviso legal y clínico</span>
                    <p>
                        1. Esta herramienta es de carácter estrictamente informativo y pedagógico.
                        <br>2. <strong>No constituye consejo médico</strong> ni sustituye el juicio clínico soberano del profesional.
                        <br>3. El autor no se hace responsable de las decisiones clínicas tomadas basadas en esta guía rápida.
                    </p>
                </div>

                <p class="about-foot">Diccionario MSE · Dr. Cesar Celada © 2026</p>
            </div>
        `;
    this.renderView("about");
    this.nodes.navButtons.forEach(btn => btn.classList.remove("active"));
  },
  closeTerm: function () {
    if (this.nodes.search.value.trim().length >= 2 && history.state?.view !== "term") {
      this.renderView("results");
    } else {
      history.back();
    }
  },
  renderDomains: function () {
    this.nodes.domainView.innerHTML = `
            <div id="domain-grid-container">
                <div class="intro-box">
                    <h2>Explorador de dominios</h2>
                    <p>Selecciona un dominio para ver su estructura clínica y términos asociados.</p>
                </div>
                <div class="domain-grid">
                    ${this.data.domains.map(d => `
                        <button class="domain-card ${this.getDomainCat(d.domain_id)}" onclick="App.viewDomainDetails('${d.domain_id}')">
                            <span class="domain-icon">${this.getDomainIcon(d.domain_id)}</span>
                            <span>
                                <span class="domain-title">${this.utils.sanitizeHTML(d.label_es || d.domain_name || d.domain_id)}</span>
                                <span class="domain-subtitle">${d.subcomponents ? d.subcomponents.length + " áreas" : "Detalles"}</span>
                            </span>
                        </button>
                    `).join("")}
                </div>
            </div>
            <div id="domain-detail-container" class="hidden"></div>
        `;
  },
  viewDomainDetails: function (domainId, isPopState = false) {
    const domain = this.data.domains.find(d => d.domain_id === domainId);
    if (!domain) return;
    // Puede llegarse desde una ficha de término: asegura la vista y su contenedor.
    if (!document.getElementById("domain-detail-container")) this.renderDomains();
    if (this.nodes.domainView.classList.contains("hidden")) {
      this.renderView("domain");
      this._setActiveNav("nav-domains");
    }
    if (!isPopState) {
      history.pushState({
        view: "domain",
        domainId: domainId
      }, "", `#domain/${domainId}`);
    }
    const filteredTerms = this.data.terms.filter(t => t.domain_links && t.domain_links.some(link => link.domain_id === domainId));
    const detailContainer = document.getElementById("domain-detail-container");
    document.getElementById("domain-grid-container").classList.add("hidden");
    detailContainer.classList.remove("hidden");
    this.donation.increment();
    document.title = `Dominio: ${domain.label_es || domain.domain_name} | Diccionario MSE`;
    const sanitize = v => this.utils.sanitizeHTML(v);
    detailContainer.innerHTML = `
            <button class="btn-back" onclick="App.closeDomainDetails()">${getIcon("arrow-left")} Volver a dominios</button>

            <div class="domain-detail-header ${this.getDomainCat(domain.domain_id)}">
                <h2 class="domain-detail-title">
                    <span class="domain-icon">${this.getDomainIcon(domain.domain_id)}</span>
                    ${sanitize(domain.label_es || domain.domain_name)}
                </h2>
                <p class="domain-detail-def">${sanitize(domain.definition_es || "Sin definición disponible.")}</p>
            </div>

            <div class="section-container">
                <h3 class="section-title">Subcomponentes y términos aceptados</h3>
                ${domain.subcomponents ? domain.subcomponents.map(sub => `
                    <div class="subcomponent-item">
                        <span class="subcomponent-label">${sanitize(sub.label_es)}</span>
                        ${sub.notes ? `<p class="subcomponent-notes">${sanitize(sub.notes)}</p>` : ""}
                        <div class="tag-container">
                            ${sub.accepted_terms ? sub.accepted_terms.map(term => {
                              // Un descriptor enlazado a un término del diccionario abre su ficha.
                              const linked = sub.term_links?.[term];
                              const target = linked && this.data.terms.find(t => t.term_id === linked);
                              const label = sanitize(this.utils.humanize(term));
                              return target
                                ? `<button type="button" class="tag tag--term" onclick="App.viewTerm('${sanitize(target.term_id)}')" aria-label="${label}: ver ficha de ${sanitize(target.canonical_name)}">${label} ${getIcon("arrow-right")}</button>`
                                : `<span class="tag">${label}</span>`;
                            }).join("") : ""}
                        </div>
                    </div>
                `).join("") : '<p class="muted-note">No hay subcomponentes definidos.</p>'}
            </div>

            ${domain.clinical_notes ? `
                <div class="section-container">
                    <h3 class="section-title">Notas clínicas</h3>
                    <ul class="notes-list">
                        ${domain.clinical_notes.map(note => `<li>${sanitize(note)}</li>`).join("")}
                    </ul>
                </div>
            ` : ""}

            <div class="section-container">
                <h3 class="section-title">Términos en el diccionario</h3>
                <div class="card list-card">
                    ${filteredTerms.length ? filteredTerms.map(t => `
                        <button class="list-item" onclick="App.viewTerm('${t.term_id}')">
                            <span>${sanitize(t.canonical_name)}</span>
                            <span class="list-item__meta">${sanitize(this.utils.humanize(t.term_kind))}</span>
                        </button>
                    `).join("") : '<p class="muted-note list-card__empty">No hay términos específicos registrados aún.</p>'}
                </div>
            </div>

            ${domain.recommended_wording ? `
                <div class="wording-box wording-recommended">
                    <span class="section-label">Lenguaje recomendado</span>
                    <ul class="wording-list">
                        ${domain.recommended_wording.map(w => `<li>${sanitize(w)}</li>`).join("")}
                    </ul>
                </div>
            ` : ""}
        `;
    this.nodes.content.scrollTop = 0;
  },
  closeDomainDetails: function () {
    document.getElementById("domain-detail-container").classList.add("hidden");
    document.getElementById("domain-grid-container").classList.remove("hidden");
    document.title = "Dominios | Diccionario MSE";
    this.nodes.content.scrollTop = 0;
  },
  renderCases: function () {
    const sanitize = v => this.utils.sanitizeHTML(v);
    const hz = (v, cap) => this.utils.humanize(v, cap);
    this.nodes.casesView.innerHTML = `
            <div class="view-intro">
                <h2>Escenarios OSCE</h2>
                <p>Selecciona un caso para practicar el diagnóstico diferencial.</p>
            </div>
            ${this.data.cases.map(c => `
                <div class="card card--interactive case-card" role="button" tabindex="0" onclick="App.renderCase('${c.case_id}')" onkeydown="if((event.key==='Enter' || event.key===' ') && event.target === this){event.preventDefault();App.renderCase('${c.case_id}')}">
                    <div class="case-card__head">
                        <span class="badge">Nivel ${sanitize(String(c.level))}</span>
                        <code class="case-id">${sanitize(c.case_id)}</code>
                    </div>
                    <p class="case-card__setting">${sanitize(hz(c.stem.setting, true))}</p>
                    <p class="case-card__notes">${sanitize(c.stem.contextual_notes)}</p>
                    <div class="case-card__cta">Ver caso ${getIcon("arrow-right")}</div>
                </div>
            `).join("")}
        `;
  },
  renderCase: function (caseId) {
    const c = this.data.cases.find(x => x.case_id === caseId);
    if (!c) return;
    this.donation.increment();
    const sanitize = v => this.utils.sanitizeHTML(v);
    const hz = (v, cap) => this.utils.humanize(v, cap);
    const domainGrid = Object.entries(c.domains).map(([key, data]) => {
      const content = Object.entries(data).map(([k, v]) => `<li><strong>${sanitize(hz(k, true))}:</strong> ${sanitize(hz(v || ""))}</li>`).join("");
      const domain = this.data.domains.find(d => d.domain_id === key);
      const title = domain?.label_es || hz(this.getDomainSlug(key), true) || key;
      return `
                <div class="case-domain">
                    <div class="case-domain__title">${sanitize(title)}</div>
                    <ul>${content}</ul>
                </div>
            `;
    }).join("");
    this.nodes.casesView.innerHTML = `
            <button class="btn-back" onclick="App.renderCases()">${getIcon("arrow-left")} Volver a la lista de casos</button>
            <div class="card case-detail-view">
                <div class="case-head">
                    <span class="case-id">${sanitize(c.case_id.replace("_", " "))} · Nivel ${sanitize(String(c.level))}</span>
                    <h2 class="term-title">${sanitize(hz(c.stem.sex, true))}, ${sanitize(hz(c.stem.age_range))}</h2>
                    <span class="badge">${sanitize(hz(c.stem.setting, true))}</span>
                </div>
                <p class="case-quote">"${sanitize(c.stem.contextual_notes)}"</p>

                <h3 class="section-title">Exploración por dominios</h3>
                <div class="case-domain-grid">
                    ${domainGrid}
                </div>

                <div class="interaction-zone">
                    <h3>Análisis clínico y diagnóstico</h3>
                    <p>Intenta formular tu diagnóstico antes de revelar la respuesta.</p>

                    <button id="reveal-btn" class="btn primary" onclick="document.getElementById('analysis-content').classList.remove('hidden'); this.classList.add('hidden');">
                        ${getIcon("eye")} Revelar análisis
                    </button>

                    <div id="analysis-content" class="analysis-content hidden">
                        <div class="analysis-block">
                            <h4>Síndrome principal</h4>
                            <p class="analysis-syndrome">${sanitize(hz(c.expected_engine_output.primary_syndrome, true))}</p>
                            <div class="flag-list">
                                ${c.expected_engine_output.critical_flags.map(f => `<span class="badge badge-risk-critical">${getIcon("flag")} ${sanitize(hz(f))}</span>`).join("")}
                            </div>
                        </div>

                        <div class="analysis-cols">
                            <div class="analysis-col analysis-col--ok">
                                <strong>Claves diagnósticas</strong>
                                <ul>${c.assessment_keys.key_discriminators.map(x => `<li>${sanitize(hz(x, true))}</li>`).join("")}</ul>
                            </div>
                            <div class="analysis-col analysis-col--risk">
                                <strong>Errores a evitar</strong>
                                <ul>${c.assessment_keys.errors_to_avoid.map(x => `<li>${sanitize(hz(x, true))}</li>`).join("")}</ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    this.nodes.content.scrollTop = 0;
  },
  _setActiveNav: function (id) {
    this.nodes.navButtons.forEach(btn => {
      const isActive = btn.id === id;
      btn.classList.toggle("active", isActive);
      if (isActive) btn.setAttribute("aria-current", "page"); else btn.removeAttribute("aria-current");
    });
  },
  switchTab: function (id) {
    this.utils.haptic();
    this._setActiveNav(id);
    this.nodes.search.value = "";
    if (this.nodes.clearSearchBtn) this.nodes.clearSearchBtn.classList.add("hidden");
    if (id === "nav-dictionary") {
      this.data.currentView = "dictionary";
      this.renderView("dictionary");
    } else if (id === "nav-domains") {
      this.data.currentView = "domain";
      this.renderView("domain");
      this.renderDomains();
    } else if (id === "nav-cases") {
      this.data.currentView = "cases";
      this.renderView("cases");
      this.renderCases();
    } else if (id === "nav-integrator") {
      this.data.currentView = "integrator";
      this.integrator.init();
      this.renderView("integrator");
    } else if (id === "nav-game") {
      this.data.currentView = "game";
      this.game.init();
      this.renderView("game");
    } else {
      if (this.game && this.game.pauseTimer) this.game.pauseTimer();
    }
  },
  renderView: function (viewName) {
    if (viewName !== "game" && this.game && this.game.pauseTimer) {
      this.game.pauseTimer();
    }
    const titles = {
      dictionary: "Diccionario de Examen Mental | Semiología Psiquiátrica",
      results: "Resultados | Diccionario MSE",
      domain: "Dominios | Diccionario MSE",
      cases: "Escenarios OSCE | Diccionario MSE",
      integrator: "Integrador | Diccionario MSE",
      game: "Práctica | Diccionario MSE",
      about: "Acerca de | Diccionario MSE"
    };
    if (titles[viewName]) document.title = titles[viewName];
    // Permite a CSS ocultar elementos flotantes en vistas de trabajo (p. ej. el aviso de donativo).
    document.body.dataset.view = viewName;
    const views = ["dictionary", "results", "term", "domain", "cases", "integrator", "about", "game"];
    views.forEach(v => {
      const node = this.nodes[`${v}View`];
      if (node) {
        if (v === viewName) {
          node.classList.remove("hidden");
          node.classList.remove("view-enter");
          void node.offsetWidth;
          node.classList.add("view-enter");
        } else {
          node.classList.add("hidden");
        }
      }
    });
  }
};
