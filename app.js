(() => {
  "use strict";

  const STORAGE_KEY = "crp.state.v1";
  const SCHEMA_VERSION = "crp.v1";

  const I18N = {
    de: {
      subtitle: "Lokal im Browser · Keine Cloud · Keine Server-Speicherung",
      btn_demo: "Demo",
      btn_new: "Neu",
      btn_import: "JSON laden",
      btn_export: "JSON sichern",
      btn_print: "A4-PDF drucken",
      status_local_ready: "Lokal gespeichert (Browser-Speicher)",
      status_saved_at: "Lokal gespeichert um",
      status_storage_warn: "Browser-Speicher voll — bitte JSON sichern",
      print_kicker: "ZUSTANDSBERICHT / CONDITION REPORT",
      mode_label: "Prüfphase",
      phase_incoming: "Eingang (Auspacken)",
      phase_outgoing: "Ausgang (Rückgabe)",
      sum_total: "Befunde",
      sum_new_outgoing: "Neu bei Ausgang",
      sec_photo: "1. Werkfoto & Befund-Marker",
      photo_hint: "Ins Bild tippen, um Marker zu setzen. Marker lassen sich verschieben.",
      btn_upload_photo: "Foto laden / Kamera",
      btn_clear_pins: "Marker leeren",
      active_cat: "Aktiver Typ:",
      cat_abrasion: "Abrieb / Kratzer",
      cat_structural: "Riss / Bruch",
      cat_surface: "Verschmutzung",
      cat_mounting: "Montage / Locker",
      cat_media: "Technik / Hinweis",
      photo_empty_title: "Kein Werkfoto geladen",
      sec_findings: "Dokumentierte Befunde",
      findings_coords_note: "Koordinaten relativ (%), druckstabil",
      findings_empty: "Keine Auffälligkeiten markiert. Ins Werkfoto tippen, um einen Befund zu dokumentieren.",
      sec_object: "2. Werk- & Leihdaten",
      lbl_work_id: "Werk-ID / Inventar-Nr.",
      lbl_crate_id: "Kisten-Nr. / Verpackung",
      lbl_artist: "Künstler*in",
      lbl_title: "Werktitel & Jahr",
      lbl_medium: "Material / Technik & Maße",
      lbl_lender: "Leihgeber*in",
      lbl_venue: "Spielort / Raum",
      lbl_date_in: "Datum Eingang",
      lbl_date_out: "Datum Ausgang",
      sec_checklist: "3. Verpackung, Klima & Prüfung",
      chk_crate: "Transportkiste außen unbeschädigt & trocken",
      chk_acclim: "Akklimatisierung (24h) eingehalten / nicht erforderlich",
      chk_parts: "Alle Einzelteile, Zubehör & Befestigungen vollständig",
      chk_media: "Medientechnik / Elektrik geprüft (oder nicht zutreffend)",
      chk_gloves: "Handling-Auflagen (Handschuhe / Spezialwerkzeug) beachtet",
      lbl_notes: "Allgemeine Hinweise / Verpackung / Klima",
      sec_signatures: "4. Quittierung & Unterschriften",
      sig_registrar: "Registrar / Ausstellung",
      sig_handler: "Art Handling / Kurier",
      btn_clear: "Leeren",
      footer_privacy: "100 % lokale Verarbeitung — kein Upload, keine Cookies, archivfähiger JSON- & PDF-Export.",
      tag_incoming: "Eingang",
      tag_outgoing_new: "Neu bei Ausgang",
      note_placeholder: "Befund beschreiben (z. B. Kantenabrieb 4 mm unten links)…",
      confirm_new: "Aktuelles Protokoll verwerfen und ein leeres Formular öffnen?",
      confirm_clear_pins: "Alle Marker auf dem Werkfoto entfernen?",
      toast_demo_loaded: "Demo-Akte geladen",
      toast_new_created: "Leeres Protokoll angelegt",
      toast_json_exported: "JSON-Archiv gespeichert",
      toast_json_imported: "Protokoll aus JSON geladen",
      toast_json_invalid: "Ungültige JSON-Protokolldatei",
      toast_photo_loaded: "Werkfoto lokal eingebettet"
    },
    en: {
      subtitle: "Local in browser · Zero cloud · Zero server storage",
      btn_demo: "Demo",
      btn_new: "New",
      btn_import: "Load JSON",
      btn_export: "Save JSON",
      btn_print: "Print A4 PDF",
      status_local_ready: "Saved locally (browser storage)",
      status_saved_at: "Saved locally at",
      status_storage_warn: "Browser storage full — please export JSON",
      print_kicker: "CONDITION REPORT / ZUSTANDSBERICHT",
      mode_label: "Inspection Phase",
      phase_incoming: "Incoming (Unpacking)",
      phase_outgoing: "Outgoing (Return)",
      sum_total: "Findings",
      sum_new_outgoing: "New at Outgoing",
      sec_photo: "1. Artwork Photo & Condition Markers",
      photo_hint: "Click or tap image to place a marker. Drag markers to adjust position.",
      btn_upload_photo: "Load Photo / Camera",
      btn_clear_pins: "Clear Markers",
      active_cat: "Active Type:",
      cat_abrasion: "Abrasion / Scratch",
      cat_structural: "Crack / Break",
      cat_surface: "Soiling / Stain",
      cat_mounting: "Mounting / Loose",
      cat_media: "Media / Note",
      photo_empty_title: "No artwork photo loaded",
      sec_findings: "Documented Findings",
      findings_coords_note: "Relative coordinates (%), print-stable",
      findings_empty: "No findings marked yet. Click or tap the artwork photo to add a condition note.",
      sec_object: "2. Artwork & Loan Metadata",
      lbl_work_id: "Work ID / Inventory No.",
      lbl_crate_id: "Crate ID / Packaging",
      lbl_artist: "Artist",
      lbl_title: "Title & Year",
      lbl_medium: "Medium & Dimensions",
      lbl_lender: "Lender",
      lbl_venue: "Venue / Gallery",
      lbl_date_in: "Date Incoming",
      lbl_date_out: "Date Outgoing",
      sec_checklist: "3. Crate, Climate & Handling Check",
      chk_crate: "Outer crate undamaged, dry & seals intact",
      chk_acclim: "24h acclimatization observed / not required",
      chk_parts: "All components, hardware & accessories complete",
      chk_media: "Media / electrical components tested (or N/A)",
      chk_gloves: "Handling protocol (gloves / special gear) followed",
      lbl_notes: "General Notes / Packing / Climate",
      sec_signatures: "4. Sign-off & Signatures",
      sig_registrar: "Registrar / Institution",
      sig_handler: "Art Handling / Courier",
      btn_clear: "Clear",
      footer_privacy: "100% local processing — no upload, no cookies, self-contained JSON & A4 PDF export.",
      tag_incoming: "Incoming",
      tag_outgoing_new: "New at Outgoing",
      note_placeholder: "Describe condition finding (e.g. 4 mm edge abrasion lower left)…",
      confirm_new: "Discard current report and open a blank sheet?",
      confirm_clear_pins: "Remove all markers from the artwork photo?",
      toast_demo_loaded: "Demo record loaded",
      toast_new_created: "Blank report created",
      toast_json_exported: "JSON archive saved",
      toast_json_imported: "Report loaded from JSON",
      toast_json_invalid: "Invalid condition report JSON file",
      toast_photo_loaded: "Artwork photo embedded locally"
    }
  };

  const CATEGORIES = ["abrasion", "structural", "surface", "mounting", "media"];

  function buildDemoArtworkDataUri() {
    // Crisp museum elevation & isometric plinth drawing (zero external assets, works 100% offline)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640" width="960" height="640">
      <rect width="960" height="640" fill="#efede7"/>
      <g stroke="#d9d5cb" stroke-width="1">
        <line x1="0" y1="80" x2="960" y2="80"/>
        <line x1="0" y1="160" x2="960" y2="160"/>
        <line x1="0" y1="240" x2="960" y2="240"/>
        <line x1="0" y1="320" x2="960" y2="320"/>
        <line x1="0" y1="400" x2="960" y2="400"/>
        <line x1="0" y1="480" x2="960" y2="480"/>
        <line x1="0" y1="560" x2="960" y2="560"/>
        <line x1="120" y1="0" x2="120" y2="640"/>
        <line x1="240" y1="0" x2="240" y2="640"/>
        <line x1="360" y1="0" x2="360" y2="640"/>
        <line x1="480" y1="0" x2="480" y2="640"/>
        <line x1="600" y1="0" x2="600" y2="640"/>
        <line x1="720" y1="0" x2="720" y2="640"/>
        <line x1="840" y1="0" x2="840" y2="640"/>
      </g>
      <!-- Outer gallery wall shadow -->
      <rect x="190" y="96" width="580" height="448" fill="#e5e2d9" stroke="#1c1c1a" stroke-width="2"/>
      <!-- Anodized aluminum frame -->
      <rect x="218" y="124" width="524" height="392" fill="#f9f8f4" stroke="#1c1c1a" stroke-width="2.5"/>
      <!-- Glass vitrine reflection diagonals -->
      <line x1="242" y1="148" x2="368" y2="274" stroke="#cfcbc0" stroke-width="2"/>
      <line x1="264" y1="148" x2="352" y2="236" stroke="#cfcbc0" stroke-width="1"/>
      <!-- Inner modular sculpture composition -->
      <rect x="278" y="182" width="188" height="276" fill="#d8d4c8" stroke="#1c1c1a" stroke-width="1.8"/>
      <rect x="298" y="204" width="148" height="148" fill="#252522" stroke="#1c1c1a" stroke-width="1.5"/>
      <circle cx="372" cy="278" r="46" fill="none" stroke="#efede7" stroke-width="2"/>
      <rect x="498" y="182" width="184" height="128" fill="#c7c2b6" stroke="#1c1c1a" stroke-width="1.8"/>
      <rect x="498" y="330" width="184" height="128" fill="#e2dfd7" stroke="#1c1c1a" stroke-width="1.8"/>
      <!-- 2-channel audio unit + conduit exit -->
      <rect x="526" y="366" width="128" height="56" fill="#1c1c1a"/>
      <circle cx="556" cy="394" r="14" fill="none" stroke="#efede7" stroke-width="1.6"/>
      <circle cx="624" cy="394" r="14" fill="none" stroke="#efede7" stroke-width="1.6"/>
      <path d="M654 394 L718 394 L718 486" fill="none" stroke="#1c1c1a" stroke-width="2" stroke-dasharray="6 4"/>
      <!-- Dimension callouts -->
      <g font-family="ui-monospace, Menlo, monospace" font-size="13" fill="#4f4d47">
        <text x="218" y="84">DEMO OBJECT ELEVATION — FRONT (145 × 108 × 18 CM)</text>
        <text x="218" y="572">GLASS VITRINE · ANODIZED ALUMINUM · 2-CH AUDIO UNIT</text>
        <text x="640" y="572">SCALE 1:10</text>
      </g>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function createDemoState(lang = "de") {
    return {
      schemaVersion: SCHEMA_VERSION,
      lang,
      phase: "incoming",
      activeCategory: "abrasion",
      meta: {
        workId: "BB14-042",
        crateId: "K-14-08B (Klimakiste)",
        artist: "M. K. Lindner",
        title: "Ohne Titel (Vitrinen-Studie IV), 2024",
        medium: "Glas, eloxiertes Aluminium, 2-Kanal-Audio-Unit · 145 × 108 × 18 cm",
        lender: "Privatsammlung Zürich (Carnet ATA)",
        venue: "KW Institute — Halle 2",
        dateIn: todayIso(),
        dateOut: "",
        notes: "24h Akklimatisierung in geschlossener Klimakiste eingehalten (20 °C / 48 % rF). Leerkiste eingelagert in Depot B, Regal 4.",
        signerRegistrar: "Assistenz Registrar (Beispiel)",
        signerHandler: "Kunstspedition Berlin (Beispiel)"
      },
      checks: {
        crateIntact: true,
        acclimatized: true,
        partsComplete: true,
        mediaTested: true,
        handlingGloves: true
      },
      photoDataUrl: buildDemoArtworkDataUri(),
      pins: [
        {
          id: "pin_1",
          x: 23.2,
          y: 78.5,
          category: "abrasion",
          phase: "incoming",
          note: "Feiner Kantenabrieb (ca. 4 mm) am unteren linken Aluminiumprofil — bereits im Vorprotokoll des Leihgebers vermerkt."
        },
        {
          id: "pin_2",
          x: 34.8,
          y: 34.2,
          category: "surface",
          phase: "incoming",
          note: "Leichter Mikrokratzer auf oberer Glasscheibe (nur im Streiflicht sichtbar, ca. 12 mm)."
        },
        {
          id: "pin_3",
          x: 74.6,
          y: 66.5,
          category: "media",
          phase: "incoming",
          note: "Audio-Kabeldurchführung rechts unten mit Zugentlastung; Ersatz-Netzteil liegt in Zubehörtasche K-14-08B."
        }
      ],
      signatures: {
        registrar: "",
        handler: ""
      }
    };
  }

  function createBlankState(lang = "de") {
    return {
      schemaVersion: SCHEMA_VERSION,
      lang,
      phase: "incoming",
      activeCategory: "abrasion",
      meta: {
        workId: "",
        crateId: "",
        artist: "",
        title: "",
        medium: "",
        lender: "",
        venue: "",
        dateIn: todayIso(),
        dateOut: "",
        notes: "",
        signerRegistrar: "",
        signerHandler: ""
      },
      checks: {
        crateIntact: false,
        acclimatized: false,
        partsComplete: false,
        mediaTested: false,
        handlingGloves: false
      },
      photoDataUrl: "",
      pins: [],
      signatures: {
        registrar: "",
        handler: ""
      }
    };
  }

  // --- State & Selection ---
  let state = loadFromStorage() || createDemoState("de");
  let selectedPinId = null;
  let toastTimer = null;

  // --- DOM refs ---
  const el = {
    photoFrame: document.getElementById("photo-frame"),
    artworkImg: document.getElementById("artwork-img"),
    pinLayer: document.getElementById("pin-layer"),
    photoEmpty: document.getElementById("photo-empty"),
    findingsList: document.getElementById("findings-list"),
    findingsEmpty: document.getElementById("findings-empty"),
    countTotal: document.getElementById("count-total"),
    countNew: document.getElementById("count-new"),
    pillNewWrap: document.getElementById("pill-new-wrap"),
    autosaveStatus: document.getElementById("autosave-status"),
    digestDisplay: document.getElementById("digest-display"),
    printDocTitle: document.getElementById("print-doc-title"),
    printModeBadge: document.getElementById("print-mode-badge"),
    printDateLine: document.getElementById("print-date-line"),
    printDigestLine: document.getElementById("print-digest-line"),
    printPhaseText: document.getElementById("print-phase-text"),
    toast: document.getElementById("toast"),
    inputPhoto: document.getElementById("input-photo"),
    inputImportJson: document.getElementById("input-import-json"),
    sigRegistrar: document.getElementById("sig-registrar"),
    sigHandler: document.getElementById("sig-handler")
  };

  function t(key) {
    const dict = I18N[state.lang] || I18N.de;
    return dict[key] || I18N.de[key] || key;
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2400);
  }

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (_) {
      return null;
    }
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== "object") return null;
    const base = createBlankState(raw.lang === "en" ? "en" : "de");
    const merged = {
      schemaVersion: SCHEMA_VERSION,
      lang: raw.lang === "en" ? "en" : "de",
      phase: raw.phase === "outgoing" ? "outgoing" : "incoming",
      activeCategory: CATEGORIES.includes(raw.activeCategory) ? raw.activeCategory : "abrasion",
      meta: { ...base.meta, ...(raw.meta && typeof raw.meta === "object" ? raw.meta : {}) },
      checks: { ...base.checks, ...(raw.checks && typeof raw.checks === "object" ? raw.checks : {}) },
      photoDataUrl: typeof raw.photoDataUrl === "string" ? raw.photoDataUrl : "",
      pins: Array.isArray(raw.pins)
        ? raw.pins
            .filter((p) => p && typeof p.x === "number" && typeof p.y === "number")
            .map((p, idx) => ({
              id: typeof p.id === "string" && p.id ? p.id : `pin_${Date.now()}_${idx}`,
              x: clamp(p.x, 0, 100),
              y: clamp(p.y, 0, 100),
              category: CATEGORIES.includes(p.category) ? p.category : "abrasion",
              phase: p.phase === "outgoing" ? "outgoing" : "incoming",
              note: typeof p.note === "string" ? p.note : ""
            }))
        : [],
      signatures: {
        registrar: raw.signatures && typeof raw.signatures.registrar === "string" ? raw.signatures.registrar : "",
        handler: raw.signatures && typeof raw.signatures.handler === "string" ? raw.signatures.handler : ""
      }
    };
    return merged;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  async function computeDigestHex(payloadObj) {
    const canonical = JSON.stringify({
      schemaVersion: payloadObj.schemaVersion,
      phase: payloadObj.phase,
      meta: payloadObj.meta,
      checks: payloadObj.checks,
      pins: payloadObj.pins,
      photoLen: (payloadObj.photoDataUrl || "").length
    });
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = new TextEncoder().encode(canonical);
        const hash = await window.crypto.subtle.digest("SHA-256", buf);
        return Array.from(new Uint8Array(hash))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("")
          .slice(0, 16);
      }
    } catch (_) {
      // Fallback for non-secure contexts (e.g. plain http LAN IP)
    }
    let h = 2166136261;
    for (let i = 0; i < canonical.length; i++) {
      h ^= canonical.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ("fnv1a_" + (h >>> 0).toString(16).padStart(8, "0"));
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const ss = String(now.getSeconds()).padStart(2, "0");
      el.autosaveStatus.textContent = `${t("status_saved_at")} ${hh}:${mm}:${ss}`;
    } catch (_) {
      el.autosaveStatus.textContent = t("status_storage_warn");
    }
    updateDigestAndPrintHeader();
  }

  async function updateDigestAndPrintHeader() {
    const hex = await computeDigestHex(state);
    el.digestDisplay.textContent = `SHA-256: ${hex}`;
    const docLabel = [state.meta.workId, state.meta.artist, state.meta.title].filter(Boolean).join(" — ") || "—";
    el.printDocTitle.textContent = docLabel;
    const phaseTxt = state.phase === "outgoing" ? t("phase_outgoing") : t("phase_incoming");
    el.printModeBadge.textContent = phaseTxt.toUpperCase();
    el.printPhaseText.textContent = phaseTxt;
    el.printDateLine.textContent = `IN: ${state.meta.dateIn || "—"} | OUT: ${state.meta.dateOut || "—"}`;
    el.printDigestLine.textContent = `ID: ${hex}`;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const k = node.getAttribute("data-i18n");
      if (k) node.textContent = t(k);
    });
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === state.lang);
    });
  }

  function renderFormFields() {
    document.querySelectorAll("[data-field]").forEach((inp) => {
      const key = inp.getAttribute("data-field");
      if (key in state.meta) {
        if (inp.value !== state.meta[key]) inp.value = state.meta[key] || "";
      }
    });
    document.querySelectorAll("[data-check]").forEach((chk) => {
      const key = chk.getAttribute("data-check");
      if (key in state.checks) chk.checked = Boolean(state.checks[key]);
    });
    document.querySelectorAll("[data-phase]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-phase") === state.phase);
    });
    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-cat") === state.activeCategory);
    });
  }

  function renderPhoto() {
    const hasPhoto = Boolean(state.photoDataUrl);
    el.photoFrame.hidden = !hasPhoto;
    el.photoEmpty.hidden = hasPhoto;
    if (hasPhoto && el.artworkImg.src !== state.photoDataUrl) {
      el.artworkImg.src = state.photoDataUrl;
    }
  }

  function renderPinsAndFindings() {
    el.pinLayer.innerHTML = "";
    el.findingsList.innerHTML = "";

    const total = state.pins.length;
    const newOutCount = state.pins.filter((p) => p.phase === "outgoing").length;
    el.countTotal.textContent = String(total);
    el.countNew.textContent = String(newOutCount);
    el.pillNewWrap.hidden = newOutCount === 0;
    el.findingsEmpty.hidden = total > 0;

    state.pins.forEach((pin, idx) => {
      const num = idx + 1;
      const isSelected = pin.id === selectedPinId;

      // 1. Pin marker on photo
      const dot = document.createElement("div");
      dot.className = `pin pin-${pin.category}${isSelected ? " is-selected" : ""}${pin.phase === "outgoing" ? " is-outgoing-new" : ""}`;
      dot.style.left = `${pin.x.toFixed(2)}%`;
      dot.style.top = `${pin.y.toFixed(2)}%`;
      dot.textContent = String(num);
      dot.title = `#${num} (${t("cat_" + pin.category)})`;
      dot.dataset.pinId = pin.id;
      attachPinDragHandlers(dot, pin);
      el.pinLayer.appendChild(dot);

      // 2. Structured finding row
      const card = document.createElement("div");
      card.className = `finding-card${isSelected ? " is-selected" : ""}`;
      card.dataset.pinId = pin.id;

      const badge = document.createElement("button");
      badge.type = "button";
      badge.className = `finding-badge pin-${pin.category}`;
      badge.textContent = String(num);
      badge.addEventListener("click", () => {
        selectedPinId = pin.id;
        renderPinsAndFindings();
      });

      const body = document.createElement("div");
      const top = document.createElement("div");
      top.className = "finding-top";

      const sel = document.createElement("select");
      sel.className = "finding-cat-select";
      CATEGORIES.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = t("cat_" + c);
        if (c === pin.category) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", () => {
        pin.category = sel.value;
        persistState();
        renderPinsAndFindings();
      });

      const pTag = document.createElement("span");
      pTag.className = `phase-tag${pin.phase === "outgoing" ? " phase-tag-new" : ""}`;
      pTag.textContent = pin.phase === "outgoing" ? t("tag_outgoing_new") : t("tag_incoming");

      const coord = document.createElement("span");
      coord.className = "hint mono";
      coord.textContent = `(${pin.x.toFixed(1)}%, ${pin.y.toFixed(1)}%)`;

      top.append(sel, pTag, coord);

      const noteInput = document.createElement("input");
      noteInput.type = "text";
      noteInput.className = "finding-note-input";
      noteInput.value = pin.note;
      noteInput.placeholder = t("note_placeholder");
      noteInput.addEventListener("focus", () => {
        if (selectedPinId !== pin.id) {
          selectedPinId = pin.id;
          syncSelectionHighlight();
        }
      });
      noteInput.addEventListener("input", () => {
        pin.note = noteInput.value;
        persistState();
      });

      body.append(top, noteInput);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "finding-del no-print";
      delBtn.setAttribute("aria-label", "Remove finding");
      delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        state.pins = state.pins.filter((p) => p.id !== pin.id);
        if (selectedPinId === pin.id) selectedPinId = null;
        persistState();
        renderPinsAndFindings();
      });

      card.append(badge, body, delBtn);
      el.findingsList.appendChild(card);
    });
  }

  function syncSelectionHighlight() {
    el.pinLayer.querySelectorAll(".pin").forEach((n) => {
      n.classList.toggle("is-selected", n.dataset.pinId === selectedPinId);
    });
    el.findingsList.querySelectorAll(".finding-card").forEach((n) => {
      n.classList.toggle("is-selected", n.dataset.pinId === selectedPinId);
    });
  }

  // --- Photo Pin Placement & Drag ---
  let dragPinState = null;

  function attachPinDragHandlers(dotEl, pin) {
    dotEl.addEventListener("pointerdown", (ev) => {
      ev.stopPropagation();
      selectedPinId = pin.id;
      syncSelectionHighlight();
      const rect = el.artworkImg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dotEl.setPointerCapture(ev.pointerId);
      dragPinState = { pin, dotEl, rect, moved: false };
    });

    dotEl.addEventListener("pointermove", (ev) => {
      if (!dragPinState || dragPinState.pin.id !== pin.id) return;
      const { rect } = dragPinState;
      const x = clamp(((ev.clientX - rect.left) / rect.width) * 100, 1, 99);
      const y = clamp(((ev.clientY - rect.top) / rect.height) * 100, 1, 99);
      pin.x = Math.round(x * 10) / 10;
      pin.y = Math.round(y * 10) / 10;
      dotEl.style.left = `${pin.x.toFixed(2)}%`;
      dotEl.style.top = `${pin.y.toFixed(2)}%`;
      dragPinState.moved = true;
    });

    const endDrag = () => {
      if (!dragPinState || dragPinState.pin.id !== pin.id) return;
      const wasMoved = dragPinState.moved;
      dragPinState = null;
      if (wasMoved) {
        persistState();
        renderPinsAndFindings();
      }
    };
    dotEl.addEventListener("pointerup", endDrag);
    dotEl.addEventListener("pointercancel", endDrag);
  }

  el.photoFrame.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest(".pin")) return;
    if (!state.photoDataUrl) return;
    const rect = el.artworkImg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = clamp(((ev.clientX - rect.left) / rect.width) * 100, 1, 99);
    const y = clamp(((ev.clientY - rect.top) / rect.height) * 100, 1, 99);
    const newPin = {
      id: `pin_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      category: state.activeCategory,
      phase: state.phase,
      note: ""
    };
    state.pins.push(newPin);
    selectedPinId = newPin.id;
    persistState();
    renderPinsAndFindings();

    // Focus the newly created note input directly for rapid hall-floor entry
    const row = el.findingsList.querySelector(`.finding-card[data-pin-id="${newPin.id}"] .finding-note-input`);
    if (row) row.focus();
  });

  // --- Client-side photo compression (keeps offline JSON archives lean & localStorage safe) ---
  function compressPhotoFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("read error"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("image decode error"));
        img.onload = () => {
          const maxEdge = 1500;
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxEdge || h > maxEdge) {
            const ratio = Math.min(maxEdge / w, maxEdge / h);
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  el.inputPhoto.addEventListener("change", async (ev) => {
    const file = ev.target.files && ev.target.files[0];
    ev.target.value = "";
    if (!file) return;
    try {
      const dataUrl = await compressPhotoFile(file);
      state.photoDataUrl = dataUrl;
      persistState();
      renderPhoto();
      showToast(t("toast_photo_loaded"));
    } catch (_) {
      showToast("Error loading image");
    }
  });

  // --- Signature Pads ---
  function setupSignaturePad(canvas, key) {
    const ctx = canvas.getContext("2d");
    let drawing = false;

    function getPos(ev) {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((ev.clientX - r.left) / r.width) * canvas.width,
        y: ((ev.clientY - r.top) / r.height) * canvas.height
      };
    }

    canvas.addEventListener("pointerdown", (ev) => {
      drawing = true;
      canvas.setPointerCapture(ev.pointerId);
      const p = getPos(ev);
      ctx.strokeStyle = "#161614";
      ctx.lineWidth = 2.1;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });

    canvas.addEventListener("pointermove", (ev) => {
      if (!drawing) return;
      const p = getPos(ev);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    const stop = () => {
      if (!drawing) return;
      drawing = false;
      state.signatures[key] = canvas.toDataURL("image/png");
      persistState();
    };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
  }

  function redrawSignatures() {
    [["registrar", el.sigRegistrar], ["handler", el.sigHandler]].forEach(([key, canvas]) => {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const src = state.signatures[key];
      if (!src) return;
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.src = src;
    });
  }

  setupSignaturePad(el.sigRegistrar, "registrar");
  setupSignaturePad(el.sigHandler, "handler");

  document.querySelectorAll("[data-clear-sig]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-clear-sig");
      state.signatures[key] = "";
      redrawSignatures();
      persistState();
    });
  });

  // --- Form & Toolbar Wiring ---
  document.querySelectorAll("[data-field]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const key = inp.getAttribute("data-field");
      state.meta[key] = inp.value;
      persistState();
    });
  });

  document.querySelectorAll("[data-check]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const key = chk.getAttribute("data-check");
      state.checks[key] = chk.checked;
      persistState();
    });
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.getAttribute("data-lang");
      persistState();
      renderAll();
    });
  });

  document.querySelectorAll("[data-phase]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.phase = btn.getAttribute("data-phase");
      if (state.phase === "outgoing" && !state.meta.dateOut) {
        state.meta.dateOut = todayIso();
      }
      persistState();
      renderAll();
    });
  });

  document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.getAttribute("data-cat");
      renderFormFields();
    });
  });

  document.getElementById("btn-demo").addEventListener("click", () => {
    state = createDemoState(state.lang);
    selectedPinId = null;
    persistState();
    renderAll();
    showToast(t("toast_demo_loaded"));
  });

  document.getElementById("btn-new").addEventListener("click", () => {
    if (!window.confirm(t("confirm_new"))) return;
    state = createBlankState(state.lang);
    selectedPinId = null;
    persistState();
    renderAll();
    showToast(t("toast_new_created"));
  });

  document.getElementById("btn-clear-pins").addEventListener("click", () => {
    if (!state.pins.length) return;
    if (!window.confirm(t("confirm_clear_pins"))) return;
    state.pins = [];
    selectedPinId = null;
    persistState();
    renderPinsAndFindings();
  });

  document.getElementById("btn-export-json").addEventListener("click", async () => {
    const digest = await computeDigestHex(state);
    const envelope = {
      ...state,
      exportedAt: new Date().toISOString(),
      integritySha256: digest
    };
    const safeId = (state.meta.workId || "condition-report").replace(/[^a-zA-Z0-9_-]+/g, "_");
    const filename = `${safeId}_${state.phase}_${todayIso()}.json`;
    const blob = new Blob([JSON.stringify(envelope, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t("toast_json_exported"));
  });

  el.inputImportJson.addEventListener("change", (ev) => {
    const file = ev.target.files && ev.target.files[0];
    ev.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const normalized = normalizeState(parsed);
        if (!normalized) throw new Error("invalid");
        state = normalized;
        selectedPinId = null;
        persistState();
        renderAll();
        showToast(t("toast_json_imported"));
      } catch (_) {
        showToast(t("toast_json_invalid"));
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-print").addEventListener("click", async () => {
    await updateDigestAndPrintHeader();
    window.print();
  });

  function renderAll() {
    applyI18n();
    renderFormFields();
    renderPhoto();
    renderPinsAndFindings();
    redrawSignatures();
    updateDigestAndPrintHeader();
  }

  renderAll();
})();
