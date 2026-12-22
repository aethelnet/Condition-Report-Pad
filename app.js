(() => {
  "use strict";

  const STORAGE_KEY = "crp.state.v2";
  const LEGACY_STORAGE_KEY = "crp.state.v1";
  const IDB_NAME = "crp_offline_store";
  const IDB_VERSION = 2;
  const IDB_STORE = "reports";
  const IDB_CASES_STORE = "cases";
  const IDB_RECORD_KEY = "current";
  const IDB_ACTIVE_KEY = "activeReportId";
  const SCHEMA_VERSION = "crp.v3";
  const BUNDLE_SCHEMA_VERSION = "crp.bundle.v1";

  const BASE_VIEWS = ["front", "back", "detail", "crate"];
  const MAX_TOTAL_VIEWS = 12;
  const CHECKPOINT_TYPES = ["pickup", "transit", "incoming", "outgoing", "return"];
  const MAX_CHECKPOINTS = 12;
  const CATEGORIES = ["abrasion", "structural", "deformation", "surface", "mounting", "media"];
  const CAT_CODE = {
    abrasion: "A",
    structural: "R",
    deformation: "V",
    surface: "O",
    mounting: "M",
    media: "H"
  };

  const STANDARD_CHECK_IDS = [
    "crateOuter",
    "innerPacking",
    "customsSeal",
    "acclimatized",
    "partsComplete",
    "mediaTested"
  ];

  const I18N = {
    de: {
      subtitle: "Lokal im Browser · Offline-fähig · Keine Cloud",
      btn_cases: "Akten",
      cases_title: "Lokale Akten-Liste",
      cases_hint: "Alle Werke bleiben lokal im Browser (IndexedDB). Wechsel mit 1 Klick, ohne Datenverlust.",
      ph_cases_filter: "Werk-ID, Künstler*in, Titel…",
      btn_cases_new: "+ Neue Akte",
      btn_cases_export_all: "Alle sichern (JSON)",
      case_duplicate: "Duplizieren",
      case_delete: "Entfernen",
      case_untitled: "Unbenanntes Werk",
      confirm_delete_case: "Diese Akte dauerhaft aus der lokalen Browser-Liste entfernen?",
      toast_case_created: "Neue leere Akte angelegt (bisherige Akten bleiben gespeichert)",
      toast_case_duplicated: "Akte dupliziert",
      toast_case_deleted: "Akte aus lokaler Liste entfernt",
      toast_bundle_exported: "Sammel-Archiv aller Akten gespeichert",
      toast_bundle_imported: "Akten aus Sammel-Archiv geladen",
      btn_demo: "Demo",
      btn_new: "Neu",
      btn_import: "JSON laden",
      btn_export: "JSON sichern",
      btn_print: "A4-PDF drucken",
      status_local_ready: "Lokal gespeichert (IndexedDB)",
      status_saved_at: "Lokal gespeichert um",
      status_storage_warn: "Lokaler Speicher eingeschränkt — bitte JSON sichern",
      integrity_verified: "SHA-256 VERIFIZIERT",
      integrity_modified: "GEÄNDERT SEIT EXPORT",
      print_kicker: "ZUSTANDSBERICHT / CONDITION REPORT",
      mode_label: "Station",
      phase_incoming: "Eingang (Auspacken)",
      phase_outgoing: "Ausgang (Rückgabe)",
      cp_pickup: "Abholung / Leihgeber",
      cp_transit: "Zwischenlager / Transit",
      cp_incoming: "Eingang / Spielort",
      cp_outgoing: "Ausgang / Abbau",
      cp_return: "Rückgabe / Leihgeber",
      cp_short_pickup: "Abholung",
      cp_short_transit: "Zwischenlager",
      cp_short_incoming: "Eingang",
      cp_short_outgoing: "Ausgang",
      cp_short_return: "Rückgabe",
      sec_custody: "3. Übergabekette & Versicherung",
      btn_seal_next_cp: "+ Nächste Station",
      btn_add_cp_short: "+ Station",
      lbl_cp_type: "Stationstyp",
      lbl_cp_date: "Datum",
      lbl_cp_location: "Ort / Lager / Spielort",
      lbl_cp_custody: "Verantwortung / Versicherung",
      ph_cp_location: "z. B. Kunstdepot Marienfelde / KW Halle 2",
      ph_cp_custody: "z. B. Spedition (Transport) / KW (Ausstellung)",
      cp_sealed_badge: "Versiegelt",
      cp_active_badge: "Aktiv",
      btn_unseal_cp: "Entsperren",
      confirm_unseal_cp: "Siegel dieser Station entfernen, um Daten zu korrigieren? (Der bisherige Hash wird gelöscht.)",
      toast_cp_unsealed: "Station entsperrt — Siegel entfernt",
      cp_new_marker: "NEU",
      cp_baseline: "Bestand",
      toast_cp_added: "Vorherige Station versiegelt & neue Übergabe-Station angelegt",
      overall_label: "Gesamtzustand",
      ov_stable: "Stabil",
      ov_caution: "Mit Auflage",
      ov_conservator: "Restaurator*in",
      sum_total: "Foto-Marker",
      sum_check_issues: "Check auffällig",
      sum_new_outgoing: "Neu bei Ausgang",
      sum_new_checkpoint: "Neu an Station",
      sec_photo: "1. Werkfotos & Befund-Marker",
      photo_hint: "Ins Bild tippen, um Marker zu setzen. Marker lassen sich präzise verschieben.",
      btn_upload_photo: "Foto(s) laden / Kamera",
      btn_upload_photo_inline: "Foto(s) laden / ersetzen",
      btn_remove_photo: "Foto entfernen",
      btn_add_view: "+ Ansicht",
      btn_undo_pin: "Rückgängig",
      btn_clear_pins: "Marker leeren",
      view_front: "Vorderseite",
      view_back: "Rückseite",
      view_detail: "Detail",
      view_crate: "Kiste / Verpackung",
      active_cat: "Befund-Typ:",
      cat_abrasion: "Abrieb / Kratzer",
      cat_structural: "Riss / Bruch / Fehlstelle",
      cat_deformation: "Verformung / Delle",
      cat_surface: "Fleck / Korrosion",
      cat_mounting: "Rahmen / Montage",
      cat_media: "Technik / Hinweis",
      photo_empty_title: "Kein Foto für diese Ansicht geladen",
      photo_drop_hint: "Ein oder mehrere Fotos hierher ziehen oder auswählen",
      sec_findings: "Dokumentierte Befunde",
      findings_coords_note: "Koordinaten relativ (%), druck- & s/w-stabil",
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
      lbl_temp: "Raumtemperatur (°C)",
      lbl_rh: "Rel. Luftfeuchte (% rF)",
      sec_checklist: "4. Prüfung (OK · Auffällig · n. z.)",
      tristate_hint: "Eindeutiger Status pro Punkt",
      chk_crateOuter: "Außenkiste / Transportverpackung unbeschädigt & trocken",
      chk_innerPacking: "Innenpolsterung / Kistenmaterial intakt & wiederverwendbar",
      chk_customsSeal: "Zollplombe / Carnet-ATA-Siegel unversehrt",
      chk_acclimatized: "Akklimatisierung (24h) eingehalten",
      chk_partsComplete: "Einzelteile, Rahmen, Zubehör & Befestigungen vollständig",
      chk_mediaTested: "Medientechnik / Elektrik geprüft",
      tri_ok: "OK",
      tri_issue: "!",
      tri_na: "n. z.",
      tri_print_ok: "OK",
      tri_print_issue: "AUFFÄLLIG",
      tri_print_na: "n. z.",
      ph_add_check: "Sonder-Prüfpunkt ergänzen (z. B. Neonglas, Sockel)…",
      btn_add_check: "+ Punkt",
      lbl_notes: "Allgemeine Hinweise / Verpackung / Klima",
      sec_signatures: "5. Quittierung & Unterschriften",
      sig_registrar: "Registrar / Ausstellung",
      sig_handler: "Art Handling / Kurier",
      btn_clear: "Leeren",
      footer_privacy: "100 % lokale Verarbeitung — kein Upload, keine Cookies, archivfähiger JSON- & PDF-Export.",
      tag_incoming: "Eingang",
      tag_outgoing_new: "Neu bei Ausgang",
      note_placeholder: "Befund beschreiben (z. B. Kantenabrieb 4 mm unten links)…",
      confirm_new: "Aktuelles Protokoll verwerfen und ein leeres Formular öffnen?",
      confirm_clear_pins: "Alle Marker in der aktuellen Ansicht entfernen?",
      confirm_remove_photo: "Foto (und ggf. Marker) in dieser Ansicht entfernen?",
      prompt_view_name: "Name der zusätzlichen Ansicht (z. B. Detail 2, Rückseite Etikett, Sockel):",
      toast_demo_loaded: "Demo-Akte geladen",
      toast_new_created: "Leeres Protokoll angelegt",
      toast_json_exported: "JSON-Archiv mit SHA-256 gespeichert",
      toast_json_imported: "Protokoll aus JSON geladen",
      toast_json_tampered: "Protokoll geladen — Hinweis: Inhalt weicht von Export-Prüfsumme ab",
      toast_json_invalid: "Ungültige JSON-Protokolldatei",
      toast_photo_loaded: "Foto lokal komprimiert & eingebettet",
      toast_photos_loaded_multi: "Fotos lokal komprimiert & auf Ansichten verteilt",
      toast_untrusted_img: "Unsicheres Bildformat beim Import blockiert"
    },
    en: {
      subtitle: "Local in browser · Offline PWA · Zero cloud",
      btn_cases: "Records",
      cases_title: "Local Case Binder",
      cases_hint: "All artworks stay locally in your browser (IndexedDB). Switch in 1 click without losing work.",
      ph_cases_filter: "Work ID, artist, title…",
      btn_cases_new: "+ New Record",
      btn_cases_export_all: "Export All (JSON)",
      case_duplicate: "Duplicate",
      case_delete: "Delete",
      case_untitled: "Untitled Artwork",
      confirm_delete_case: "Permanently remove this record from your local browser binder?",
      toast_case_created: "New blank record created (previous records remain saved)",
      toast_case_duplicated: "Record duplicated",
      toast_case_deleted: "Record removed from local binder",
      toast_bundle_exported: "Exported full local binder archive",
      toast_bundle_imported: "Records loaded from archive bundle",
      btn_demo: "Demo",
      btn_new: "New",
      btn_import: "Load JSON",
      btn_export: "Save JSON",
      btn_print: "Print A4 PDF",
      status_local_ready: "Saved locally (IndexedDB)",
      status_saved_at: "Saved locally at",
      status_storage_warn: "Local storage constrained — please export JSON",
      integrity_verified: "SHA-256 VERIFIED",
      integrity_modified: "MODIFIED SINCE EXPORT",
      print_kicker: "CONDITION REPORT / ZUSTANDSBERICHT",
      mode_label: "Checkpoint",
      phase_incoming: "Incoming (Unpacking)",
      phase_outgoing: "Outgoing (Return)",
      cp_pickup: "Pickup / Lender",
      cp_transit: "Intermediate Storage / Transit",
      cp_incoming: "Incoming / Venue",
      cp_outgoing: "Outgoing / Deinstall",
      cp_return: "Return / Lender",
      cp_short_pickup: "Pickup",
      cp_short_transit: "Transit",
      cp_short_incoming: "Incoming",
      cp_short_outgoing: "Outgoing",
      cp_short_return: "Return",
      sec_custody: "3. Chain of Custody & Insurance",
      btn_seal_next_cp: "+ Next Checkpoint",
      btn_add_cp_short: "+ Stop",
      lbl_cp_type: "Checkpoint Type",
      lbl_cp_date: "Date",
      lbl_cp_location: "Location / Storage / Venue",
      lbl_cp_custody: "Custody / Insurance Liability",
      ph_cp_location: "e.g. Art Storage Berlin / KW Hall 2",
      ph_cp_custody: "e.g. Shipper (Transit) / KW (Exhibition)",
      cp_sealed_badge: "Sealed",
      cp_active_badge: "Active",
      btn_unseal_cp: "Unseal",
      confirm_unseal_cp: "Remove this checkpoint's seal to edit its fields? (The previous seal hash will be cleared.)",
      toast_cp_unsealed: "Checkpoint unsealed for editing",
      cp_new_marker: "NEW",
      cp_baseline: "Baseline",
      toast_cp_added: "Previous checkpoint sealed & next custody stop created",
      overall_label: "Overall Condition",
      ov_stable: "Stable",
      ov_caution: "With Caution",
      ov_conservator: "Conservator Review",
      sum_total: "Photo Markers",
      sum_check_issues: "Check Issues",
      sum_new_outgoing: "New at Outgoing",
      sum_new_checkpoint: "New at Stop",
      sec_photo: "1. Artwork Photos & Condition Markers",
      photo_hint: "Click or tap image to place a marker. Drag markers to fine-tune position.",
      btn_upload_photo: "Load Photo(s) / Camera",
      btn_upload_photo_inline: "Load / replace photo(s)",
      btn_remove_photo: "Remove photo",
      btn_add_view: "+ View",
      btn_undo_pin: "Undo",
      btn_clear_pins: "Clear Markers",
      view_front: "Front",
      view_back: "Verso / Back",
      view_detail: "Detail",
      view_crate: "Crate / Packing",
      active_cat: "Finding Type:",
      cat_abrasion: "Abrasion / Scratch",
      cat_structural: "Crack / Break / Loss",
      cat_deformation: "Deformation / Dent",
      cat_surface: "Stain / Corrosion",
      cat_mounting: "Frame / Mounting",
      cat_media: "Media / Note",
      photo_empty_title: "No photo loaded for this view",
      photo_drop_hint: "Drop one or multiple photos here, or select files",
      sec_findings: "Documented Findings",
      findings_coords_note: "Relative coordinates (%), print & B/W safe",
      findings_empty: "No findings marked yet. Click or tap the artwork photo to document a finding.",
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
      lbl_temp: "Room Temp (°C)",
      lbl_rh: "Relative Humidity (% RH)",
      sec_checklist: "4. Inspection (OK · Issue · N/A)",
      tristate_hint: "Unambiguous status per item",
      chk_crateOuter: "Outer crate / transport packaging undamaged & dry",
      chk_innerPacking: "Interior cushioning / packing intact & reusable",
      chk_customsSeal: "Customs seal / Carnet ATA intact",
      chk_acclimatized: "24h acclimatization period observed",
      chk_partsComplete: "All components, frame, hardware & accessories complete",
      chk_mediaTested: "Media / electrical components tested",
      tri_ok: "OK",
      tri_issue: "!",
      tri_na: "N/A",
      tri_print_ok: "OK",
      tri_print_issue: "ISSUE",
      tri_print_na: "N/A",
      ph_add_check: "Add custom check item (e.g. neon tube, plinth)…",
      btn_add_check: "+ Item",
      lbl_notes: "General Notes / Packing / Climate",
      sec_signatures: "5. Sign-off & Signatures",
      sig_registrar: "Registrar / Institution",
      sig_handler: "Art Handling / Courier",
      btn_clear: "Clear",
      footer_privacy: "100% local processing — no upload, no cookies, self-contained JSON & A4 PDF export.",
      tag_incoming: "Incoming",
      tag_outgoing_new: "New at Outgoing",
      note_placeholder: "Describe finding (e.g. 4 mm edge abrasion lower left)…",
      confirm_new: "Discard current report and open a blank sheet?",
      confirm_clear_pins: "Remove all markers on the current view?",
      confirm_remove_photo: "Remove photo (and markers, if any) in this view?",
      prompt_view_name: "Name of additional view (e.g. Detail 2, Verso Label, Plinth):",
      toast_demo_loaded: "Demo record loaded",
      toast_new_created: "Blank report created",
      toast_json_exported: "JSON archive with SHA-256 saved",
      toast_json_imported: "Report loaded from JSON",
      toast_json_tampered: "Report loaded — note: content differs from export checksum",
      toast_json_invalid: "Invalid condition report JSON file",
      toast_photo_loaded: "Photo compressed & embedded locally",
      toast_photos_loaded_multi: "Photos compressed & assigned across views",
      toast_untrusted_img: "Blocked untrusted image format on import"
    }
  };

  function buildDemoArtworkDataUri() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640" width="960" height="640">
      <rect width="960" height="640" fill="#efede7"/>
      <g stroke="#d9d5cb" stroke-width="1">
        <line x1="0" y1="80" x2="960" y2="80"/><line x1="0" y1="160" x2="960" y2="160"/>
        <line x1="0" y1="240" x2="960" y2="240"/><line x1="0" y1="320" x2="960" y2="320"/>
        <line x1="0" y1="400" x2="960" y2="400"/><line x1="0" y1="480" x2="960" y2="480"/>
        <line x1="0" y1="560" x2="960" y2="560"/>
        <line x1="120" y1="0" x2="120" y2="640"/><line x1="240" y1="0" x2="240" y2="640"/>
        <line x1="360" y1="0" x2="360" y2="640"/><line x1="480" y1="0" x2="480" y2="640"/>
        <line x1="600" y1="0" x2="600" y2="640"/><line x1="720" y1="0" x2="720" y2="640"/>
        <line x1="840" y1="0" x2="840" y2="640"/>
      </g>
      <rect x="190" y="96" width="580" height="448" fill="#e5e2d9" stroke="#1c1c1a" stroke-width="2"/>
      <rect x="218" y="124" width="524" height="392" fill="#f9f8f4" stroke="#1c1c1a" stroke-width="2.5"/>
      <line x1="242" y1="148" x2="368" y2="274" stroke="#cfcbc0" stroke-width="2"/>
      <line x1="264" y1="148" x2="352" y2="236" stroke="#cfcbc0" stroke-width="1"/>
      <rect x="278" y="182" width="188" height="276" fill="#d8d4c8" stroke="#1c1c1a" stroke-width="1.8"/>
      <rect x="298" y="204" width="148" height="148" fill="#252522" stroke="#1c1c1a" stroke-width="1.5"/>
      <circle cx="372" cy="278" r="46" fill="none" stroke="#efede7" stroke-width="2"/>
      <rect x="498" y="182" width="184" height="128" fill="#c7c2b6" stroke="#1c1c1a" stroke-width="1.8"/>
      <rect x="498" y="330" width="184" height="128" fill="#e2dfd7" stroke="#1c1c1a" stroke-width="1.8"/>
      <rect x="526" y="366" width="128" height="56" fill="#1c1c1a"/>
      <circle cx="556" cy="394" r="14" fill="none" stroke="#efede7" stroke-width="1.6"/>
      <circle cx="624" cy="394" r="14" fill="none" stroke="#efede7" stroke-width="1.6"/>
      <path d="M654 394 L718 394 L718 486" fill="none" stroke="#1c1c1a" stroke-width="2" stroke-dasharray="6 4"/>
      <g font-family="ui-monospace, Menlo, monospace" font-size="13" fill="#4f4d47">
        <text x="218" y="84">DEMO OBJECT ELEVATION — FRONT (145 × 108 × 18 CM)</text>
        <text x="218" y="572">GLASS VITRINE · ANODIZED ALUMINUM · 2-CH AUDIO UNIT</text>
        <text x="640" y="572">SCALE 1:10</text>
      </g>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const BUILTIN_DEMO_PHOTO = buildDemoArtworkDataUri();

  // Fail-closed Data-URI allowlist (prevents untrusted SVG/script injection via imported JSON)
  function sanitizeImageDataUrl(raw) {
    if (typeof raw !== "string" || !raw) return "";
    if (raw === BUILTIN_DEMO_PHOTO) return raw;
    if (/^data:image\/(?:jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=\s]+$/i.test(raw)) {
      return raw;
    }
    return "";
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function defaultTriChecks(allOk = false) {
    const val = allOk ? "ok" : "na";
    return {
      crateOuter: val,
      innerPacking: val,
      customsSeal: val,
      acclimatized: val,
      partsComplete: val,
      mediaTested: val
    };
  }

  function daysAgoIso(days) {
    const d = new Date(Date.now() - days * 86400000);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function nextCheckpointType(curType) {
    const seq = {
      pickup: "transit",
      transit: "incoming",
      incoming: "outgoing",
      outgoing: "return",
      return: "transit"
    };
    return seq[curType] || "transit";
  }

  function checkpointPhaseCompat(cpType) {
    return cpType === "outgoing" || cpType === "return" ? "outgoing" : "incoming";
  }

  function newReportId() {
    return `crp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function createDemoState(lang = "de") {
    return {
      schemaVersion: SCHEMA_VERSION,
      reportId: "demo_bb14_042",
      updatedAt: new Date().toISOString(),
      lang,
      phase: "incoming",
      activeCheckpointId: "cp_3",
      checkpoints: [
        {
          id: "cp_1",
          type: "pickup",
          date: daysAgoIso(7),
          location: "Zürich · Privatsammlung (Ausgang)",
          custody: "Leihgeber / Kunstspedition (Abholung)",
          sealedAt: `${daysAgoIso(7)}T10:15:00Z`,
          sealedDigest: "4a8c1f09b2e7"
        },
        {
          id: "cp_2",
          type: "transit",
          date: daysAgoIso(3),
          location: "Kunstdepot Berlin-Marienfelde (Zwischenlager)",
          custody: "Kunstspedition Berlin (Transportversicherung)",
          sealedAt: `${daysAgoIso(3)}T14:40:00Z`,
          sealedDigest: "9d31e6c24f18"
        },
        {
          id: "cp_3",
          type: "incoming",
          date: todayIso(),
          location: "KW Institute — Halle 2",
          custody: "KW / 14. Berlin Biennale (Ausstellungsversicherung)",
          sealedAt: "",
          sealedDigest: ""
        }
      ],
      overallCondition: "stable",
      activeView: "front",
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
        climateTemp: "20.2",
        climateRh: "48",
        notes: "24h Akklimatisierung in geschlossener Klimakiste eingehalten. Leerkiste eingelagert in Depot B, Regal 4.",
        signerRegistrar: "Assistenz Registrar (Beispiel)",
        signerHandler: "Kunstspedition Berlin (Beispiel)"
      },
      checks: defaultTriChecks(true),
      customChecks: [
        { id: "cust_1", label: "Baumwoll-/Nitrilhandschuhe & Saugnapf beim Verglasen genutzt", status: "ok" }
      ],
      customViews: [],
      photos: {
        front: BUILTIN_DEMO_PHOTO,
        back: "",
        detail: "",
        crate: ""
      },
      pins: [
        {
          id: "pin_1",
          view: "front",
          x: 23.2,
          y: 78.5,
          category: "abrasion",
          phase: "incoming",
          checkpointId: "cp_1",
          note: "Feiner Kantenabrieb (ca. 4 mm) am unteren linken Aluminiumprofil — bereits bei Abholung beim Leihgeber dokumentiert."
        },
        {
          id: "pin_2",
          view: "front",
          x: 34.8,
          y: 34.2,
          category: "surface",
          phase: "incoming",
          checkpointId: "cp_1",
          note: "Leichter Mikrokratzer auf oberer Glasscheibe (nur im Streiflicht sichtbar, ca. 12 mm)."
        },
        {
          id: "pin_3",
          view: "front",
          x: 74.6,
          y: 66.5,
          category: "media",
          phase: "incoming",
          checkpointId: "cp_3",
          note: "Bei Aufbau in KW dokumentiert: Audio-Kabeldurchführung rechts unten mit Zugentlastung; Ersatz-Netzteil in Kiste K-14-08B."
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
      reportId: newReportId(),
      updatedAt: new Date().toISOString(),
      lang,
      phase: "incoming",
      activeCheckpointId: "cp_1",
      checkpoints: [
        {
          id: "cp_1",
          type: "incoming",
          date: todayIso(),
          location: "",
          custody: "",
          sealedAt: "",
          sealedDigest: ""
        }
      ],
      overallCondition: "stable",
      activeView: "front",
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
        climateTemp: "",
        climateRh: "",
        notes: "",
        signerRegistrar: "",
        signerHandler: ""
      },
      checks: defaultTriChecks(false),
      customChecks: [],
      customViews: [],
      photos: { front: "", back: "", detail: "", crate: "" },
      pins: [],
      signatures: { registrar: "", handler: "" }
    };
  }

  function normalizeTriVal(v) {
    if (v === "ok" || v === "issue" || v === "na") return v;
    if (v === true) return "ok";
    return "na";
  }

  function getAllViews(st = state) {
    const base = BASE_VIEWS.map((id) => ({ id, label: null, custom: false }));
    const extra = Array.isArray(st.customViews)
      ? st.customViews.map((v) => ({ id: v.id, label: v.label, custom: true }))
      : [];
    return [...base, ...extra];
  }

  function viewDisplayName(viewId, st = state) {
    if (BASE_VIEWS.includes(viewId)) return t("view_" + viewId);
    const hit = (st.customViews || []).find((v) => v.id === viewId);
    return hit ? hit.label : viewId;
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== "object") return { state: null, blockedImg: false };
    let blockedImg = false;
    const base = createBlankState(raw.lang === "en" ? "en" : "de");

    const customViews = Array.isArray(raw.customViews)
      ? raw.customViews
          .filter((v) => v && typeof v.id === "string" && v.id && !BASE_VIEWS.includes(v.id))
          .slice(0, MAX_TOTAL_VIEWS - BASE_VIEWS.length)
          .map((v, idx) => ({
            id: v.id.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32) || `view_${idx + 1}`,
            label: String(v.label || `Detail ${idx + 2}`).trim().slice(0, 40)
          }))
      : [];
    const validViewIds = [...BASE_VIEWS, ...customViews.map((v) => v.id)];

    // Migrate v1 single photoDataUrl -> v2 photos.front
    const photos = { front: "", back: "", detail: "", crate: "" };
    customViews.forEach((v) => { photos[v.id] = ""; });
    if (raw.photos && typeof raw.photos === "object") {
      validViewIds.forEach((v) => {
        const val = raw.photos[v];
        if (typeof val === "string" && val) {
          const clean = sanitizeImageDataUrl(val);
          if (!clean) blockedImg = true;
          photos[v] = clean;
        }
      });
    } else if (typeof raw.photoDataUrl === "string" && raw.photoDataUrl) {
      const clean = sanitizeImageDataUrl(raw.photoDataUrl);
      if (!clean) blockedImg = true;
      photos.front = clean;
    }

    // Migrate v1 boolean checks -> v2 tri-state checks
    const checks = defaultTriChecks(false);
    if (raw.checks && typeof raw.checks === "object") {
      STANDARD_CHECK_IDS.forEach((cid) => {
        if (cid in raw.checks) checks[cid] = normalizeTriVal(raw.checks[cid]);
      });
      if ("crateIntact" in raw.checks && !("crateOuter" in raw.checks)) {
        checks.crateOuter = normalizeTriVal(raw.checks.crateIntact);
      }
    }

    const customChecks = Array.isArray(raw.customChecks)
      ? raw.customChecks
          .filter((c) => c && typeof c.label === "string" && c.label.trim())
          .slice(0, 12)
          .map((c, idx) => ({
            id: typeof c.id === "string" && c.id ? c.id : `cust_${Date.now()}_${idx}`,
            label: c.label.trim().slice(0, 120),
            status: normalizeTriVal(c.status)
          }))
      : [];

    const sigRegRaw = raw.signatures && typeof raw.signatures.registrar === "string" ? raw.signatures.registrar : "";
    const sigHanRaw = raw.signatures && typeof raw.signatures.handler === "string" ? raw.signatures.handler : "";
    const sigReg = sanitizeImageDataUrl(sigRegRaw);
    const sigHan = sanitizeImageDataUrl(sigHanRaw);
    if ((sigRegRaw && !sigReg) || (sigHanRaw && !sigHan)) blockedImg = true;

    const mergedMeta = { ...base.meta };
    if (raw.meta && typeof raw.meta === "object" && !Array.isArray(raw.meta)) {
      Object.keys(base.meta).forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(raw.meta, k) && raw.meta[k] != null) {
          mergedMeta[k] = String(raw.meta[k]).slice(0, 4000);
        }
      });
    }

    // Migrate legacy crp.v1/v2 phase -> crp.v3 checkpoints[]
    let checkpoints = [];
    if (Array.isArray(raw.checkpoints) && raw.checkpoints.length) {
      checkpoints = raw.checkpoints
        .filter((cp) => cp && typeof cp === "object")
        .slice(0, MAX_CHECKPOINTS)
        .map((cp, idx) => ({
          id: typeof cp.id === "string" && cp.id ? cp.id : `cp_${idx + 1}`,
          type: CHECKPOINT_TYPES.includes(cp.type) ? cp.type : "incoming",
          date: typeof cp.date === "string" ? cp.date : todayIso(),
          location: typeof cp.location === "string" ? cp.location.slice(0, 100) : "",
          custody: typeof cp.custody === "string" ? cp.custody.slice(0, 100) : "",
          sealedAt: typeof cp.sealedAt === "string" ? cp.sealedAt : "",
          sealedDigest: typeof cp.sealedDigest === "string" ? cp.sealedDigest.slice(0, 24) : ""
        }));
    } else {
      checkpoints = [
        {
          id: "cp_1",
          type: "incoming",
          date: mergedMeta.dateIn || todayIso(),
          location: mergedMeta.venue || "",
          custody: mergedMeta.signerRegistrar || "",
          sealedAt: "",
          sealedDigest: ""
        }
      ];
      const hasOutgoing =
        raw.phase === "outgoing" ||
        Boolean(mergedMeta.dateOut) ||
        (Array.isArray(raw.pins) && raw.pins.some((p) => p && p.phase === "outgoing"));
      if (hasOutgoing) {
        checkpoints.push({
          id: "cp_2",
          type: "outgoing",
          date: mergedMeta.dateOut || todayIso(),
          location: mergedMeta.venue || "",
          custody: mergedMeta.signerHandler || "",
          sealedAt: "",
          sealedDigest: ""
        });
      }
    }
    const validCpIds = checkpoints.map((c) => c.id);
    const activeCheckpointId = validCpIds.includes(raw.activeCheckpointId)
      ? raw.activeCheckpointId
      : raw.phase === "outgoing" && checkpoints.length > 1
      ? checkpoints[checkpoints.length - 1].id
      : checkpoints[0].id;
    const activeCp = checkpoints.find((c) => c.id === activeCheckpointId) || checkpoints[0];

    const merged = {
      schemaVersion: SCHEMA_VERSION,
      reportId:
        typeof raw.reportId === "string" && raw.reportId.trim()
          ? raw.reportId.trim().slice(0, 64)
          : newReportId(),
      updatedAt:
        typeof raw.updatedAt === "string" && raw.updatedAt
          ? raw.updatedAt
          : new Date().toISOString(),
      lang: raw.lang === "en" ? "en" : "de",
      phase: checkpointPhaseCompat(activeCp.type),
      activeCheckpointId,
      checkpoints,
      overallCondition: ["stable", "caution", "conservator"].includes(raw.overallCondition)
        ? raw.overallCondition
        : "stable",
      activeView: validViewIds.includes(raw.activeView) ? raw.activeView : "front",
      activeCategory: CATEGORIES.includes(raw.activeCategory) ? raw.activeCategory : "abrasion",
      meta: mergedMeta,
      checks,
      customChecks,
      customViews,
      photos,
      pins: Array.isArray(raw.pins)
        ? raw.pins
            .filter((p) => p && typeof p.x === "number" && typeof p.y === "number")
            .map((p, idx) => {
              const fallbackCpId =
                p.phase === "outgoing" && checkpoints.length > 1
                  ? checkpoints[checkpoints.length - 1].id
                  : checkpoints[0].id;
              return {
                id: typeof p.id === "string" && p.id ? p.id : `pin_${Date.now()}_${idx}`,
                view: validViewIds.includes(p.view) ? p.view : "front",
                x: clamp(p.x, 1, 99),
                y: clamp(p.y, 1, 99),
                category: CATEGORIES.includes(p.category) ? p.category : "abrasion",
                phase: p.phase === "outgoing" ? "outgoing" : "incoming",
                checkpointId: validCpIds.includes(p.checkpointId) ? p.checkpointId : fallbackCpId,
                note: typeof p.note === "string" ? p.note : ""
              };
            })
        : [],
      signatures: { registrar: sigReg, handler: sigHan }
    };
    return { state: merged, blockedImg };
  }

  // --- IndexedDB Offline Multi-Case Store (v2: `cases` store + automatic v1 migration) ---
  function openIdb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("no idb"));
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        if (!db.objectStoreNames.contains(IDB_CASES_STORE)) {
          db.createObjectStore(IDB_CASES_STORE, { keyPath: "reportId" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("idb open fail"));
    });
  }

  async function saveCaseToIdb(obj) {
    const db = await openIdb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([IDB_CASES_STORE, IDB_STORE], "readwrite");
      tx.objectStore(IDB_CASES_STORE).put(obj);
      tx.objectStore(IDB_STORE).put(obj.reportId, IDB_ACTIVE_KEY);
      tx.objectStore(IDB_STORE).put(obj, IDB_RECORD_KEY);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }

  async function deleteCaseFromIdb(reportId) {
    const db = await openIdb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([IDB_CASES_STORE], "readwrite");
      tx.objectStore(IDB_CASES_STORE).delete(reportId);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }

  async function loadAllCasesFromIdb() {
    try {
      const db = await openIdb();
      return await new Promise((resolve) => {
        const tx = db.transaction([IDB_CASES_STORE, IDB_STORE], "readonly");
        const reqAll = tx.objectStore(IDB_CASES_STORE).getAll();
        const reqActive = tx.objectStore(IDB_STORE).get(IDB_ACTIVE_KEY);
        const reqLegacy = tx.objectStore(IDB_STORE).get(IDB_RECORD_KEY);
        tx.oncomplete = () => {
          db.close();
          resolve({
            cases: Array.isArray(reqAll.result) ? reqAll.result : [],
            activeId: typeof reqActive.result === "string" ? reqActive.result : "",
            legacy: reqLegacy.result || null
          });
        };
        tx.onerror = () => { db.close(); resolve({ cases: [], activeId: "", legacy: null }); };
      });
    } catch (_) {
      return { cases: [], activeId: "", legacy: null };
    }
  }

  function loadFromLocalStorageFallback() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  // --- State ---
  let state = createDemoState("de");
  const casesMap = new Map([[state.reportId, state]]);
  let casesFilterQuery = "";
  let selectedPinId = null;
  let lastImportedDigest = null; // When loaded from JSON, tracks export digest for tamper verification
  let pinHistoryStack = [];
  let toastTimer = null;

  // --- DOM refs ---
  const el = {
    btnCases: document.getElementById("btn-cases"),
    casesCount: document.getElementById("cases-count"),
    casesDrawer: document.getElementById("cases-drawer"),
    casesList: document.getElementById("cases-list"),
    inputCasesFilter: document.getElementById("input-cases-filter"),
    btnCasesNew: document.getElementById("btn-cases-new"),
    btnCasesExportAll: document.getElementById("btn-cases-export-all"),
    btnCasesClose: document.getElementById("btn-cases-close"),
    checkpointBar: document.getElementById("checkpoint-bar"),
    custodyList: document.getElementById("custody-list"),
    custodyEditor: document.getElementById("custody-editor"),
    cpEditorTitle: document.getElementById("cp-editor-title"),
    cpEditorSeal: document.getElementById("cp-editor-seal"),
    btnUnsealCp: document.getElementById("btn-unseal-cp"),
    cpType: document.getElementById("cp-type"),
    cpDate: document.getElementById("cp-date"),
    cpLocation: document.getElementById("cp-location"),
    cpCustody: document.getElementById("cp-custody"),
    btnSealNextCp: document.getElementById("btn-seal-next-cp"),
    viewTabs: document.getElementById("view-tabs"),
    photoStage: document.getElementById("photo-stage"),
    photoFrame: document.getElementById("photo-frame"),
    artworkImg: document.getElementById("artwork-img"),
    pinLayer: document.getElementById("pin-layer"),
    photoEmpty: document.getElementById("photo-empty"),
    activeViewLabel: document.getElementById("active-view-label"),
    btnRemovePhoto: document.getElementById("btn-remove-photo"),
    printPhotos: document.getElementById("print-photos"),
    findingsList: document.getElementById("findings-list"),
    findingsEmpty: document.getElementById("findings-empty"),
    tristateList: document.getElementById("tristate-list"),
    countTotal: document.getElementById("count-total"),
    countIssues: document.getElementById("count-issues"),
    pillIssuesWrap: document.getElementById("pill-issues-wrap"),
    countNew: document.getElementById("count-new"),
    pillNewWrap: document.getElementById("pill-new-wrap"),
    autosaveStatus: document.getElementById("autosave-status"),
    integrityPill: document.getElementById("integrity-pill"),
    digestDisplay: document.getElementById("digest-display"),
    printDocTitle: document.getElementById("print-doc-title"),
    printModeBadge: document.getElementById("print-mode-badge"),
    printDateLine: document.getElementById("print-date-line"),
    printDigestLine: document.getElementById("print-digest-line"),
    printPhaseText: document.getElementById("print-phase-text"),
    printOverallText: document.getElementById("print-overall-text"),
    toast: document.getElementById("toast"),
    inputPhoto: document.getElementById("input-photo"),
    inputImportJson: document.getElementById("input-import-json"),
    btnUndoPin: document.getElementById("btn-undo-pin"),
    formAddCheck: document.getElementById("form-add-check"),
    inputNewCheck: document.getElementById("input-new-check"),
    sigRegistrar: document.getElementById("sig-registrar"),
    sigHandler: document.getElementById("sig-handler"),
    sigPrintRegistrar: document.getElementById("sig-print-registrar"),
    sigPrintHandler: document.getElementById("sig-print-handler")
  };

  function t(key) {
    const dict = I18N[state.lang] || I18N.de;
    return dict[key] || I18N.de[key] || key;
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.toast.hidden = true; }, 2800);
  }

  function getActiveCheckpoint(st = state) {
    const list = Array.isArray(st.checkpoints) && st.checkpoints.length ? st.checkpoints : [];
    return list.find((c) => c.id === st.activeCheckpointId) || list[0] || null;
  }

  function getCheckpointIndex(cpId, st = state) {
    const list = Array.isArray(st.checkpoints) ? st.checkpoints : [];
    const idx = list.findIndex((c) => c.id === cpId);
    return idx >= 0 ? idx : 0;
  }

  function isPinNewAfterBaseline(pin, st = state) {
    const idx = getCheckpointIndex(pin.checkpointId, st);
    return idx > 0 || pin.phase === "outgoing";
  }

  async function computeDigestHex(payloadObj) {
    // Full-payload canonical SHA-256 (hashes actual photo & signature data, not just byte lengths!)
    const views = getAllViews(payloadObj);
    const orderedPhotos = {};
    views.forEach((v) => {
      orderedPhotos[v.id] = (payloadObj.photos && payloadObj.photos[v.id]) || "";
    });
    const canonical = JSON.stringify({
      schemaVersion: payloadObj.schemaVersion,
      phase: payloadObj.phase,
      activeCheckpointId: payloadObj.activeCheckpointId,
      checkpoints: payloadObj.checkpoints || [],
      overallCondition: payloadObj.overallCondition,
      meta: payloadObj.meta,
      checks: payloadObj.checks,
      customChecks: payloadObj.customChecks,
      customViews: payloadObj.customViews || [],
      pins: payloadObj.pins,
      photos: orderedPhotos,
      signatures: {
        registrar: (payloadObj.signatures && payloadObj.signatures.registrar) || "",
        handler: (payloadObj.signatures && payloadObj.signatures.handler) || ""
      }
    });
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = new TextEncoder().encode(canonical);
        const hash = await window.crypto.subtle.digest("SHA-256", buf);
        return Array.from(new Uint8Array(hash))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      }
    } catch (_) {}
    let h = 2166136261;
    for (let i = 0; i < canonical.length; i++) {
      h ^= canonical.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "fnv1a_" + (h >>> 0).toString(16).padStart(8, "0");
  }

  let persistDebounceTimer = null;
  function schedulePersist() {
    clearTimeout(persistDebounceTimer);
    persistDebounceTimer = setTimeout(() => {
      persistDebounceTimer = null;
      persistState();
    }, 220);
  }
  window.addEventListener("pagehide", () => {
    if (persistDebounceTimer) {
      clearTimeout(persistDebounceTimer);
      persistDebounceTimer = null;
      persistState();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && persistDebounceTimer) {
      clearTimeout(persistDebounceTimer);
      persistDebounceTimer = null;
      persistState();
    }
  });

  async function persistState() {
    const now = new Date();
    const stamp = [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    state.updatedAt = now.toISOString();
    casesMap.set(state.reportId, state);
    renderCasesList();
    let savedWhere = "IndexedDB";
    try {
      await saveCaseToIdb(state);
    } catch (_) {
      savedWhere = "localStorage";
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (__) {
        el.autosaveStatus.textContent = t("status_storage_warn");
        await updateDigestAndPrintHeader();
        return;
      }
    }
    el.autosaveStatus.textContent = `${t("status_saved_at")} ${stamp} (${savedWhere})`;
    await updateDigestAndPrintHeader();
  }

  function renderCasesList() {
    const all = Array.from(casesMap.values()).sort((a, b) =>
      String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""))
    );
    if (el.casesCount) el.casesCount.textContent = String(all.length);
    if (!el.casesList) return;
    el.casesList.innerHTML = "";
    const q = (casesFilterQuery || "").trim().toLowerCase();
    const filtered = q
      ? all.filter((rec) => {
          const hay = [
            rec.meta && rec.meta.workId,
            rec.meta && rec.meta.artist,
            rec.meta && rec.meta.title,
            rec.meta && rec.meta.venue,
            rec.meta && rec.meta.lender
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        })
      : all;

    filtered.forEach((rec) => {
      const isCurrent = rec.reportId === state.reportId;
      const item = document.createElement("div");
      item.className = `case-item${isCurrent ? " is-active" : ""}`;
      item.addEventListener("click", () => {
        if (rec.reportId === state.reportId) {
          toggleCasesDrawer(false);
          return;
        }
        state = rec;
        selectedPinId = null;
        lastImportedDigest = null;
        pinHistoryStack = [];
        saveCaseToIdb(state).catch(() => {});
        renderAll();
        toggleCasesDrawer(false);
      });

      const top = document.createElement("div");
      top.className = "case-top";
      const idEl = document.createElement("span");
      idEl.className = "case-id mono";
      idEl.textContent = (rec.meta && rec.meta.workId) || "—";
      const cp = getActiveCheckpoint(rec);
      const cpIdx = cp ? getCheckpointIndex(cp.id, rec) + 1 : 1;
      const cpTag = document.createElement("span");
      cpTag.className = "custody-seal-tag";
      cpTag.textContent = cp ? `#${cpIdx} ${t("cp_short_" + cp.type)}` : "—";
      top.append(idEl, cpTag);

      const titleEl = document.createElement("div");
      titleEl.className = "case-title";
      const label = [rec.meta && rec.meta.artist, rec.meta && rec.meta.title].filter(Boolean).join(" — ");
      titleEl.textContent = label || t("case_untitled");

      const metaEl = document.createElement("div");
      metaEl.className = "case-meta";
      const pinCnt = Array.isArray(rec.pins) ? rec.pins.length : 0;
      const photoCnt = getAllViews(rec).filter((v) => Boolean(rec.photos && rec.photos[v.id])).length;
      const dtStr = (cp && cp.date) || (rec.meta && rec.meta.dateIn) || "";
      metaEl.textContent = [rec.meta && rec.meta.venue, dtStr, `${photoCnt} Foto(s) · ${pinCnt} Marker`].filter(Boolean).join(" · ");

      const foot = document.createElement("div");
      foot.className = "case-foot";
      const upd = document.createElement("span");
      upd.className = "hint mono";
      upd.textContent = rec.updatedAt ? rec.updatedAt.slice(0, 16).replace("T", " ") : "";

      const acts = document.createElement("div");
      acts.className = "case-actions";

      const dupBtn = document.createElement("button");
      dupBtn.type = "button";
      dupBtn.className = "link-btn";
      dupBtn.textContent = t("case_duplicate");
      dupBtn.addEventListener("click", async (ev) => {
        ev.stopPropagation();
        const clone = JSON.parse(JSON.stringify(rec));
        clone.reportId = newReportId();
        clone.updatedAt = new Date().toISOString();
        if (clone.meta && clone.meta.workId) clone.meta.workId = `${clone.meta.workId}-Kopie`;
        state = clone;
        casesMap.set(state.reportId, state);
        selectedPinId = null;
        lastImportedDigest = null;
        pinHistoryStack = [];
        await persistState();
        renderAll();
        showToast(t("toast_case_duplicated"));
      });
      acts.appendChild(dupBtn);

      if (all.length > 1) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "link-btn link-danger";
        delBtn.textContent = t("case_delete");
        delBtn.addEventListener("click", async (ev) => {
          ev.stopPropagation();
          if (!window.confirm(t("confirm_delete_case"))) return;
          casesMap.delete(rec.reportId);
          deleteCaseFromIdb(rec.reportId).catch(() => {});
          if (state.reportId === rec.reportId) {
            const nextRec = Array.from(casesMap.values())[0] || createBlankState(state.lang);
            state = nextRec;
            casesMap.set(state.reportId, state);
            await saveCaseToIdb(state).catch(() => {});
          }
          selectedPinId = null;
          lastImportedDigest = null;
          pinHistoryStack = [];
          renderAll();
          showToast(t("toast_case_deleted"));
        });
        acts.appendChild(delBtn);
      }

      foot.append(upd, acts);
      item.append(top, titleEl, metaEl, foot);
      el.casesList.appendChild(item);
    });
  }

  function toggleCasesDrawer(forceOpen) {
    if (!el.casesDrawer) return;
    const willOpen = typeof forceOpen === "boolean" ? forceOpen : el.casesDrawer.hidden;
    el.casesDrawer.hidden = !willOpen;
    if (el.btnCases) el.btnCases.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) renderCasesList();
  }

  async function updateDigestAndPrintHeader() {
    const hex = await computeDigestHex(state);
    const shortHex = hex.slice(0, 16);
    el.digestDisplay.textContent = `SHA-256: ${shortHex}`;
    el.digestDisplay.title = `SHA-256: ${hex}`;
    if (lastImportedDigest) {
      const ok = lastImportedDigest === hex || (lastImportedDigest.length === 16 && hex.startsWith(lastImportedDigest));
      el.integrityPill.hidden = false;
      el.integrityPill.textContent = ok ? t("integrity_verified") : t("integrity_modified");
      el.integrityPill.classList.toggle("is-tampered", !ok);
    } else {
      el.integrityPill.hidden = true;
    }

    const docLabel = [state.meta.workId, state.meta.artist, state.meta.title].filter(Boolean).join(" — ") || "—";
    el.printDocTitle.textContent = docLabel;
    const activeCp = getActiveCheckpoint();
    const cpNum = activeCp ? getCheckpointIndex(activeCp.id) + 1 : 1;
    const phaseTxt = activeCp
      ? `#${cpNum} ${t("cp_" + activeCp.type)}`
      : state.phase === "outgoing"
      ? t("phase_outgoing")
      : t("phase_incoming");
    const ovTxt = t("ov_" + state.overallCondition);
    el.printModeBadge.textContent = `${phaseTxt.toUpperCase()} · ${ovTxt.toUpperCase()}`;
    el.printPhaseText.textContent = phaseTxt;
    el.printOverallText.textContent = `| ${t("overall_label")}: ${ovTxt}`;
    const climate = (state.meta.climateTemp || state.meta.climateRh)
      ? ` · ${state.meta.climateTemp || "—"}°C / ${state.meta.climateRh || "—"}% rF`
      : "";
    el.printDateLine.textContent = `IN: ${state.meta.dateIn || "—"} | OUT: ${state.meta.dateOut || "—"}${climate}`;
    el.printDigestLine.textContent = `SHA-256: ${shortHex}`;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const k = node.getAttribute("data-i18n");
      if (k) node.textContent = t(k);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const k = node.getAttribute("data-i18n-placeholder");
      if (k) node.setAttribute("placeholder", t(k));
    });
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === state.lang);
    });
  }

  function renderFormFields() {
    document.querySelectorAll("[data-field]").forEach((inp) => {
      const key = inp.getAttribute("data-field");
      if (key in state.meta && inp.value !== (state.meta[key] || "")) {
        inp.value = state.meta[key] || "";
      }
    });
    document.querySelectorAll("[data-phase]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-phase") === state.phase);
    });
    document.querySelectorAll("[data-overall]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-overall") === state.overallCondition);
    });
    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-cat") === state.activeCategory);
    });
    renderCheckpoints();
    renderViewTabs();
    el.btnUndoPin.disabled = pinHistoryStack.length === 0;
  }

  function renderCheckpoints() {
    const cps = Array.isArray(state.checkpoints) ? state.checkpoints : [];
    const activeCp = getActiveCheckpoint();

    // 1. Top compact station switcher in mode-bar
    if (el.checkpointBar) {
      el.checkpointBar.innerHTML = "";
      cps.forEach((cp, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `seg-btn${activeCp && cp.id === activeCp.id ? " is-active" : ""}`;
        btn.setAttribute("role", "tab");
        const txt = document.createElement("span");
        txt.textContent = `${idx + 1}. ${t("cp_short_" + cp.type)}`;
        btn.appendChild(txt);
        if (cp.sealedDigest) {
          const seal = document.createElement("span");
          seal.className = "cp-pill-seal";
          seal.textContent = "✓";
          seal.title = `${t("cp_sealed_badge")} (${cp.sealedDigest})`;
          btn.appendChild(seal);
        }
        btn.addEventListener("click", () => {
          state.activeCheckpointId = cp.id;
          state.phase = checkpointPhaseCompat(cp.type);
          persistState();
          renderAll();
        });
        el.checkpointBar.appendChild(btn);
      });
      if (cps.length < MAX_CHECKPOINTS) {
        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "seg-btn";
        addBtn.textContent = t("btn_add_cp_short");
        addBtn.addEventListener("click", () => {
          sealAndAddNextCheckpoint();
        });
        el.checkpointBar.appendChild(addBtn);
      }
    }

    // 2. Chronological Chain-of-Custody timeline (screen + print)
    if (el.custodyList) {
      el.custodyList.innerHTML = "";
      cps.forEach((cp, idx) => {
        const isActive = activeCp && cp.id === activeCp.id;
        const cpPins = state.pins.filter((p) => p.checkpointId === cp.id).length;
        const row = document.createElement("div");
        row.className = `custody-row${isActive ? " is-active" : ""}${cp.sealedDigest ? " is-sealed" : ""}`;
        row.addEventListener("click", () => {
          state.activeCheckpointId = cp.id;
          state.phase = checkpointPhaseCompat(cp.type);
          persistState();
          renderAll();
        });

        const step = document.createElement("div");
        step.className = "custody-step";
        step.textContent = String(idx + 1);

        const main = document.createElement("div");
        main.className = "custody-main";

        const top = document.createElement("div");
        top.className = "custody-top";
        const title = document.createElement("span");
        title.className = "custody-title";
        title.textContent = t("cp_" + cp.type);
        const dt = document.createElement("span");
        dt.className = "hint mono";
        dt.textContent = cp.date || "—";
        top.append(title, dt);

        const meta = document.createElement("div");
        meta.className = "custody-meta";
        const bits = [];
        if (cp.location) bits.push(cp.location);
        if (cp.custody) bits.push(cp.custody);
        meta.textContent = bits.join(" · ") || "—";

        main.append(top, meta);

        const badges = document.createElement("div");
        badges.className = "custody-badges";
        if (idx === 0) {
          const b0 = document.createElement("span");
          b0.className = "custody-seal-tag";
          b0.textContent = `${t("cp_baseline")}: ${cpPins}`;
          badges.appendChild(b0);
        } else if (cpPins > 0) {
          const bNew = document.createElement("span");
          bNew.className = "custody-new-tag";
          bNew.textContent = `+${cpPins} ${t("cp_new_marker")}`;
          badges.appendChild(bNew);
        } else {
          const bZero = document.createElement("span");
          bZero.className = "custody-seal-tag";
          bZero.textContent = "+0";
          badges.appendChild(bZero);
        }
        const stTag = document.createElement("span");
        stTag.className = "custody-seal-tag";
        stTag.textContent = cp.sealedDigest
          ? `✓ ${cp.sealedDigest.slice(0, 8)}`
          : t("cp_active_badge");
        badges.appendChild(stTag);

        row.append(step, main, badges);
        el.custodyList.appendChild(row);
      });
    }

    // 3. Inline editor for currently selected checkpoint (sealed checkpoints are honestly read-only until explicitly unsealed)
    if (activeCp && el.cpEditorTitle) {
      const idx = getCheckpointIndex(activeCp.id);
      const isSealed = Boolean(activeCp.sealedDigest);
      el.cpEditorTitle.textContent = `#${idx + 1} · ${t("cp_" + activeCp.type)}`;
      el.cpEditorSeal.textContent = isSealed
        ? `${t("cp_sealed_badge")} · ${activeCp.sealedDigest.slice(0, 8)}`
        : t("cp_active_badge");
      if (el.btnUnsealCp) el.btnUnsealCp.hidden = !isSealed;
      el.cpType.value = activeCp.type;
      if (document.activeElement !== el.cpDate) el.cpDate.value = activeCp.date || "";
      if (document.activeElement !== el.cpLocation) el.cpLocation.value = activeCp.location || "";
      if (document.activeElement !== el.cpCustody) el.cpCustody.value = activeCp.custody || "";
      el.cpType.disabled = isSealed;
      el.cpDate.disabled = isSealed;
      el.cpLocation.disabled = isSealed;
      el.cpCustody.disabled = isSealed;
      if (el.btnSealNextCp) el.btnSealNextCp.disabled = cps.length >= MAX_CHECKPOINTS;
    }
  }

  async function sealAndAddNextCheckpoint() {
    if (!Array.isArray(state.checkpoints)) state.checkpoints = [];
    if (state.checkpoints.length >= MAX_CHECKPOINTS) return;
    const cur = getActiveCheckpoint();
    if (cur && !cur.sealedDigest) {
      const dig = await computeDigestHex(state);
      cur.sealedAt = new Date().toISOString();
      cur.sealedDigest = dig.slice(0, 12);
    }
    const nextType = nextCheckpointType(cur ? cur.type : "incoming");
    const nextNum = state.checkpoints.length + 1;
    const newCp = {
      id: `cp_${Date.now().toString(36)}_${nextNum}`,
      type: nextType,
      date: todayIso(),
      location: nextType === "incoming" || nextType === "outgoing" ? (state.meta.venue || "") : "",
      custody: "",
      sealedAt: "",
      sealedDigest: ""
    };
    state.checkpoints.push(newCp);
    state.activeCheckpointId = newCp.id;
    state.phase = checkpointPhaseCompat(newCp.type);
    if (state.phase === "outgoing" && !state.meta.dateOut) {
      state.meta.dateOut = todayIso();
    }
    await persistState();
    renderAll();
    showToast(t("toast_cp_added"));
    if (el.cpLocation) el.cpLocation.focus();
  }

  function renderViewTabs() {
    el.viewTabs.innerHTML = "";
    const allViews = getAllViews();
    allViews.forEach((v) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `view-tab${v.id === state.activeView ? " is-active" : ""}${state.photos[v.id] ? " has-photo" : ""}`;
      btn.setAttribute("role", "tab");
      btn.dataset.view = v.id;

      const labelSpan = document.createElement("span");
      labelSpan.textContent = viewDisplayName(v.id);

      const countSpan = document.createElement("span");
      countSpan.className = "view-count mono";
      countSpan.textContent = String(state.pins.filter((p) => p.view === v.id).length);

      btn.append(labelSpan, countSpan);

      if (v.custom) {
        const del = document.createElement("span");
        del.className = "view-tab-del";
        del.textContent = "×";
        del.title = "Remove view";
        del.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const hasContent = Boolean(state.photos[v.id]) || state.pins.some((p) => p.view === v.id);
          if (hasContent && !window.confirm(t("confirm_remove_photo"))) return;
          state.customViews = (state.customViews || []).filter((cv) => cv.id !== v.id);
          delete state.photos[v.id];
          state.pins = state.pins.filter((p) => p.view !== v.id);
          if (state.activeView === v.id) state.activeView = "front";
          persistState();
          renderAll();
        });
        btn.appendChild(del);
      }

      btn.addEventListener("click", () => {
        state.activeView = v.id;
        persistState();
        renderFormFields();
        renderPhoto();
        renderPinsAndFindings();
      });
      el.viewTabs.appendChild(btn);
    });

    if (allViews.length < MAX_TOTAL_VIEWS) {
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "view-tab view-tab-add";
      addBtn.textContent = t("btn_add_view");
      addBtn.addEventListener("click", () => {
        const nextNum = (state.customViews || []).length + 2;
        const proposed = `Detail ${nextNum}`;
        const name = window.prompt(t("prompt_view_name"), proposed);
        if (name === null) return;
        const cleanLabel = (name.trim() || proposed).slice(0, 40);
        const newId = `view_${Date.now().toString(36)}`;
        state.customViews = state.customViews || [];
        state.customViews.push({ id: newId, label: cleanLabel });
        state.photos[newId] = "";
        state.activeView = newId;
        persistState();
        renderAll();
      });
      el.viewTabs.appendChild(addBtn);
    }
  }

  function renderTriStateChecklist() {
    el.tristateList.innerHTML = "";
    let issueCount = 0;

    const items = [
      ...STANDARD_CHECK_IDS.map((id) => ({ id, label: t("chk_" + id), status: state.checks[id] || "na", custom: false })),
      ...state.customChecks.map((c) => ({ id: c.id, label: c.label, status: c.status || "na", custom: true }))
    ];

    items.forEach((item) => {
      if (item.status === "issue") issueCount++;
      const row = document.createElement("div");
      row.className = `tri-row${item.status === "issue" ? " is-issue" : ""}`;

      const lblWrap = document.createElement("div");
      lblWrap.className = "tri-label";
      const lblSpan = document.createElement("span");
      lblSpan.textContent = item.label;
      lblWrap.appendChild(lblSpan);

      if (item.custom) {
        const rm = document.createElement("button");
        rm.type = "button";
        rm.className = "tri-del no-print";
        rm.textContent = "×";
        rm.setAttribute("aria-label", "Remove custom check");
        rm.addEventListener("click", () => {
          state.customChecks = state.customChecks.filter((c) => c.id !== item.id);
          persistState();
          renderTriStateChecklist();
        });
        lblWrap.appendChild(rm);
      }

      const grp = document.createElement("div");
      grp.className = "tri-btns no-print";
      grp.setAttribute("role", "group");
      [["ok", t("tri_ok")], ["issue", t("tri_issue")], ["na", t("tri_na")]].forEach(([val, txt]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `tri-btn${item.status === val ? " is-active" : ""}`;
        b.dataset.val = val;
        b.textContent = txt;
        b.addEventListener("click", () => {
          if (item.custom) {
            const target = state.customChecks.find((c) => c.id === item.id);
            if (target) target.status = val;
          } else {
            state.checks[item.id] = val;
          }
          persistState();
          renderTriStateChecklist();
        });
        grp.appendChild(b);
      });

      const printBadge = document.createElement("span");
      printBadge.className = "tri-print-val print-only";
      printBadge.textContent = t("tri_print_" + item.status);

      row.append(lblWrap, grp, printBadge);
      el.tristateList.appendChild(row);
    });

    el.countIssues.textContent = String(issueCount);
    el.pillIssuesWrap.hidden = issueCount === 0;
  }

  function renderPhoto() {
    const src = state.photos[state.activeView] || "";
    const hasPhoto = Boolean(src);
    el.photoFrame.hidden = !hasPhoto;
    el.photoEmpty.hidden = hasPhoto;
    el.btnRemovePhoto.hidden = !hasPhoto;
    const populatedCount = getAllViews().filter((v) => Boolean(state.photos[v.id])).length;
    el.activeViewLabel.textContent = `${viewDisplayName(state.activeView)} (${populatedCount} ${populatedCount === 1 ? "Foto" : "Fotos"})`;
    if (hasPhoto && el.artworkImg.src !== src) {
      el.artworkImg.src = src;
    }
  }

  function renderPrintPhotos() {
    el.printPhotos.innerHTML = "";
    const globalIdxMap = new Map(state.pins.map((p, idx) => [p.id, idx + 1]));
    getAllViews().forEach((vObj) => {
      const v = vObj.id;
      const src = state.photos[v];
      if (!src) return;
      const card = document.createElement("div");
      card.className = "print-photo-card";

      const cap = document.createElement("div");
      cap.className = "print-photo-caption";
      cap.textContent = viewDisplayName(v);

      const frame = document.createElement("div");
      frame.className = "photo-frame";

      const img = document.createElement("img");
      img.src = src;
      img.alt = t("view_" + v);

      const layer = document.createElement("div");
      layer.className = "pin-layer";
      state.pins
        .filter((p) => p.view === v)
        .forEach((pin) => {
          const dot = document.createElement("div");
          dot.className = `pin pin-${pin.category}${isPinNewAfterBaseline(pin) ? " is-outgoing-new" : ""}`;
          dot.style.left = `${pin.x.toFixed(2)}%`;
          dot.style.top = `${pin.y.toFixed(2)}%`;
          dot.textContent = String(globalIdxMap.get(pin.id) || "");
          layer.appendChild(dot);
        });

      frame.append(img, layer);
      card.append(cap, frame);
      el.printPhotos.appendChild(card);
    });
  }

  function renderPinsAndFindings() {
    el.pinLayer.innerHTML = "";
    el.findingsList.innerHTML = "";

    const total = state.pins.length;
    const activeCp = getActiveCheckpoint();
    const activeCpIdx = activeCp ? getCheckpointIndex(activeCp.id) : 0;
    const newAtActiveCount =
      activeCp && activeCpIdx > 0
        ? state.pins.filter((p) => p.checkpointId === activeCp.id).length
        : state.pins.filter((p) => isPinNewAfterBaseline(p)).length;
    el.countTotal.textContent = String(total);
    el.countNew.textContent = String(newAtActiveCount);
    el.pillNewWrap.hidden = newAtActiveCount === 0;
    el.findingsEmpty.hidden = total > 0;

    state.pins.forEach((pin, idx) => {
      const num = idx + 1;
      const isSelected = pin.id === selectedPinId;
      const pinCpIdx = getCheckpointIndex(pin.checkpointId);
      const pinCp = (state.checkpoints || [])[pinCpIdx];
      const isNewLater = isPinNewAfterBaseline(pin);

      // 1. Pin marker on currently active view
      if (pin.view === state.activeView) {
        const dot = document.createElement("div");
        dot.className = `pin pin-${pin.category}${isSelected ? " is-selected" : ""}${isNewLater ? " is-outgoing-new" : ""}`;
        dot.style.left = `${pin.x.toFixed(2)}%`;
        dot.style.top = `${pin.y.toFixed(2)}%`;
        dot.textContent = String(num);
        dot.title = `#${num} [${CAT_CODE[pin.category]}] ${t("cat_" + pin.category)}`;
        dot.dataset.pinId = pin.id;
        attachPinDragHandlers(dot, pin);
        el.pinLayer.appendChild(dot);
      }

      // 2. Structured finding row (shows ALL views with view badge + B/W-safe code)
      const card = document.createElement("div");
      card.className = `finding-card${isSelected ? " is-selected" : ""}`;
      card.dataset.pinId = pin.id;

      const badge = document.createElement("button");
      badge.type = "button";
      badge.className = `finding-badge pin-${pin.category}`;
      badge.textContent = String(num);
      badge.addEventListener("click", () => {
        selectedPinId = pin.id;
        if (state.activeView !== pin.view) {
          state.activeView = pin.view;
          renderAll();
        } else {
          renderPinsAndFindings();
        }
      });

      const body = document.createElement("div");
      const top = document.createElement("div");
      top.className = "finding-top";

      const viewTag = document.createElement("span");
      viewTag.className = "phase-tag";
      viewTag.textContent = `${viewDisplayName(pin.view)} · ${CAT_CODE[pin.category]}`;

      const sel = document.createElement("select");
      sel.className = "finding-cat-select";
      CATEGORIES.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = `[${CAT_CODE[c]}] ${t("cat_" + c)}`;
        if (c === pin.category) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", () => {
        pin.category = sel.value;
        persistState();
        renderPinsAndFindings();
      });

      const pTag = document.createElement("span");
      pTag.className = `phase-tag${isNewLater ? " phase-tag-new" : ""}`;
      const cpLabel = pinCp ? `#${pinCpIdx + 1} ${t("cp_short_" + pinCp.type)}` : t("tag_incoming");
      pTag.textContent = isNewLater ? `${t("cp_new_marker")} · ${cpLabel}` : cpLabel;

      const coord = document.createElement("span");
      coord.className = "hint mono";
      coord.textContent = `(${pin.x.toFixed(1)}%, ${pin.y.toFixed(1)}%)`;

      top.append(viewTag, sel, pTag, coord);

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
        schedulePersist();
      });

      body.append(top, noteInput);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "finding-del no-print";
      delBtn.setAttribute("aria-label", "Remove finding");
      delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        pinHistoryStack.push(JSON.parse(JSON.stringify(state.pins)));
        if (pinHistoryStack.length > 20) pinHistoryStack.shift();
        state.pins = state.pins.filter((p) => p.id !== pin.id);
        if (selectedPinId === pin.id) selectedPinId = null;
        persistState();
        renderFormFields();
        renderPinsAndFindings();
      });

      card.append(badge, body, delBtn);
      el.findingsList.appendChild(card);
    });

    renderPrintPhotos();
  }

  function syncSelectionHighlight() {
    el.pinLayer.querySelectorAll(".pin").forEach((n) => {
      n.classList.toggle("is-selected", n.dataset.pinId === selectedPinId);
    });
    el.findingsList.querySelectorAll(".finding-card").forEach((n) => {
      n.classList.toggle("is-selected", n.dataset.pinId === selectedPinId);
    });
  }

  // --- Photo Pin Placement & Drag (with 8px touch jitter guard) ---
  let dragPinState = null;

  function attachPinDragHandlers(dotEl, pin) {
    dotEl.addEventListener("pointerdown", (ev) => {
      ev.stopPropagation();
      selectedPinId = pin.id;
      syncSelectionHighlight();
      const rect = el.artworkImg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dotEl.setPointerCapture(ev.pointerId);
      dragPinState = {
        pin,
        dotEl,
        rect,
        startX: ev.clientX,
        startY: ev.clientY,
        moved: false
      };
    });

    dotEl.addEventListener("pointermove", (ev) => {
      if (!dragPinState || dragPinState.pin.id !== pin.id) return;
      const dx = Math.abs(ev.clientX - dragPinState.startX);
      const dy = Math.abs(ev.clientY - dragPinState.startY);
      if (!dragPinState.moved && dx < 6 && dy < 6) return;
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
    if (!state.photos[state.activeView]) return;
    const rect = el.artworkImg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = clamp(((ev.clientX - rect.left) / rect.width) * 100, 1, 99);
    const y = clamp(((ev.clientY - rect.top) / rect.height) * 100, 1, 99);
    pinHistoryStack.push(JSON.parse(JSON.stringify(state.pins)));
    if (pinHistoryStack.length > 20) pinHistoryStack.shift();
    const activeCpNow = getActiveCheckpoint();
    const newPin = {
      id: `pin_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      view: state.activeView,
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      category: state.activeCategory,
      phase: state.phase,
      checkpointId: activeCpNow ? activeCpNow.id : "cp_1",
      note: ""
    };
    state.pins.push(newPin);
    selectedPinId = newPin.id;
    persistState();
    renderFormFields();
    renderPinsAndFindings();

    const row = el.findingsList.querySelector(`.finding-card[data-pin-id="${newPin.id}"] .finding-note-input`);
    if (row) row.focus();
  });

  // --- Client-side photo compression (respects modern browser EXIF orientation via createImageBitmap when available) ---
  async function compressPhotoFile(file) {
    const maxEdge = 1500;
    if (typeof window.createImageBitmap === "function") {
      try {
        const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
        let w = bmp.width;
        let h = bmp.height;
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
        ctx.drawImage(bmp, 0, 0, w, h);
        bmp.close();
        return canvas.toDataURL("image/jpeg", 0.80);
      } catch (_) {
        // Fallback below
      }
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("read error"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("decode error"));
        img.onload = () => {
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
          resolve(canvas.toDataURL("image/jpeg", 0.80));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handlePhotoFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f && f.type && f.type.startsWith("image/"));
    if (!files.length) return;
    try {
      let loaded = 0;
      for (let i = 0; i < files.length; i++) {
        const dataUrl = await compressPhotoFile(files[i]);
        let targetViewId = state.activeView;
        if (i > 0) {
          // Put additional selected photos into the next empty view, or create a new Detail view automatically
          const allViews = getAllViews();
          const nextEmpty = allViews.find((v) => v.id !== state.activeView && !state.photos[v.id]);
          if (nextEmpty) {
            targetViewId = nextEmpty.id;
          } else if (allViews.length < MAX_TOTAL_VIEWS) {
            const nextNum = (state.customViews || []).length + 2;
            const newId = `view_${Date.now().toString(36)}_${i}`;
            state.customViews = state.customViews || [];
            state.customViews.push({ id: newId, label: `Detail ${nextNum}` });
            targetViewId = newId;
          } else {
            break;
          }
        }
        state.photos[targetViewId] = dataUrl;
        loaded++;
      }
      await persistState();
      renderAll();
      showToast(loaded > 1 ? `${loaded} ${t("toast_photos_loaded_multi")}` : t("toast_photo_loaded"));
    } catch (_) {
      showToast("Error loading image");
    }
  }

  el.inputPhoto.addEventListener("change", async (ev) => {
    const files = ev.target.files;
    await handlePhotoFiles(files);
    ev.target.value = "";
  });

  // Drag & Drop 1 or multiple photos directly onto the photo stage
  el.photoStage.addEventListener("dragover", (ev) => {
    ev.preventDefault();
    el.photoStage.classList.add("is-dragover");
  });
  el.photoStage.addEventListener("dragleave", () => {
    el.photoStage.classList.remove("is-dragover");
  });
  el.photoStage.addEventListener("drop", async (ev) => {
    ev.preventDefault();
    el.photoStage.classList.remove("is-dragover");
    if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files.length) {
      await handlePhotoFiles(ev.dataTransfer.files);
    }
  });

  el.btnRemovePhoto.addEventListener("click", () => {
    if (!state.photos[state.activeView]) return;
    const viewPins = state.pins.filter((p) => p.view === state.activeView);
    if (viewPins.length && !window.confirm(t("confirm_remove_photo"))) return;
    state.photos[state.activeView] = "";
    state.pins = state.pins.filter((p) => p.view !== state.activeView);
    persistState();
    renderAll();
  });

  // --- HiDPI Signature Pads + Print-Safe <img> Mirrors (fixes blank <canvas> in Firefox/Safari PDF print!) ---
  function initSignatureCanvasSize(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = Math.max(280, Math.round(canvas.clientWidth || 360));
    const h = Math.max(84, Math.round(canvas.clientHeight || 92));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    return dpr;
  }

  function syncSignaturePrintMirrors() {
    [
      ["registrar", el.sigPrintRegistrar],
      ["handler", el.sigPrintHandler]
    ].forEach(([key, imgEl]) => {
      const src = state.signatures[key] || "";
      if (src) {
        imgEl.src = src;
        imgEl.hidden = false;
      } else {
        imgEl.removeAttribute("src");
        imgEl.hidden = true;
      }
    });
  }

  function setupSignaturePad(canvas, key) {
    initSignatureCanvasSize(canvas);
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
      ctx.lineWidth = Math.max(2.0, (window.devicePixelRatio || 1) * 1.6);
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
      syncSignaturePrintMirrors();
      persistState();
    };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
  }

  function redrawSignatures() {
    syncSignaturePrintMirrors();
    [["registrar", el.sigRegistrar], ["handler", el.sigHandler]].forEach(([key, canvas]) => {
      initSignatureCanvasSize(canvas);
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
      schedulePersist();
    });
  });

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.getAttribute("data-lang");
      persistState();
      renderAll();
    });
  });

  if (el.btnSealNextCp) {
    el.btnSealNextCp.addEventListener("click", () => {
      sealAndAddNextCheckpoint();
    });
  }
  if (el.btnUnsealCp) {
    el.btnUnsealCp.addEventListener("click", async () => {
      const cp = getActiveCheckpoint();
      if (!cp || !cp.sealedDigest) return;
      if (!window.confirm(t("confirm_unseal_cp"))) return;
      cp.sealedDigest = "";
      cp.sealedAt = "";
      await persistState();
      renderAll();
      showToast(t("toast_cp_unsealed"));
    });
  }
  if (el.cpType) {
    el.cpType.addEventListener("change", () => {
      const cp = getActiveCheckpoint();
      if (!cp || cp.sealedDigest) return;
      cp.type = CHECKPOINT_TYPES.includes(el.cpType.value) ? el.cpType.value : "incoming";
      state.phase = checkpointPhaseCompat(cp.type);
      persistState();
      renderAll();
    });
  }
  if (el.cpDate) {
    el.cpDate.addEventListener("input", () => {
      const cp = getActiveCheckpoint();
      if (!cp || cp.sealedDigest) return;
      cp.date = el.cpDate.value;
      schedulePersist();
      renderCheckpoints();
    });
  }
  if (el.cpLocation) {
    el.cpLocation.addEventListener("input", () => {
      const cp = getActiveCheckpoint();
      if (!cp || cp.sealedDigest) return;
      cp.location = el.cpLocation.value.slice(0, 100);
      schedulePersist();
      renderCheckpoints();
    });
  }
  if (el.cpCustody) {
    el.cpCustody.addEventListener("input", () => {
      const cp = getActiveCheckpoint();
      if (!cp || cp.sealedDigest) return;
      cp.custody = el.cpCustody.value.slice(0, 100);
      schedulePersist();
      renderCheckpoints();
    });
  }

  document.querySelectorAll("[data-overall]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.overallCondition = btn.getAttribute("data-overall");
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

  el.formAddCheck.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const label = (el.inputNewCheck.value || "").trim().slice(0, 120);
    if (!label) return;
    state.customChecks.push({
      id: `cust_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      label,
      status: "ok"
    });
    el.inputNewCheck.value = "";
    persistState();
    renderTriStateChecklist();
  });

  el.btnUndoPin.addEventListener("click", () => {
    if (!pinHistoryStack.length) return;
    state.pins = pinHistoryStack.pop();
    selectedPinId = null;
    persistState();
    renderFormFields();
    renderPinsAndFindings();
  });

  if (el.btnCases) {
    el.btnCases.addEventListener("click", () => toggleCasesDrawer());
  }
  if (el.btnCasesClose) {
    el.btnCasesClose.addEventListener("click", () => toggleCasesDrawer(false));
  }
  if (el.inputCasesFilter) {
    el.inputCasesFilter.addEventListener("input", () => {
      casesFilterQuery = el.inputCasesFilter.value || "";
      renderCasesList();
    });
  }
  async function createAndOpenBlankCase() {
    casesMap.set(state.reportId, state);
    await saveCaseToIdb(state).catch(() => {});
    state = createBlankState(state.lang);
    casesMap.set(state.reportId, state);
    selectedPinId = null;
    lastImportedDigest = null;
    pinHistoryStack = [];
    await persistState();
    renderAll();
    toggleCasesDrawer(false);
    showToast(t("toast_case_created"));
  }
  if (el.btnCasesNew) {
    el.btnCasesNew.addEventListener("click", () => createAndOpenBlankCase());
  }
  if (el.btnCasesExportAll) {
    el.btnCasesExportAll.addEventListener("click", () => {
      const records = Array.from(casesMap.values());
      const bundle = {
        schemaVersion: BUNDLE_SCHEMA_VERSION,
        exportedAt: new Date().toISOString(),
        count: records.length,
        records
      };
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `condition-reports-bundle_${todayIso()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(t("toast_bundle_exported"));
    });
  }

  document.getElementById("btn-demo").addEventListener("click", async () => {
    casesMap.set(state.reportId, state);
    await saveCaseToIdb(state).catch(() => {});
    state = createDemoState(state.lang);
    casesMap.set(state.reportId, state);
    selectedPinId = null;
    lastImportedDigest = null;
    pinHistoryStack = [];
    await persistState();
    renderAll();
    showToast(t("toast_demo_loaded"));
  });

  document.getElementById("btn-new").addEventListener("click", () => {
    createAndOpenBlankCase();
  });

  document.getElementById("btn-clear-pins").addEventListener("click", () => {
    const viewPins = state.pins.filter((p) => p.view === state.activeView);
    if (!viewPins.length) return;
    if (!window.confirm(t("confirm_clear_pins"))) return;
    pinHistoryStack.push(JSON.parse(JSON.stringify(state.pins)));
    state.pins = state.pins.filter((p) => p.view !== state.activeView);
    selectedPinId = null;
    persistState();
    renderFormFields();
    renderPinsAndFindings();
  });

  document.getElementById("btn-export-json").addEventListener("click", async () => {
    const digest = await computeDigestHex(state);
    lastImportedDigest = digest;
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
    await updateDigestAndPrintHeader();
    showToast(t("toast_json_exported"));
  });

  el.inputImportJson.addEventListener("change", (ev) => {
    const file = ev.target.files && ev.target.files[0];
    ev.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        // Support multi-case bundle import (crp.bundle.v1)
        if (parsed && parsed.schemaVersion === BUNDLE_SCHEMA_VERSION && Array.isArray(parsed.records)) {
          let importedCount = 0;
          let anyBlocked = false;
          let lastRec = null;
          for (const rawRec of parsed.records) {
            const { state: normRec, blockedImg } = normalizeState(rawRec);
            if (!normRec) continue;
            if (blockedImg) anyBlocked = true;
            casesMap.set(normRec.reportId, normRec);
            await saveCaseToIdb(normRec).catch(() => {});
            lastRec = normRec;
            importedCount++;
          }
          if (!importedCount || !lastRec) throw new Error("empty bundle");
          state = lastRec;
          selectedPinId = null;
          lastImportedDigest = null;
          pinHistoryStack = [];
          await persistState();
          renderAll();
          showToast(anyBlocked ? t("toast_untrusted_img") : `${importedCount} ${t("toast_bundle_imported")}`);
          return;
        }
        const { state: normalized, blockedImg } = normalizeState(parsed);
        if (!normalized) throw new Error("invalid");
        state = normalized;
        casesMap.set(state.reportId, state);
        selectedPinId = null;
        pinHistoryStack = [];
        const expectedDigest = typeof parsed.integritySha256 === "string" ? parsed.integritySha256 : null;
        lastImportedDigest = expectedDigest;
        await persistState();
        renderAll();
        const actualDigest = await computeDigestHex(state);
        if (blockedImg) {
          showToast(t("toast_untrusted_img"));
        } else if (expectedDigest && expectedDigest !== actualDigest) {
          showToast(t("toast_json_tampered"));
        } else {
          showToast(t("toast_json_imported"));
        }
      } catch (_) {
        showToast(t("toast_json_invalid"));
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-print").addEventListener("click", async () => {
    syncSignaturePrintMirrors();
    renderPrintPhotos();
    await updateDigestAndPrintHeader();
    window.print();
  });

  function renderAll() {
    applyI18n();
    renderCasesList();
    renderFormFields();
    renderTriStateChecklist();
    renderPhoto();
    renderPinsAndFindings();
    redrawSignatures();
    updateDigestAndPrintHeader();
  }

  // Register offline PWA Service Worker (silent no-op on file://)
  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // Instant synchronous first paint (zero blank flash on load), then hydrate all local cases from IndexedDB
  const fallbackStored = loadFromLocalStorageFallback();
  if (fallbackStored) {
    const { state: normFb } = normalizeState(fallbackStored);
    if (normFb) {
      state = normFb;
      casesMap.clear();
      casesMap.set(state.reportId, state);
    }
  }
  renderAll();

  (async function hydrateFromIdb() {
    const { cases, activeId, legacy } = await loadAllCasesFromIdb();
    let loadedAny = false;
    if (cases.length) {
      casesMap.clear();
      cases.forEach((raw) => {
        const { state: norm } = normalizeState(raw);
        if (norm) casesMap.set(norm.reportId, norm);
      });
      if (casesMap.size) {
        state = (activeId && casesMap.get(activeId)) || Array.from(casesMap.values())[0];
        loadedAny = true;
      }
    } else if (legacy) {
      const { state: norm } = normalizeState(legacy);
      if (norm) {
        casesMap.clear();
        casesMap.set(norm.reportId, norm);
        state = norm;
        saveCaseToIdb(state).catch(() => {});
        loadedAny = true;
      }
    }
    if (loadedAny) renderAll();
  })();
})();
