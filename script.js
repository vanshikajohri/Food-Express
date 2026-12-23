/**
 * FoodExpress – app logic (vanilla JavaScript)
 * Flow: state changes -> render() redraws the train, stage and ticket.
 */
(function () {
  "use strict";

  const DATA = window.FOOD_DATA;

  const STAGES = [
    { key: "meal", title: "Meal preference", hint: "What kind of meal are you in the mood for?", icon: "🍽️", color: "#c9481f" },
    { key: "cuisine", title: "Cuisine", hint: "Which kitchen should we stop at?", icon: "🌍", color: "#176b56" },
    { key: "food", title: "Food", hint: "Pick one dish to compare.", icon: "😋", color: "#8a5a00" },
    { key: "price", title: "Price comparison", hint: "Item price plus delivery, per platform.", icon: "₹", color: "#3d4f8c" }
  ];

  const SORTS = {
    food: [["name", "Name (A–Z)"], ["low", "Starting total: low to high"], ["high", "Starting total: high to low"]],
    price: [["total", "Lowest total first"], ["totalDesc", "Highest total first"], ["price", "Lowest item price"],
            ["delivery", "Lowest delivery charge"], ["platform", "Platform (A–Z)"]]
  };

  // The single source of truth
  const state = { step: 0, meal: null, cuisine: null, food: null, query: "", foodSort: "name", priceSort: "total" };

  const $ = (id) => document.getElementById(id);
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");

  /* ---------- Data helpers ---------- */
  const findById = (list, id) => list.find((entry) => entry.id === id);

  const matchingFoods = () =>
    DATA.foods.filter((f) => f.cuisine === state.cuisine && f.meals.includes(state.meal));

  /** Adds platform name and total. total is null when delivery is not listed. */
  const offersFor = (food) => food.offers.map((o) => ({
    ...o,
    name: DATA.platforms[o.platform],
    total: o.delivery === null ? null : o.price + o.delivery
  }));

  /** Lowest total among offers whose delivery charge is known. */
  const lowestTotal = (food) =>
    Math.min(...offersFor(food).filter((o) => o.total !== null).map((o) => o.total));

  /** Numeric sort that always places unknown (null) values last. */
  const compareKnown = (a, b, direction = 1) => {
    if (a === null || b === null) return (a === null) - (b === null);
    return (a - b) * direction;
  };

  /* ---------- Navigation and validation ---------- */
  /** Returns the first unfinished stage before `target`, or -1 if the way is clear. */
  const blockingStage = (target) =>
    STAGES.slice(0, target).findIndex((s) => !state[s.key]);

  function goTo(target) {
    const blocked = blockingStage(target);
    if (blocked !== -1) {
      showToast(`Please choose your ${STAGES[blocked].title.toLowerCase()} first.`);
      return;
    }
    if (target !== state.step) state.query = "";
    state.step = target;
    render();
    $("stageTitle").focus({ preventScroll: true });
    $("journey").scrollIntoView();
  }

  /** Saves a selection and clears any later choice that no longer fits. */
  function select(key, value) {
    state[key] = value;
    if (key !== "food" && state.food && !matchingFoods().some((f) => f.id === state.food)) {
      state.food = null;
    }
    render();
    // Keep keyboard focus on the chosen card after the redraw
    const card = $("stageBody").querySelector(`[data-id="${value}"]`);
    if (card) card.focus({ preventScroll: true });
  }

  function reset() {
    Object.assign(state, { step: 0, meal: null, cuisine: null, food: null, query: "", foodSort: "name", priceSort: "total" });
    render();
    showToast("Journey reset. Choose a meal preference.");
  }

  /* ---------- Rendering ---------- */
  function selectionLabel(index) {
    if (index === 0) return findById(DATA.mealTypes, state.meal)?.name;
    if (index === 1) return findById(DATA.cuisines, state.cuisine)?.name;
    if (index === 2) return findById(DATA.foods, state.food)?.name;
    return state.food ? "Ready to compare" : undefined;
  }

  function renderTrain() {
    const wheels = '<span class="wheel-row" aria-hidden="true"><i></i><i></i></span>';
    const engine = `<li class="engine" aria-hidden="true">
      <svg viewBox="0 0 90 90"><rect x="44" y="6" width="14" height="28" fill="#14213d"/>
      <rect x="4" y="30" width="66" height="44" rx="20" fill="#e4572e"/><rect x="58" y="14" width="30" height="62" rx="6" fill="#c73e1d"/>
      <rect x="64" y="24" width="18" height="18" rx="4" fill="#fff8ec"/><circle cx="12" cy="50" r="8" fill="#ffe58a"/>
      <path d="M2 88l16-16h12v16z" fill="#14213d"/></svg>${wheels}</li>`;

    $("train").innerHTML = engine + STAGES.map((stage, i) => {
      const locked = blockingStage(i) !== -1;
      const active = i === state.step;
      const done = i < 3 && state[stage.key];
      return `<li>
        <button type="button" class="coach ${locked ? "locked" : ""} ${active ? "active" : ""}"
                style="--coach:${stage.color}" data-step="${i}" ${active ? 'aria-current="step"' : ""}>
          <span class="windows" aria-hidden="true"><i>${stage.icon}</i><i>${done ? "✓" : ""}</i><i>${locked ? "🔒" : ""}</i></span>
          <b>Coach ${i + 1}</b>
          <small>${selectionLabel(i) || stage.title}</small>
        </button>${wheels}</li>`;
    }).join("");
  }

  function optionCards(list, key) {
    return `<div class="options">${list.map((o) => `
      <button type="button" class="option" data-key="${key}" data-id="${o.id}" aria-pressed="${state[key] === o.id}">
        <span aria-hidden="true">${o.icon}</span><b>${o.name}</b><small>${o.note}</small>
      </button>`).join("")}</div>`;
  }

  function foodCards() {
    const query = state.query.trim().toLowerCase();
    const foods = matchingFoods()
      .filter((f) => (f.name + " " + f.description).toLowerCase().includes(query))
      .sort((a, b) => {
        if (state.foodSort === "low") return lowestTotal(a) - lowestTotal(b);
        if (state.foodSort === "high") return lowestTotal(b) - lowestTotal(a);
        return a.name.localeCompare(b.name);
      });

    if (!foods.length) return '<p class="empty">No dish matches that search. Try another word.</p>';

    return `<div class="foods">${foods.map((f) => `
      <button type="button" class="food" data-key="food" data-id="${f.id}" aria-pressed="${state.food === f.id}">
        <img src="${f.image}" alt="Illustration of ${f.name}" width="400" height="300">
        <div><b>${f.name}</b><small>${f.description}</small><em>From ${rupees(lowestTotal(f))} delivered</em></div>
      </button>`).join("")}</div>`;
  }

  function priceTable() {
    const food = findById(DATA.foods, state.food);
    const all = offersFor(food);
    const best = lowestTotal(food);
    const winners = all.filter((o) => o.total === best);
    const query = state.query.trim().toLowerCase();

    const sorters = {
      total: (a, b) => compareKnown(a.total, b.total),
      totalDesc: (a, b) => compareKnown(a.total, b.total, -1),
      price: (a, b) => a.price - b.price,
      delivery: (a, b) => compareKnown(a.delivery, b.delivery),
      platform: (a, b) => a.name.localeCompare(b.name)
    };
    const rows = all.filter((o) => o.name.toLowerCase().includes(query)).sort(sorters[state.priceSort]);

    const table = rows.length ? `
      <table>
        <thead><tr><th>Platform</th><th>Food item</th><th>Price</th><th>Delivery</th><th>Est. total</th></tr></thead>
        <tbody>${rows.map((o) => {
          const cheapest = o.total === best;
          const delivery = o.delivery === null ? "Not listed" : o.delivery === 0 ? "Free" : rupees(o.delivery);
          const total = o.total === null ? `${rupees(o.price)} + delivery` : rupees(o.total);
          return `<tr class="${cheapest ? "cheapest" : ""}">
            <td data-label="Platform"><span><b>${o.name}</b>${cheapest ? '<span class="badge">Lowest</span>' : ""}</span></td>
            <td data-label="Food item">${food.name}</td>
            <td data-label="Price">${rupees(o.price)}</td>
            <td data-label="Delivery">${delivery}</td>
            <td data-label="Est. total"><b>${total}</b></td>
          </tr>`;
        }).join("")}</tbody>
      </table>` : '<p class="empty">No platform matches that search.</p>';

    return `
      <span class="sample-flag">⚠️ Sample data for demonstration. Not live prices.</span>
      <div class="best">
        <img src="${food.image}" alt="Illustration of ${food.name}">
        <div>
          <p>Lowest estimated total for ${food.name}</p>
          <strong>${rupees(best)}</strong>
          <p>on ${winners.map((o) => o.name).join(" and ")}</p>
        </div>
      </div>
      ${table}
      <p class="table-note">Offers with no listed delivery charge are not ranked as lowest, because their total is unknown. Taxes and fees are not included.</p>`;
  }

  /** Redraws only the result area, so the search box keeps focus while typing. */
  function renderBody() {
    const views = [
      () => optionCards(DATA.mealTypes, "meal"),
      () => optionCards(DATA.cuisines, "cuisine"),
      foodCards,
      priceTable
    ];
    $("stageBody").innerHTML = views[state.step]();
  }

  function renderToolbar() {
    const key = STAGES[state.step].key;
    const sorts = SORTS[key];
    $("toolbar").hidden = !sorts;
    if (!sorts) return;

    $("searchLabel").textContent = key === "food" ? "Search dishes" : "Search platforms";
    $("searchInput").value = state.query;
    $("sortSelect").innerHTML = sorts.map(([value, label]) => `<option value="${value}">${label}</option>`).join("");
    $("sortSelect").value = state[key + "Sort"];
  }

  function renderSummary() {
    const rows = ["Meal", "Cuisine", "Dish"].map((label, i) => [label, selectionLabel(i)]);
    const food = findById(DATA.foods, state.food);
    rows.push(["Best sample total", food ? rupees(lowestTotal(food)) : undefined]);
    $("summary").innerHTML = rows.map(([label, value]) =>
      `<dt>${label}</dt><dd class="${value ? "" : "pending"}">${value || "Not chosen yet"}</dd>`).join("");
  }

  function render() {
    const stage = STAGES[state.step];
    renderTrain();
    $("stageTitle").textContent = `Coach ${state.step + 1}: ${stage.title}`;
    $("stageHint").textContent = stage.hint;
    renderToolbar();
    // Restart the slide animation only when the stage changes
    const body = $("stageBody");
    if (body.dataset.step !== String(state.step)) {
      body.dataset.step = state.step;
      body.style.animation = "none";
      void body.offsetWidth;
      body.style.animation = "";
    }
    renderBody();
    renderSummary();

    $("progressFill").style.width = `${(state.step + 1) * 25}%`;
    $("progress").setAttribute("aria-valuenow", state.step + 1);
    $("progressLabel").textContent = `Stage ${state.step + 1} of 4 · ${stage.title}`;
    $("backBtn").disabled = state.step === 0;
    $("nextBtn").textContent = state.step === STAGES.length - 1 ? "New journey ↺" : "Next →";

    // Keep the active coach visible on narrow screens
    const wrap = $("train").parentElement;
    const coach = $("train").querySelector(".coach.active");
    wrap.scrollLeft = coach.parentElement.offsetLeft - (wrap.clientWidth - coach.offsetWidth) / 2;
  }

  /* ---------- Toast messages ---------- */
  let toastTimer;
  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ---------- Events ---------- */
  $("train").addEventListener("click", (e) => {
    const coach = e.target.closest(".coach");
    if (coach) goTo(Number(coach.dataset.step));
  });
  $("stageBody").addEventListener("click", (e) => {
    const card = e.target.closest("[data-key]");
    if (card) select(card.dataset.key, card.dataset.id);
  });
  $("backBtn").addEventListener("click", () => goTo(Math.max(0, state.step - 1)));
  $("nextBtn").addEventListener("click", () =>
    state.step === STAGES.length - 1 ? reset() : goTo(state.step + 1));
  $("resetBtn").addEventListener("click", reset);
  $("searchInput").addEventListener("input", (e) => { state.query = e.target.value; renderBody(); });
  $("sortSelect").addEventListener("change", (e) => {
    state[STAGES[state.step].key + "Sort"] = e.target.value;
    renderBody();
  });

  // Mobile menu
  const setMenu = (open) => {
    $("navLinks").classList.toggle("open", open);
    $("menuToggle").setAttribute("aria-expanded", open);
  };
  $("menuToggle").addEventListener("click", () => setMenu(!$("navLinks").classList.contains("open")));
  $("navLinks").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  $("year").textContent = new Date().getFullYear();
  render();
})();
