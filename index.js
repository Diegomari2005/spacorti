(() => {
  "use strict";

  /* =====================================================================
     Testi IT / EN della pagina.
     La lettura vocale segue la lingua scelta: italiano o inglese.
     ===================================================================== */

  const I18N = {
    it: {
      "page.title": "SpaCorti — demo di lavoro",
      "page.desc": "SpaCorti: dare una seconda possibilità agli archetti fuori misura di Rustichella.",
      "skip": "Vai al contenuto",

      "nav.label": "Sezioni",
      "nav.problem": "Problema",
      "nav.how": "Come funziona",
      "nav.calc": "Calcolatore",
      "nav.pack": "Confezione",
      "nav.recipe": "Ricetta",
      "lang.group": "Lingua",
      "top.toTop": "Torna su",

      "hero.eyebrow": "Rustichella · ITS Smart Academy",
      "hero.lead": "Dare una seconda possibilità alla forma della pasta non giusta.",
      "hero.chip1": "Archetti fuori misura",
      "hero.chip2": "250 g · 500 g · 1 kg",
      "hero.chip3": "Etichetta IT / EN",
      "hero.cta1": "Dimensiona la prova",
      "hero.cta2": "Guarda la confezione",

      "prob.kicker": "Il problema",
      "prob.title": "La forma sbagliata, non la pasta sbagliata",
      "prob.body": "In produzione restano archetti fuori misura: pasta buona, forma irregolare. Oggi finiscono scartati o venduti a poco, perché nessuna confezione standard li accetta.",
      "prob.note": "Nello scenario di lavoro: 20 kg al giorno. Il campione del progetto è di 2 kg per gruppo.",
      "prob.stat1": "20 kg",
      "prob.stat1label": "al giorno, scenario di lavoro",
      "prob.stat2": "2 kg",
      "prob.stat2label": "campione reale per gruppo",
      "prob.disclaimer": "Dati e quantità sono da confermare con Rustichella.",

      "how.kicker": "Come funziona",
      "how.title": "Dallo scarto alla confezione",
      "how.s1t": "Raccolta",
      "how.s1b": "Gli archetti fuori misura vengono separati e pesati, non buttati.",
      "how.s2t": "Selezione",
      "how.s2b": "Controllo visivo: forma irregolare ma pasta integra. Quello che non passa resta fuori.",
      "how.s3t": "Confezione",
      "how.s3b": "Formati da 250 g, 500 g e 1 kg, con etichetta bilingue e ricetta nella pagina.",
      "how.scope": "Prima versione: nessuna nuova linea di produzione. Solo selezione, confezione e ricetta.",

      "calc.kicker": "Dimensiona la prova",
      "calc.title": "Calcolatore",
      "calc.sub": "Muovi i chili e scegli il formato. Il risultato è un calcolo, non una previsione di vendite.",
      "calc.kg": "Kg di archetti disponibili",
      "calc.kghelp": "Scenario di lavoro: 20 kg al giorno. Il campione del progetto è di 2 kg per gruppo.",
      "calc.pack": "Formato",
      "calc.price": "Prezzo ipotetico (€)",
      "calc.priceph": "es. 3,50",
      "calc.reset": "Ripristina 20 kg / 250 g",
      "calc.packs": "Confezioni intere",
      "calc.remainder": "Fuori dalle confezioni",
      "calc.gross": "Ricavo lordo d'ipotesi",
      "calc.noscript": "Il calcolatore e la lettura vocale hanno bisogno di JavaScript: aprilo in un browser normale, anche senza internet.",
      "calc.pricehelp": "Facoltativo. Il ricavo è un'ipotesi, non un margine.",
      "calc.invalid": "Prezzo non valido: usa un numero, es. 3,50.",

      "pack.kicker": "La confezione",
      "pack.title": "Etichetta bilingue",
      "pack.sub": "Fronte per lo scaffale, retro per chi cucina. Gira la confezione e guarda entrambi i lati.",
      "pack.flip": "Gira la confezione",
      "pack.flipBack": "Torna al fronte",
      "pack.caption": "Etichetta dimostrativa: ingredienti e tempi sono da confermare con l'azienda.",

      "qr.title": "Sul telefono, subito",
      "qr.body": "Inquadra il codice: si apre il nostro sito online direttamente sulla ricetta. Funziona da qualsiasi rete.",
      "qr.open": "Apri la ricetta qui",
      "qr.caption": "Link pubblico temporaneo per la demo: funziona finché il PC resta acceso.",

      "rec.kicker": "Dal pacco alla tavola",
      "rec.title": "Archetti al pomodoro e basilico",
      "rec.sub": "La ricetta sta nella pagina: si apre dal pacco, senza app e senza connessione.",
      "rec.dish": "Archetti al pomodoro e basilico",
      "rec.meta": "4 persone · 25 min",
      "rec.progress": "Avanzamento preparazione",
      "rec.progressText": "passaggi",
      "rec.modeGroup": "Modalità di visualizzazione ricetta",
      "rec.modeAll": "Tutti i passi",
      "rec.modeFocus": "Passo per passo",
      "rec.ingTitle": "Ingredienti (per 4 persone)",
      "rec.prep": "Prima di iniziare: taglia i pomodori a dadini, sbuccia e schiaccia l’aglio, lava e asciuga il basilico. Tieni tutto pronto: le cotture sono brevi.",
      "rec.ing1": "250 g di archetti SpaCorti",
      "rec.ing2": "400 g di pomodori maturi",
      "rec.ing3": "1 spicchio d'aglio",
      "rec.ing4": "4 cucchiai d'olio extravergine",
      "rec.ing5": "Basilico fresco",
      "rec.ing6": "Sale grosso",
      "rec.badge1": "Passo 1",
      "rec.badge2": "Passo 2",
      "rec.badge3": "Passo 3",
      "rec.badge4": "Passo 4",
      "rec.done": "Fatto",
      "rec.step1": "Metti una pentola capiente con circa 2 litri di acqua sul fuoco. Quando l’acqua bolle, aggiungi una manciata di sale grosso: deve essere saporita, non troppo salata.",
      "rec.step2": "Sbuccia lo spicchio d’aglio e schiaccialo. Scalda 4 cucchiai di olio extravergine in una padella a fuoco dolce, poi aggiungi l’aglio e fallo dorare piano. Unisci i pomodori tagliati a dadini, un pizzico di sale e cuoci 10 minuti, mescolando ogni tanto, finché il sugo si addensa.",
      "rec.step3": "Butta gli archetti nell’acqua bollente e cuocili 9 minuti: inizia ad assaggiarli all’ottavo minuto, devono essere al dente. Scolali tenendo da parte un mestolo di acqua di cottura, versali nella padella con il sugo e manteca per 1 minuto a fuoco medio.",
      "rec.step4": "Spegni il fuoco, togli l’aglio e completa con il basilico fresco spezzato a mano e un filo d’olio extravergine a crudo. Mescola delicatamente, assaggia e correggi il sale solo se serve. Servi subito, con un altro po’ di basilico sopra.",
      "rec.readShort": "Leggi il passo",
      "rec.read1": "Leggi il passaggio 1",
      "rec.read2": "Leggi il passaggio 2",
      "rec.read3": "Leggi il passaggio 3",
      "rec.read4": "Leggi il passaggio 4",
      "rec.prev": "← Precedente",
      "rec.next": "Successivo →",
      "rec.focusText": "Passo",
      "rec.of": "di",
      "rec.timerStart": "Avvia timer",
      "rec.timerPause": "Pausa",
      "rec.timerDone": "Tempo scaduto!",
      "rec.timerReset": "Azzera timer",
      "rec.tip": "Se il sugo è troppo denso, aggiungi un mestolo dell’acqua di cottura tenuta da parte. Se è troppo liquido, cuoci ancora 1-2 minuti a fuoco vivo.",

      "tts.group": "Voce di lettura",
      "tts.all": "Leggi tutta la ricetta",
      "tts.stop": "Ferma la lettura",
      "tts.voice": "Voce",
      "tts.female": "Femminile",
      "tts.male": "Maschile",
      "tts.ready": "Lettura pronta: userò la voce più naturale disponibile.",
      "tts.reading": "Lettura in corso…",
      "tts.done": "Lettura terminata.",
      "tts.stopped": "Lettura fermata.",
      "tts.unsupported": "Il browser non supporta la lettura vocale.",
      "tts.novoice": "Nessuna voce per questa lingua: userò la voce predefinita del browser.",
      "tts.defaultVoice": "voce predefinita",

      "foot.team": "Marinelli Diego, Piccoli Dennis, Braccio Alessandro",
      "foot.note": "Prima versione · Rustichella · novembre 2026",
      "foot.offline": "Demo offline: nessuna connessione richiesta."
    },

    en: {
      "page.title": "SpaCorti — work demo",
      "page.desc": "SpaCorti: a second chance for Rustichella's off-size little arches.",
      "skip": "Skip to content",

      "nav.label": "Sections",
      "nav.problem": "Problem",
      "nav.how": "How it works",
      "nav.calc": "Calculator",
      "nav.pack": "The pack",
      "nav.recipe": "Recipe",
      "lang.group": "Language",
      "top.toTop": "Back to top",

      "hero.eyebrow": "Rustichella · ITS Smart Academy",
      "hero.lead": "A second chance for pasta with the wrong shape.",
      "hero.chip1": "Off-size little arches",
      "hero.chip2": "250 g · 500 g · 1 kg",
      "hero.chip3": "IT / EN label",
      "hero.cta1": "Size the trial",
      "hero.cta2": "See the pack",

      "prob.kicker": "The problem",
      "prob.title": "The wrong shape, not the wrong pasta",
      "prob.body": "During production, off-size little arches are left over: good pasta, uneven shape. Today they are thrown away or sold cheap, because no standard pack will take them.",
      "prob.note": "Working scenario: 20 kg per day. The project sample is 2 kg per group.",
      "prob.stat1": "20 kg",
      "prob.stat1label": "per day, working scenario",
      "prob.stat2": "2 kg",
      "prob.stat2label": "real sample per group",
      "prob.disclaimer": "Figures and quantities must be confirmed with Rustichella.",

      "how.kicker": "How it works",
      "how.title": "From leftovers to the pack",
      "how.s1t": "Collection",
      "how.s1b": "Off-size little arches are separated and weighed, not thrown away.",
      "how.s2t": "Selection",
      "how.s2b": "Visual check: uneven shape, but the pasta is intact. What does not pass stays out.",
      "how.s3t": "Packing",
      "how.s3b": "250 g, 500 g and 1 kg packs, with a bilingual label and the recipe on this page.",
      "how.scope": "First version: no new production line. Just selection, packing and the recipe.",

      "calc.kicker": "Size the trial",
      "calc.title": "Calculator",
      "calc.sub": "Move the kilos and choose the pack size. The result is arithmetic, not a sales forecast.",
      "calc.kg": "Kg of little arches available",
      "calc.kghelp": "Working scenario: 20 kg per day. The project sample is 2 kg per group.",
      "calc.pack": "Pack size",
      "calc.price": "Hypothetical price (€)",
      "calc.priceph": "e.g. 3.50",
      "calc.reset": "Reset to 20 kg / 250 g",
      "calc.packs": "Whole packs",
      "calc.remainder": "Outside whole packs",
      "calc.gross": "Assumed gross revenue",
      "calc.noscript": "The calculator and voice reading need JavaScript: open it in a normal browser, even offline.",
      "calc.pricehelp": "Optional. Revenue is an assumption, not a margin.",
      "calc.invalid": "Invalid price: use a number, e.g. 3.50.",

      "pack.kicker": "The pack",
      "pack.title": "Bilingual label",
      "pack.sub": "Front for the shelf, back for the kitchen. Turn the pack and see both sides.",
      "pack.flip": "Turn the pack",
      "pack.flipBack": "Back to the front",
      "pack.caption": "Demo label: ingredients and times must be confirmed with the company.",

      "qr.title": "On your phone, right away",
      "qr.body": "Scan the code: our online site opens straight to the recipe. It works from any network.",
      "qr.open": "Open the recipe here",
      "qr.caption": "Temporary public link for the demo: it works while the PC stays on.",

      "rec.kicker": "From the pack to the table",
      "rec.title": "Little arches with tomato and basil",
      "rec.sub": "The recipe lives on this page: open it from the pack, no app and no connection.",
      "rec.dish": "Little arches with tomato and basil",
      "rec.meta": "4 people · 25 min",
      "rec.progress": "Preparation progress",
      "rec.progressText": "steps",
      "rec.modeGroup": "Recipe display mode",
      "rec.modeAll": "All steps",
      "rec.modeFocus": "Step by step",
      "rec.ingTitle": "Ingredients (for 4 people)",
      "rec.prep": "Before you start: dice the tomatoes, peel and lightly crush the garlic, wash and dry the basil. Have everything ready: the cooking times are short.",
      "rec.ing1": "250 g of SpaCorti little arches",
      "rec.ing2": "400 g ripe tomatoes",
      "rec.ing3": "1 garlic clove",
      "rec.ing4": "4 tablespoons extra virgin olive oil",
      "rec.ing5": "Fresh basil",
      "rec.ing6": "Coarse salt",
      "rec.badge1": "Step 1",
      "rec.badge2": "Step 2",
      "rec.badge3": "Step 3",
      "rec.badge4": "Step 4",
      "rec.done": "Done",
      "rec.step1": "Put a large pot with about 2 litres of water on the heat. When it boils, add a handful of coarse salt: the water should taste seasoned, not too salty.",
      "rec.step2": "Peel and lightly crush the garlic clove. Heat 4 tablespoons of extra virgin olive oil in a pan over low heat, add the garlic and let it turn golden slowly. Add the diced tomatoes, a pinch of salt and cook for 10 minutes, stirring now and then, until the sauce thickens.",
      "rec.step3": "Drop the little arches into the boiling water and cook for 9 minutes: start tasting at minute 8, they must be al dente. Drain them, keeping a ladle of cooking water, then pour them into the pan with the sauce and toss for 1 minute over medium heat.",
      "rec.step4": "Turn off the heat, remove the garlic and finish with fresh basil torn by hand and a drizzle of raw extra virgin olive oil. Mix gently, taste and adjust the salt only if needed. Serve straight away, with a little more basil on top.",
      "rec.readShort": "Read this step",
      "rec.read1": "Read step 1",
      "rec.read2": "Read step 2",
      "rec.read3": "Read step 3",
      "rec.read4": "Read step 4",
      "rec.prev": "← Previous",
      "rec.next": "Next →",
      "rec.focusText": "Step",
      "rec.of": "of",
      "rec.timerStart": "Start timer",
      "rec.timerPause": "Pause",
      "rec.timerDone": "Time's up!",
      "rec.timerReset": "Reset timer",
      "rec.tip": "If the sauce is too thick, add a ladle of the cooking water you kept. If it is too runny, cook for another 1-2 minutes over high heat.",

      "tts.group": "Reading voice",
      "tts.all": "Read the whole recipe",
      "tts.stop": "Stop reading",
      "tts.voice": "Voice",
      "tts.female": "Female",
      "tts.male": "Male",
      "tts.ready": "Reading ready: I'll use the most natural voice available.",
      "tts.reading": "Reading…",
      "tts.done": "Reading finished.",
      "tts.stopped": "Reading stopped.",
      "tts.unsupported": "This browser does not support voice reading.",
      "tts.novoice": "No voice is available for this language: the browser's default voice will be used.",
      "tts.defaultVoice": "default voice",

      "foot.team": "Marinelli Diego, Piccoli Dennis, Braccio Alessandro",
      "foot.note": "First version · Rustichella · November 2026",
      "foot.offline": "Offline demo: no connection required."
    }
  };

  /* Testi vocali: seguono la lingua della pagina (italiano o inglese). */
  const TTS = {
    it: {
      steps: [
        "Passo uno. Metti sul fuoco una pentola capiente con circa due litri di acqua. Quando bolle, aggiungi una manciata di sale grosso.",
        "Passo due. Sbuccia e schiaccia l'aglio. Fallo dorare in quattro cucchiai di olio extravergine a fuoco dolce, poi aggiungi i pomodori a dadini e un pizzico di sale. Cuoci dieci minuti, mescolando ogni tanto.",
        "Passo tre. Cuoci gli archetti per nove minuti nell'acqua bollente e assaggiali all'ottavo minuto: devono essere al dente. Scolali, tieni da parte un mestolo di acqua di cottura e mantecali nel sugo per un minuto.",
        "Passo quattro. Spegni il fuoco, togli l'aglio e aggiungi basilico fresco spezzato a mano e un filo d'olio a crudo. Mescola, assaggia e servi subito."
      ],
      full: [
        "Ricetta SpaCorti. Archetti al pomodoro e basilico. Quattro persone, venticinque minuti.",
        "Ingredienti. Duecentocinquanta grammi di archetti SpaCorti, quattrocento grammi di pomodori maturi tagliati a dadini, uno spicchio d'aglio, quattro cucchiai di olio extravergine, basilico fresco, sale grosso. Prima di iniziare, taglia i pomodori, schiaccia l'aglio e lava il basilico.",
        null, null, null, null,
        "Consiglio. Se il sugo è troppo denso, aggiungi un mestolo di acqua di cottura. Se è troppo liquido, cuoci ancora un paio di minuti."
      ]
    },
    en: {
      steps: [
        "Step one. Put a large pot with about two litres of water on the heat. When it boils, add a handful of coarse salt. The water should taste seasoned, but not too salty.",
        "Step two. Peel and lightly crush the garlic clove. Heat four tablespoons of extra virgin olive oil in a pan over low heat, add the garlic and let it turn golden slowly. Add the diced tomatoes, a pinch of salt and cook for ten minutes, stirring now and then, until the sauce thickens.",
        "Step three. Drop the little arches into the boiling water and cook for nine minutes. Start tasting at minute eight: they must be al dente. Drain them, keeping a ladle of cooking water, then pour them into the pan with the sauce and toss for one minute over medium heat.",
        "Step four. Turn off the heat, remove the garlic and finish with fresh basil torn by hand and a drizzle of raw extra virgin olive oil. Mix gently, taste and adjust the salt only if needed. Serve straight away, with a little more basil on top."
      ],
      full: [
        "SpaCorti recipe. Little arches with tomato and basil. Four people, twenty-five minutes.",
        "Ingredients. Two hundred and fifty grams of SpaCorti little arches, four hundred grams of ripe tomatoes diced, one garlic clove, four tablespoons of extra virgin olive oil, fresh basil, coarse salt. Before you start, dice the tomatoes, crush the garlic and wash the basil.",
        null, null, null, null,
        "Tip. If the sauce is too thick, add a ladle of the cooking water you kept. If it is too runny, cook for another one or two minutes over high heat."
      ]
    }
  };

  TTS.it.full = [TTS.it.full[0], TTS.it.full[1], ...TTS.it.steps, TTS.it.full[6]];
  TTS.en.full = [TTS.en.full[0], TTS.en.full[1], ...TTS.en.steps, TTS.en.full[6]];

  /* =====================================================================
     Utilità e stato lingua
     ===================================================================== */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  let lang = "it";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.it[key] || key;

  let nf0;
  let nf2;
  let eur;

  function makeFormatters() {
    const locale = lang === "en" ? "en-GB" : "it-IT";
    nf0 = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
    nf2 = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
    eur = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" });
  }

  makeFormatters();

  /* =====================================================================
     Elementi
     ===================================================================== */

  const kgInput = $("#kg");
  const kgOut = $("#kg-out");
  const packSelect = $("#pack");
  const priceInput = $("#price");
  const priceHelp = $("#price-help");
  const packsOut = $("#packs");
  const remainderOut = $("#remainder");
  const grossOut = $("#gross");
  const summary = $("#summary");

  const packEl = $("#pack-object");
  const packStage = $(".pack-stage");
  const flipBtn = $("#flip");
  const flipLabel = $("#flip-label");
  const frontFace = $(".pack-front", packEl);
  const backFace = $(".pack-back", packEl);

  const stepsList = $("#rec-steps-list");
  const steps = $$(".rec-step", stepsList);
  const checkboxes = $$(".rec-step-cb", stepsList);
  const progressText = $("#rec-progress-text");
  const progressFill = $("#rec-progress-fill");
  const modeBtns = $$("[data-rec-mode]");
  const focusNav = $("#rec-focus-nav");
  const prevBtn = $("#rec-prev");
  const nextBtn = $("#rec-next");
  const focusIndicator = $("#rec-focus-indicator");
  const timerBoxes = $$(".rec-timer", stepsList);

  const ttsAll = $("#tts-all");
  const ttsStop = $("#tts-stop");
  const ttsStatus = $("#tts-status");
  const voiceBtns = $$("[data-voice]");
  const readStepBtns = $$("[data-read-step]");

  const progressBar = $("#progress-bar");
  const topbar = $(".topbar");
  const toTop = $("#to-top");

  const navLinks = $$(".nav a");
  const navItems = navLinks
    .map((link) => {
      const section = document.getElementById(link.getAttribute("href").slice(1));
      return section ? { section, link } : null;
    })
    .filter(Boolean);

  /* =====================================================================
     Lingua
     ===================================================================== */

  function applyLanguage(next) {
    lang = next === "en" ? "en" : "it";
    document.documentElement.lang = lang;
    document.title = t("page.title");

    $$("[data-i18n]").forEach((el) => {
      const value = t(el.dataset.i18n);
      if (value) el.innerHTML = value;
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    $$("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });

    $$("[data-i18n-content]").forEach((el) => {
      el.setAttribute("content", t(el.dataset.i18nContent));
    });

    $$("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === lang));
    });

    makeFormatters();
    updateFlipLabel();
    updateProgress();
    updateFocusView();
    updateTimerLabels();
    refreshTtsStatus();
    renderCalc();
  }

  /* =====================================================================
     Calcolatore
     ===================================================================== */

  function formatKg(value) { return nf2.format(value) + " kg"; }
  function formatGrams(value) { return nf0.format(value) + " g"; }
  function formatPack(value) { return value === 1000 ? "1 kg" : value + " g"; }
  function formatEuro(value) { return value === null ? "—" : eur.format(value); }

  function parsePrice(raw) {
    const normalized = String(raw).trim().replace(",", ".");
    if (!normalized) return null;
    const value = Number(normalized);
    return Number.isFinite(value) && value >= 0 ? value : null;
  }

  function calculate(kg, pack, price) {
    const safeKg = Number.isFinite(kg) && kg > 0 ? kg : 0;
    const safePack = Number.isFinite(pack) && pack > 0 ? pack : 250;
    const totalGrams = Math.round(safeKg * 1000);
    const packs = Math.floor(totalGrams / safePack);
    const usedGrams = packs * safePack;
    const remainderG = totalGrams - usedGrams;
    const gross = price === null ? null : Math.round(packs * price * 100) / 100;
    return { packs, usedKg: usedGrams / 1000, remainderG, gross };
  }

  function buildSummary(kg, pack, result) {
    const packText = formatPack(pack);

    if (lang === "en") {
      let text = "With " + formatKg(kg) + " and " + packText + " packs you get " +
        nf0.format(result.packs) + " whole packs and use " + formatKg(result.usedKg) + "; ";
      text += result.remainderG === 0
        ? "nothing is left over."
        : formatGrams(result.remainderG) + " stay outside the whole packs.";
      text += result.gross === null
        ? " Enter a hypothetical price to see the revenue: it is not a margin."
        : " The assumed gross revenue is " + formatEuro(result.gross) +
          "; real prices and costs must be asked to the company.";
      return text;
    }

    let text = "Con " + formatKg(kg) + " e confezioni da " + packText +
      " ottieni " + nf0.format(result.packs) + " confezioni e usi " +
      formatKg(result.usedKg) + "; ";
    text += result.remainderG === 0
      ? "non resta nulla fuori."
      : "restano " + formatGrams(result.remainderG) + " fuori dalle confezioni intere.";
    text += result.gross === null
      ? " Inserisci un prezzo ipotetico per vedere il ricavo: non è un margine."
      : " Il ricavo lordo d'ipotesi è " + formatEuro(result.gross) +
        "; prezzi e costi reali sono da chiedere all'azienda.";
    return text;
  }

  let lastPacks = null;

  function renderCalc() {
    if (!kgInput) return;
    const kg = Number(kgInput.value);
    const pack = Number(packSelect.value);
    const rawPrice = priceInput.value.trim();
    const price = parsePrice(rawPrice);
    const result = calculate(kg, pack, price);

    kgOut.textContent = formatKg(kg);
    packsOut.textContent = nf0.format(result.packs);
    remainderOut.textContent = formatGrams(result.remainderG);
    grossOut.textContent = formatEuro(result.gross);

    const invalidPrice = rawPrice !== "" && price === null;
    priceHelp.textContent = invalidPrice ? t("calc.invalid") : t("calc.pricehelp");
    priceHelp.classList.toggle("error", invalidPrice);
    summary.textContent = buildSummary(kg, pack, result);

    if (!reduceMotion && lastPacks !== null && lastPacks !== result.packs) {
      packsOut.classList.remove("is-pop");
      void packsOut.offsetWidth;
      packsOut.classList.add("is-pop");
    }
    lastPacks = result.packs;
  }

  if (kgInput) {
    kgInput.addEventListener("input", renderCalc);
    packSelect.addEventListener("change", renderCalc);
    priceInput.addEventListener("input", renderCalc);
    $("#reset").addEventListener("click", () => {
      kgInput.value = 20;
      packSelect.value = "250";
      priceInput.value = "";
      renderCalc();
      kgInput.focus();
    });
  }

  /* =====================================================================
     Confezione che si gira
     ===================================================================== */

  let face = "front";
  let rotation = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragStartRotation = 0;

  function updateFlipLabel() {
    const key = face === "front" ? "pack.flip" : "pack.flipBack";
    flipLabel.dataset.i18n = key;
    flipLabel.textContent = t(key);
  }

  function setFace(next) {
    face = next === "back" ? "back" : "front";
    rotation = face === "back" ? 180 : 0;
    packEl.style.transform = "";
    packEl.dataset.face = face;
    flipBtn.setAttribute("aria-pressed", String(face === "back"));
    frontFace.setAttribute("aria-hidden", String(face === "back"));
    backFace.setAttribute("aria-hidden", String(face === "front"));
    updateFlipLabel();
  }

  function snapFace() {
    const normalized = ((rotation % 360) + 360) % 360;
    setFace(normalized > 90 && normalized < 270 ? "back" : "front");
  }

  flipBtn.addEventListener("click", () => {
    setFace(face === "front" ? "back" : "front");
  });

  if (packStage && packStage.setPointerCapture) {
    packStage.addEventListener("pointerdown", (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      dragging = true;
      dragStartX = event.clientX;
      dragStartRotation = rotation;
      packEl.classList.add("is-dragging");
      try { packStage.setPointerCapture(event.pointerId); } catch (error) { /* puntatore non catturabile */ }
    });

    packStage.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      rotation = dragStartRotation + (event.clientX - dragStartX) * 0.55;
      packEl.style.transform = "rotateY(" + rotation + "deg)";
    });

    const endDrag = (event) => {
      if (!dragging) return;
      dragging = false;
      packEl.classList.remove("is-dragging");
      if (packStage.hasPointerCapture && packStage.hasPointerCapture(event.pointerId)) {
        packStage.releasePointerCapture(event.pointerId);
      }
      snapFace();
    };

    packStage.addEventListener("pointerup", endDrag);
    packStage.addEventListener("pointercancel", endDrag);
  }

  /* =====================================================================
     Ricetta illustrata: spunte, avanzamento, vista passo per passo, timer
     ===================================================================== */

  let focusIndex = 0;

  function updateProgress() {
    const done = checkboxes.filter((cb) => cb.checked).length;
    progressText.textContent = done + " / " + steps.length + " " + t("rec.progressText");
    progressFill.style.width = ((done / steps.length) * 100) + "%";
  }

  function updateFocusView() {
    steps.forEach((step, idx) => step.classList.toggle("is-active", idx === focusIndex));
    focusIndicator.textContent = t("rec.focusText") + " " + (focusIndex + 1) +
      " " + t("rec.of") + " " + steps.length;
    prevBtn.disabled = focusIndex === 0;
    nextBtn.disabled = focusIndex === steps.length - 1;
  }

  checkboxes.forEach((cb, idx) => {
    cb.addEventListener("change", () => {
      steps[idx].classList.toggle("is-done", cb.checked);
      updateProgress();
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isFocus = btn.dataset.recMode === "focus";
      modeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      stepsList.classList.toggle("is-focus", isFocus);
      focusNav.hidden = !isFocus;
      if (isFocus) updateFocusView();
    });
  });

  prevBtn.addEventListener("click", () => {
    if (focusIndex > 0) { focusIndex--; updateFocusView(); }
  });

  nextBtn.addEventListener("click", () => {
    if (focusIndex < steps.length - 1) { focusIndex++; updateFocusView(); }
  });

  const timers = timerBoxes.map((box) => {
    const initial = Number(box.dataset.seconds) || 60;
    const display = $(".rec-timer-display", box);
    const toggleBtn = $('[data-action="toggle"]', box);
    const resetBtn = $('[data-action="reset"]', box);
    const state = { remaining: initial, intervalId: null, finished: false, box, display, toggleBtn, resetBtn };

    function renderTime() {
      const mins = String(Math.floor(state.remaining / 60)).padStart(2, "0");
      const secs = String(state.remaining % 60).padStart(2, "0");
      display.textContent = mins + ":" + secs;
    }

    function stop() {
      if (state.intervalId !== null) {
        clearInterval(state.intervalId);
        state.intervalId = null;
      }
      updateTimerLabels();
    }

    toggleBtn.addEventListener("click", () => {
      if (state.intervalId !== null) { stop(); return; }
      if (state.remaining <= 0) state.remaining = initial;
      state.finished = false;
      box.classList.remove("is-finished");
      state.intervalId = window.setInterval(() => {
        state.remaining--;
        renderTime();
        if (state.remaining <= 0) {
          stop();
          state.finished = true;
          box.classList.add("is-finished");
          updateTimerLabels();
        }
      }, 1000);
      updateTimerLabels();
    });

    resetBtn.addEventListener("click", () => {
      stop();
      state.remaining = initial;
      state.finished = false;
      box.classList.remove("is-finished");
      renderTime();
      updateTimerLabels();
    });

    return state;
  });

  function updateTimerLabels() {
    timers.forEach((state) => {
      const mins = Math.round(state.remaining / 60);
      state.resetBtn.setAttribute("aria-label", t("rec.timerReset") + " " + mins + " min");
      if (state.finished) state.toggleBtn.textContent = t("rec.timerDone");
      else if (state.intervalId !== null) state.toggleBtn.textContent = t("rec.timerPause");
      else state.toggleBtn.textContent = t("rec.timerStart");
    });
  }

  updateProgress();
  updateFocusView();

  /* =====================================================================
     Lettura vocale: segue la lingua della pagina, voce maschile o femminile
     ===================================================================== */

  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  const ttsSupported = Boolean(synth && window.SpeechSynthesisUtterance);
  let voices = [];
  let gender = "female";
  let queue = [];
  let stopped = false;
  let generation = 0;
  let activeStep = null;
  let reading = false;
  let selectedVoice = null;
  let lastReading = null;

  const FEMALE = /\bfemale\b|donna|lucia|giulia|sara|federica|elisa|chiara|valentina|alice|moira|serena|laura|paola|silvia|francesca|anna|maria|elsa|zira|samantha|victoria|karen|susan|linda|helena|sofia|greta|\blia\b|aria|jenny|emma|ava|michelle|natasha|nora|allison|nancy/i;
  const MALE = /\bmale\b|uomo|cosimo|davide|giorgio|luca|marco|alberto|andrea|paolo|stefano|riccardo|matteo|alessandro|gabriele|michele|pietro|simone|giuseppe|antonio|vittorio|federico|roberto|carlo|francesco|emanuele|fabrizio|massimo|claudio|enrico|livio|piero|sergio|ugo|walter|george|daniel|alex|david|oliver|ryan|thomas|fred|guy|mark|matthew|james|robert|william|nicolas|diego/i;
  const NATURAL = /natural|neural|premium|enhanced|online|google|siri|aria|jenny|lucia|samantha|karen|moira|serena|zira/i;
  const QUALITY = /microsoft|apple|google|samsung|siri|samantha|daniel|aria|jenny|lucia|davide/i;

  function refreshVoices() {
    voices = synth ? synth.getVoices() : [];
  }

  function languageRoot() {
    return lang === "en" ? "en" : "it";
  }

  function langPattern(root) {
    return new RegExp("^" + root + "(-|$)", "i");
  }

  function hasVoiceForLang() {
    const pattern = langPattern(languageRoot());
    return voices.some((voice) => pattern.test(voice.lang));
  }

  function pickVoice() {
    const root = languageRoot();
    const pattern = langPattern(root);
    const sameLang = voices.filter((voice) => pattern.test(voice.lang));
    const pool = sameLang.length > 0 ? sameLang : voices;
    if (pool.length === 0) return null;

    const wantedGender = gender === "female" ? FEMALE : MALE;
    const otherGender = gender === "female" ? MALE : FEMALE;
    const score = (voice) => {
      let value = 0;
      if (wantedGender.test(voice.name)) value += 200;
      else if (otherGender.test(voice.name)) value -= 50;
      if (NATURAL.test(voice.name)) value += 50;
      if (QUALITY.test(voice.name)) value += 20;
      if (voice.lang.toLowerCase().startsWith(root)) value += 10;
      if (voice.localService) value += 3;
      return value;
    };

    return pool.slice().sort((a, b) => score(b) - score(a))[0] || null;
  }

  function setStatus(key, isError) {
    ttsStatus.textContent = t(key);
    ttsStatus.classList.toggle("is-error", Boolean(isError));
  }

  function setStatusText(text, isError) {
    ttsStatus.textContent = text;
    ttsStatus.classList.toggle("is-error", Boolean(isError));
  }

  function voiceLabel() {
    return selectedVoice ? selectedVoice.name : t("tts.defaultVoice");
  }

  function refreshTtsStatus() {
    if (!ttsSupported) { setStatus("tts.unsupported", true); return; }
    if (reading) { setStatus("tts.reading", false); return; }
    if (voices.length > 0 && !hasVoiceForLang()) setStatus("tts.novoice", false);
    else setStatus("tts.ready", false);
  }

  function setTtsButtons(active) {
    ttsStop.disabled = !active;
    if (ttsAll) ttsAll.disabled = active;
  }

  function highlightStep(index) {
    steps.forEach((step) => step.classList.remove("is-reading"));
    activeStep = index || null;
    if (activeStep) {
      const target = steps.find((step) => Number(step.dataset.step) === activeStep);
      if (target) target.classList.add("is-reading");
    }
  }

  function speakNext(token) {
    if (stopped || token !== generation) return;
    if (queue.length === 0) {
      reading = false;
      highlightStep(null);
      setTtsButtons(false);
      setStatus("tts.done", false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(queue.shift());
    const root = languageRoot();
    const fallbackLang = lang === "en" ? "en-GB" : "it-IT";
    utterance.lang = selectedVoice && selectedVoice.lang.toLowerCase().startsWith(root)
      ? selectedVoice.lang
      : fallbackLang;
    utterance.rate = 0.98;
    const genderPattern = gender === "female" ? FEMALE : MALE;
    const voiceMatchesGender = selectedVoice ? genderPattern.test(selectedVoice.name) : false;
    utterance.pitch = gender === "female"
      ? (voiceMatchesGender ? 1.02 : 1.12)
      : (voiceMatchesGender ? 0.98 : 0.86);
    utterance.volume = 1;

    if (selectedVoice) {
      try { utterance.voice = selectedVoice; } catch (error) { /* voce non accettata: resta quella predefinita */ }
    }

    utterance.onend = () => { if (!stopped && token === generation) speakNext(token); };
    utterance.onerror = () => { if (!stopped && token === generation) speakNext(token); };
    synth.speak(utterance);
  }

  function startReading(texts, stepIndex) {
    if (!ttsSupported) { setStatus("tts.unsupported", true); return; }
    generation++;
    const token = generation;
    stopped = false;
    queue = texts.slice();
    lastReading = { texts: texts.slice(), stepIndex };
    reading = true;
    refreshVoices();
    selectedVoice = pickVoice();
    highlightStep(stepIndex);
    setTtsButtons(true);
    setStatusText(t("tts.reading") + " · " + t("tts.voice") + ": " + voiceLabel(), false);
    synth.cancel();
    speakNext(token);
  }

  function stopReading(silent) {
    generation++;
    stopped = true;
    queue = [];
    reading = false;
    if (synth) synth.cancel();
    highlightStep(null);
    setTtsButtons(false);
    if (!silent) setStatus("tts.stopped", false);
  }

  if (ttsAll) {
    ttsAll.addEventListener("click", () => startReading(TTS[lang].full, null));
  }
  if (ttsStop) {
    ttsStop.addEventListener("click", () => stopReading(false));
  }

  voiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextGender = btn.dataset.voice === "male" ? "male" : "female";
      const changed = nextGender !== gender;
      gender = nextGender;
      voiceBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

      if (changed && reading && lastReading) {
        startReading(lastReading.texts, lastReading.stepIndex);
      } else {
        refreshTtsStatus();
      }
    });
  });

  readStepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = Number(btn.dataset.readStep);
      const text = TTS[lang].steps[step - 1];
      if (text) startReading([text], step);
    });
  });

  if (synth) {
    refreshVoices();
    synth.addEventListener("voiceschanged", () => {
      refreshVoices();
      refreshTtsStatus();
    });
  }

  setTtsButtons(false);
  refreshTtsStatus();

  /* =====================================================================
     Navigazione attiva, barra di avanzamento, torna su
     ===================================================================== */

  function updateNav() {
    if (navItems.length === 0) return;
    const probe = window.scrollY + window.innerHeight * 0.35;
    let current = null;

    navItems.forEach((item) => {
      const top = item.section.getBoundingClientRect().top + window.scrollY;
      if (top <= probe) current = item.link;
    });

    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = navItems[navItems.length - 1].link;

    navLinks.forEach((link) => link.removeAttribute("aria-current"));
    if (current) current.setAttribute("aria-current", "true");
  }

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    progressBar.style.transform = "scaleX(" + progress + ")";
    topbar.classList.toggle("is-stuck", y > 6);
    toTop.hidden = y < 600;
    updateNav();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* =====================================================================
     Comparsa delle sezioni allo scorrimento
     ===================================================================== */

  function initReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    const targets = $$("main > section, .foot");
    targets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });

    window.setTimeout(() => {
      targets.forEach((el) => el.classList.add("is-in"));
    }, 4000);
  }

  /* =====================================================================
     Avvio
     ===================================================================== */

  $$("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (reading) stopReading(true);
      applyLanguage(btn.dataset.langBtn);
    });
  });

  setFace("front");
  applyLanguage("it");
  initReveal();
  onScroll();
})();
