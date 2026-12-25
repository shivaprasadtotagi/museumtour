/* ==========================================================================
   THE ZOOLOGICAL MUSEUM — CATALOGUE INTERFACE
   ========================================================================== */

(function () {
  "use strict";

  const data = window.MUSEUM_DATA;
  const plates = window.MUSEUM_PLATES;
  const { groups, shelves, preparations, specimens } = data;

  const $ = (sel) => document.querySelector(sel);
  const esc = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));

  const state = {
    group: "all",
    query: "",
    letter: "all",
    view: "plaques",
    visible: specimens.slice(),
    modalIndex: -1
  };

  /* ---------------------------- Hero & stats ---------------------------- */
  function initHero() {
    const stats = [
      [specimens.length, "Catalogued Names"],
      [groups.length, "Taxonomic Divisions"],
      [shelves.length, "Cabinet Shelves"],
      [preparations.length, "Anatomical Jars"]
    ];
    $("#stats").innerHTML = stats
      .map(
        ([value, label]) =>
          `<div class="stats__item"><span class="stats__value">${value}</span><span class="stats__label">${label}</span></div>`
      )
      .join("");

    document.querySelectorAll("[data-plate]").forEach((el) => {
      el.innerHTML = plates.get(el.dataset.plate);
    });
  }

  /* ------------------------- Featured cabinets -------------------------- */
  function initCabinets() {
    const featured = [
      { title: "Invertebrate Cabinets", group: "porifera", plate: "sponge", extra: ["cnidaria", "annelida", "platyhelminthes", "nematoda", "onychophora"], caption: "Sponges, Coelenterates & Worms" },
      { title: "The Shell Drawers", group: "gastropoda", plate: "shell", extra: ["bivalvia", "cephalopoda", "amphineura"], caption: "Gastropods, Bivalves & Cephalopods" },
      { title: "The Fish Cabinet", group: "pisces", plate: "fish", extra: [], caption: "Fishes, Rays & Marine Jars" },
      { title: "Vertebrate Gallery", group: "reptilia", plate: "reptile", extra: ["amphibia", "aves", "mammalia"], caption: "Amphibians, Reptiles, Birds & Mammals" }
    ];

    $("#featured-cabinets").innerHTML = featured
      .map((c) => {
        const ids = [c.group, ...c.extra];
        const count = specimens.filter((s) => ids.includes(s.groupId)).length;
        return `<button type="button" class="cabinet-card" data-cabinet="${ids.join(",")}">
          <span class="cabinet-card__plate">${plates.get(c.plate)}</span>
          <span>
            <span class="cabinet-card__title">${esc(c.title)}</span>
            <span class="cabinet-card__meta">${esc(c.caption)} · ${count} names</span>
          </span>
        </button>`;
      })
      .join("");

    $("#featured-cabinets").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cabinet]");
      if (!btn) return;
      const ids = btn.dataset.cabinet.split(",");
      state.group = ids[0];
      state.letter = "all";
      state.query = "";
      $("#specimen-search").value = "";
      /* Multi-group cabinet selection via a temporary filter */
      state.cabinetGroups = ids.length > 1 ? ids : null;
      renderGroups();
      render();
      $("#catalogue").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ------------------------- Taxonomy sidebar --------------------------- */
  function initGroups() {
    $("#group-list").innerHTML = groups
      .map(
        (g) => `<li>
          <button type="button" class="group-btn" data-group="${g.id}">
            <span class="group-btn__num">${g.numeral}.</span>
            <span class="group-btn__name">${esc(g.title)}</span>
            <span class="group-btn__count">${g.items.length}</span>
          </button>
        </li>`
      )
      .join("");

    $("#group-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-group]");
      if (!btn) return;
      const id = btn.dataset.group;
      state.group = state.group === id && !state.cabinetGroups ? "all" : id;
      state.cabinetGroups = null;
      state.letter = "all";
      renderGroups();
      render();
    });

    $("#reset-groups").addEventListener("click", () => {
      state.group = "all";
      state.cabinetGroups = null;
      state.letter = "all";
      state.query = "";
      $("#specimen-search").value = "";
      renderGroups();
      render();
    });
  }

  function renderGroups() {
    const active = state.cabinetGroups ? state.cabinetGroups[0] : state.group;
    document.querySelectorAll(".group-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.group === active);
    });
    $("#reset-groups").hidden = state.group === "all" && !state.cabinetGroups && !state.query && state.letter === "all";
  }

  /* --------------------------- Controls -------------------------------- */
  function initControls() {
    $("#specimen-search").addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      state.letter = "all";
      renderGroups();
      render();
    });

    document.querySelectorAll(".view-toggle__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        document.querySelectorAll(".view-toggle__btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        render();
      });
    });

    $("#alpha-index").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-letter]");
      if (!btn || btn.disabled) return;
      state.letter = btn.dataset.letter;
      render();
    });

    $("#print-catalogue").addEventListener("click", () => window.print());
  }

  function basePool() {
    return specimens.filter((s) => {
      if (state.cabinetGroups) return state.cabinetGroups.includes(s.groupId);
      if (state.group !== "all" && s.groupId !== state.group) return false;
      if (state.query) {
        const hay = (s.name + " " + s.groupTitle + " " + s.note + " " + s.shelfRefs.join(" ")).toLowerCase();
        if (!hay.includes(state.query.toLowerCase())) return false;
      }
      return true;
    });
  }

  function renderAlpha(pool) {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("");
    const available = new Set(
      pool.map((s) => {
        const ch = s.name.charAt(0).toUpperCase();
        return /[A-Z]/.test(ch) ? ch : "#";
      })
    );
    $("#alpha-index").innerHTML = letters
      .map(
        (l) => `<button type="button" class="alpha-btn${state.letter === l ? " is-active" : ""}"
          data-letter="${l}" ${available.has(l) ? "" : "disabled"}>${l}</button>`
      )
      .join("");
  }

  /* --------------------------- Results --------------------------------- */
  function render() {
    const pool = basePool();
    renderAlpha(pool);

    let list = pool;
    if (state.letter !== "all") {
      list = pool.filter((s) => {
        const ch = s.name.charAt(0).toUpperCase();
        const l = /[A-Z]/.test(ch) ? ch : "#";
        return l === state.letter;
      });
    }
    state.visible = list;

    const groupLabel = state.cabinetGroups
      ? "Selected Cabinets"
      : state.group === "all"
      ? "All Divisions"
      : groups.find((g) => g.id === state.group).title;

    $("#result-count").textContent = `${list.length} of ${specimens.length} names · ${groupLabel}`;

    const container = $("#catalogue-results");
    if (!list.length) {
      container.className = "results";
      container.innerHTML = `<div class="results__empty"><span>❦</span>No specimens match this entry in the catalogue.<br>Try another name or clear the filters.</div>`;
      return;
    }

    if (state.view === "plaques") {
      container.className = "results results--plaques";
      container.innerHTML = list
        .map(
          (s, i) => `<button type="button" class="specimen-plaque" data-index="${i}">
            <span class="specimen-plaque__accession">${s.accession}</span>
            <span class="specimen-plaque__name">${esc(s.name)}</span>
            <span class="specimen-plaque__group">${esc(s.groupTitle)}</span>
            ${s.shelfRefs.length ? `<span class="specimen-plaque__badge">Recorded upon the shelves</span>` : ""}
          </button>`
        )
        .join("");
    } else {
      container.className = "results results--ledger";
      container.innerHTML =
        `<div class="ledger-head"><span>Accession</span><span>Specimen Name</span><span>Division</span><span>Shelf Register</span></div>` +
        list
          .map(
            (s, i) => `<button type="button" class="ledger-row" data-index="${i}">
              <span class="ledger-row__acc">${s.accession}</span>
              <span class="ledger-row__name">${esc(s.name)}</span>
              <span class="ledger-row__group">${esc(s.groupTitle)}</span>
              <span class="ledger-row__shelf">${esc(s.shelfRefs[0] ? s.shelfRefs[0] : "—")}</span>
            </button>`
          )
          .join("");
    }
  }

  $("#catalogue-results").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-index]");
    if (!btn) return;
    openModal(Number(btn.dataset.index));
  });

  /* --------------------------- Specimen modal -------------------------- */
  const modal = $("#specimen-modal");

  function openModal(index) {
    const list = state.visible;
    if (!list.length) return;
    state.modalIndex = Math.max(0, Math.min(index, list.length - 1));
    const s = list[state.modalIndex];
    const group = groups.find((g) => g.id === s.groupId);

    $("#modal-plate").innerHTML = plates.get(s.plate);
    $("#modal-accession").textContent = `Accession No. ${s.accession} · Division ${group.numeral}`;
    $("#modal-name").textContent = s.name;
    $("#modal-group").textContent = group.title;

    const facts = [];
    facts.push(["Taxonomic Division", `${group.title} — ${group.heading}`]);
    facts.push(["Catalogue Description", group.description]);
    if (s.shelfRefs.length) {
      facts.push(["Shelf Register", s.shelfRefs.join(" · ")]);
    } else {
      facts.push(["Shelf Register", "Not numbered in the shelf-by-shelf jar inventory."]);
    }
    if (s.note) facts.push(["Label Note", s.note]);

    $("#modal-facts").innerHTML = facts
      .map(
        ([dt, dd]) => `<div class="modal__fact"><dt>${esc(dt)}</dt><dd>${esc(dd)}</dd></div>`
      )
      .join("");

    $("#modal-prev").disabled = state.modalIndex === 0;
    $("#modal-next").disabled = state.modalIndex === list.length - 1;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  $("#modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") openModal(state.modalIndex - 1);
    if (e.key === "ArrowRight") openModal(state.modalIndex + 1);
  });
  $("#modal-prev").addEventListener("click", () => openModal(state.modalIndex - 1));
  $("#modal-next").addEventListener("click", () => openModal(state.modalIndex + 1));

  /* -------------------------- Shelf inventories ------------------------ */
  let activeShelf = shelves[0].id;

  function initShelves() {
    $("#shelf-tabs").innerHTML = shelves
      .map(
        (s) => `<button type="button" role="tab" class="shelf-tab${s.id === activeShelf ? " is-active" : ""}"
          data-shelf="${s.id}" aria-selected="${s.id === activeShelf}">Shelf ${s.numeral} · ${esc(s.title)}</button>`
      )
      .join("");

    $("#shelf-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-shelf]");
      if (!btn) return;
      activeShelf = btn.dataset.shelf;
      document.querySelectorAll(".shelf-tab").forEach((t) => {
        const on = t.dataset.shelf === activeShelf;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      renderShelf();
    });

    $("#shelf-panel").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-specimen]");
      if (!btn) return;
      const name = btn.dataset.specimen;
      const idx = state.visible.findIndex((s) => s.name.toLowerCase() === name.toLowerCase());
      if (idx >= 0) {
        openModal(idx);
      } else {
        /* Search the full catalogue for this jar label */
        const full = specimens.filter(
          (s) => s.name.toLowerCase() === name.toLowerCase() || s.name.toLowerCase().startsWith(name.toLowerCase())
        );
        if (full.length) {
          state.group = "all";
          state.cabinetGroups = null;
          state.query = "";
          state.letter = "all";
          $("#specimen-search").value = "";
          renderGroups();
          render();
          const i = state.visible.findIndex((s) => s.accession === full[0].accession);
          if (i >= 0) openModal(i);
        }
      }
    });

    renderShelf();
  }

  function renderShelf() {
    const shelf = shelves.find((s) => s.id === activeShelf);
    const linked = new Set(specimens.map((s) => s.name.toLowerCase()));
    $("#shelf-panel").innerHTML = `
      <div class="shelf-panel__head">
        <p class="shelf-panel__num">Shelf ${shelf.numeral} · Jar Register</p>
        <h3>${esc(shelf.title)}</h3>
        <p>${esc(shelf.subtitle)}</p>
      </div>
      <ol class="shelf-jars">
        ${shelf.items
          .map((label, i) => {
            const match = linked.has(label.toLowerCase());
            return `<li class="shelf-jar">
              <span class="shelf-jar__no">${i + 1}.</span>
              ${
                match
                  ? `<button type="button" class="link-btn" style="color:inherit;text-decoration:none;font-style:normal;font-family:var(--font-display);font-size:1.2rem;padding:0;text-align:left" data-specimen="${esc(label)}" title="View this specimen in the catalogue">${esc(label)}</button>`
                  : `<span class="shelf-jar__name">${esc(label)}</span>`
              }
            </li>`;
          })
          .join("")}
      </ol>
      <p class="shelf-panel__foot">${shelf.items.length} jars recorded · Transcription retains original spellings &amp; duplicates</p>
    `;
  }

  /* --------------------------- Preparations ---------------------------- */
  function initPreparations() {
    $("#prep-grid").innerHTML = preparations
      .map(
        (p) => `<article class="prep-card">
          <p class="prep-card__group">${esc(p.group)}</p>
          <h3 class="prep-card__name">${esc(p.name)}</h3>
          <p class="prep-card__note">${esc(p.note)}</p>
        </article>`
      )
      .join("");
  }

  /* ------------------------- Navigation state -------------------------- */
  function initNav() {
    const links = Array.from(document.querySelectorAll(".nav__link"));
    const sections = links.map((l) => $(l.getAttribute("href")));
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id));
          });
        },
        { rootMargin: "-20% 0px -65% 0px" }
      );
      sections.forEach((s) => s && obs.observe(s));
    }
  }

  /* ------------------------------ Boot --------------------------------- */
  initHero();
  initCabinets();
  initGroups();
  initControls();
  initShelves();
  initPreparations();
  initNav();
  renderGroups();
  render();
})();
