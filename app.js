const MENU_ITEMS = [
  // LA CEAUN
  {
    id: "ceaun-gulas",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Gulaș Boieresc de Vită la Ceaun",
    desc: "Pulpă de vită Black Angus, cartofi aurii, ardei copt pe jar, chimen, boia afumată și găluște de casă, fiert domol 5 ore pe lemn de fag.",
    weight: "480g",
    method: "5h Foc de Fag",
    price: 58,
    featured: true
  },
  {
    id: "ceaun-mistret",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Tocăniță de Mistreț cu Hribi și Vin Roșu",
    desc: "Carne fragedă de mistreț, hribi de pădure, sos redus de Fetească Neagră, servită cu mămăliguță cremoasă la ceaun și brânză de burduf.",
    weight: "450g",
    method: "Ceaun Fontă",
    price: 69,
    featured: true
  },
  {
    id: "ceaun-fasole",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Fasole la Ceaun cu Afumătură și Cârnați",
    desc: "Fasole boabe mare, costiță afumată în casă, cârnați de porc ușor picanți și cimbru proaspăt, servită în pâine coaptă pe vatră.",
    weight: "520g",
    method: "Jar Viu",
    price: 46,
    featured: false
  },
  {
    id: "ceaun-saramura",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Saramură de Pui de Curte la Ceaun",
    desc: "Pui crescut lent, legume coapte pe jar, usturoi zdrobit, ardei iute, leuștean verde și mămăligă rumenită pe plită.",
    weight: "450g",
    method: "Foc Deschis",
    price: 49,
    featured: false
  },
  {
    id: "ceaun-iahnie-miel",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Tocană Haiducească de Miel",
    desc: "Spată de miel tăiată mare, roșii coapte, rozmarin, vin alb sec și ardei kapia copți direct pe cărbuni.",
    weight: "460g",
    method: "4h Foc Domol",
    price: 66,
    featured: false
  },

  // SMOKER LOW & SLOW
  {
    id: "smoker-brisket",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Brisket de Vită Afumat 14 Ore",
    desc: "Piept de vită Black Angus cu crustă groasă de piper negru măcinat și sare de mare, afumat la 115°C pe lemn de stejar până se topește.",
    weight: "300g",
    method: "14h Stejar",
    price: 84,
    featured: true
  },
  {
    id: "smoker-coaste",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Coaste de Porc St. Louis Glazurate",
    desc: "Coaste cărnoase afumate 6 ore la lemn de cireș, glazurate la final cu sos artizanal de bourbon, miere polifloră și muștar.",
    weight: "550g",
    method: "6h Lemn Cireș",
    price: 68,
    featured: true
  },
  {
    id: "smoker-pulled-pork",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Pulled Pork la Smoker & Chiflă Brioche",
    desc: "Ceafă de porc trasă fâșii după 12 ore de fum aromat, salată coleslaw crocantă, castraveți murați și sos BBQ de casă.",
    weight: "380g",
    method: "12h Fum Fag",
    price: 52,
    featured: false
  },
  {
    id: "smoker-pastrama",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Pastramă de Oaie Afumată la Cald",
    desc: "Pastramă maturată 72h în condimente și vin, afumată în smoker și trasă scurt pe jar, servită cu mămăligă și mujdei copt.",
    weight: "350g",
    method: "Smoker + Jar",
    price: 64,
    featured: false
  },
  {
    id: "smoker-platou",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Platoul „Focul cel Mare” (2-3 Persoane)",
    desc: "Brisket 14h, coaste St. Louis, pulled pork, cârnați afumați de casă, cartofi în jar, murături asortate și 3 sosuri artizanale.",
    weight: "1.4 kg",
    method: "Selecție Smoker",
    price: 185,
    featured: true
  },

  // CIOLANE DE PORC
  {
    id: "ciolan-clasic",
    category: "ciolan",
    categoryLabel: "Ciolane de Porc",
    name: "Ciolan Clasic de Porc Afumat și Rumenit",
    desc: "Ciolan întreg marinat 48h în saramură cu usturoi și ienibahar, afumat 6h la fag și rumenit pentru șorici crocant. Cu varză călită, hrean ras și muștar.",
    weight: "~1.1 kg",
    method: "48h + 6h Smoker",
    price: 78,
    featured: true
  },
  {
    id: "ciolan-bere",
    category: "ciolan",
    categoryLabel: "Ciolane de Porc",
    name: "Ciolan Glazurat cu Bere Neagră și Miere",
    desc: "Ciolan fraged, glazurat în ultimele 45 minute cu reducție de bere neagră stout, cimbru și miere de salcâm, cu piure de cartofi cu usturoi copt.",
    weight: "~950g",
    method: "Glazură Stout",
    price: 84,
    featured: true
  },
  {
    id: "ciolan-fasole",
    category: "ciolan",
    categoryLabel: "Ciolane de Porc",
    name: "Ciolan Haiducesc cu Fasole la Ceaun",
    desc: "Ciolan afumat la cald și tăiat felii groase, așezat peste fasole fiartă la ceaun cu ceapă roșie murată și ardei iute copt.",
    weight: "~1.2 kg",
    method: "Smoker + Ceaun",
    price: 82,
    featured: false
  },
  {
    id: "ciolan-iute",
    category: "ciolan",
    categoryLabel: "Ciolane de Porc",
    name: "Ciolan Picant „Jar Iute”",
    desc: "Crustă crocantă de boia afumată, fulgi de chili și piper, servit cu cartofi zdrobiți pe jar și sos răcoritor de iaurt cu verdețuri.",
    weight: "~1.0 kg",
    method: "Fum & Chili",
    price: 81,
    featured: false
  },

  // GARNITURI & SOSURI
  {
    id: "garn-cartofi",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Cartofi Copți în Jar cu Unt și Usturoi",
    desc: "Cartofi noi sparți, unși cu unt aromatizat cu verdeață și sare afumată.",
    weight: "250g",
    method: "Jar Viu",
    price: 19,
    featured: false
  },
  {
    id: "garn-varza",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Varză Călită Leneșă cu Afumătură",
    desc: "Varză murată tocată fin, călită lent cu cimbru, foi de dafin și boia dulce.",
    weight: "280g",
    method: "Ceaun",
    price: 22,
    featured: false
  },
  {
    id: "garn-mamaliga",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Mămăligă Cremă cu Brânză de Burduf",
    desc: "Mălai de moară fiert la ceaun cu unt și brânză veche de burduf în coajă de brad.",
    weight: "300g",
    method: "Ceaun",
    price: 21,
    featured: false
  },
  {
    id: "garn-muraturi",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Murături de Casă Asortate",
    desc: "Gogonele, castraveți în saramură, conopidă și varză roșie murată din cămara proprie.",
    weight: "250g",
    method: "Cămară Proprie",
    price: 18,
    featured: false
  },
  {
    id: "garn-sosuri",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Trio de Sosuri Artizanale",
    desc: "Sos BBQ Bourbon afumat, cremă de hrean cu smântână și mujdei de usturoi copt.",
    weight: "150g",
    method: "Rețetă Proprie",
    price: 15,
    featured: false
  },

  // BĂUTURI ARTIZANALE
  {
    id: "drink-amber",
    category: "bauturi",
    categoryLabel: "Băuturi Artizanale",
    name: "Bere Artizanală „Fum de Fag” (Amber Ale)",
    desc: "Bere nepasteurizată cu note caramelizate și final echilibrat de hamei, ideală lângă ciolan.",
    weight: "500ml",
    method: "Microberărie",
    price: 22,
    featured: false
  },
  {
    id: "drink-stout",
    category: "bauturi",
    categoryLabel: "Băuturi Artizanale",
    name: "Bere Neagră Artizanală Stout",
    desc: "Note intense de malț prăjit, cafea și ciocolată amăruie – partenerul perfect pentru brisket.",
    weight: "500ml",
    method: "Microberărie",
    price: 24,
    featured: false
  },
  {
    id: "drink-limonada",
    category: "bauturi",
    categoryLabel: "Băuturi Artizanale",
    name: "Limonadă cu Cătină, Miere și Rozmarin",
    desc: "Răcoritoare, ușor acrișoară, preparată zilnic cu lămâi proaspete și cătină presată la rece.",
    weight: "450ml",
    method: "Fără Zahăr Rafinat",
    price: 21,
    featured: false
  },
  {
    id: "drink-feteasca",
    category: "bauturi",
    categoryLabel: "Băuturi Artizanale",
    name: "Fetească Neagră Baricată (Pahar)",
    desc: "Vin roșu catifelat cu arome de prune afumate, piper negru și lemn de stejar.",
    weight: "150ml",
    method: "Dealu Mare",
    price: 26,
    featured: false
  }
];

const menuGrid = document.getElementById("menuGrid");
const filterTabs = document.querySelectorAll(".filter-tab");
const searchInput = document.getElementById("menuSearchInput");

const trayDrawer = document.getElementById("trayDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const openTrayBtn = document.getElementById("openTrayBtn");
const closeTrayBtn = document.getElementById("closeTrayBtn");
const trayItemsContainer = document.getElementById("trayItemsContainer");
const trayCountEl = document.getElementById("trayCount");
const trayTotalEl = document.getElementById("trayTotal");
const sendTrayToReserveBtn = document.getElementById("sendTrayToReserveBtn");
const clearTrayBtn = document.getElementById("clearTrayBtn");

const toastEl = document.getElementById("toast");
const siteHeader = document.getElementById("siteHeader");
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");
const reserveForm = document.getElementById("reserveForm");
const reserveConfirmation = document.getElementById("reserveConfirmation");
const reserveNotes = document.getElementById("reserveNotes");
const reserveDate = document.getElementById("reserveDate");

let activeCategory = "all";
let searchQuery = "";
let tray = [];

// Set default reservation date to today
if (reserveDate) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  reserveDate.value = `${yyyy}-${mm}-${dd}`;
  reserveDate.min = `${yyyy}-${mm}-${dd}`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function renderMenu() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const matchSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted); background: var(--bg-card); border-radius: var(--radius-md); border: 1px dashed var(--border-subtle);">
        Nu am găsit preparate pentru căutarea „${escapeHtml(searchQuery)}”. Încearcă „ciolan”, „brisket” sau „ceaun”.
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card ${item.featured ? "featured" : ""}">
        <div>
          <div class="menu-badges">
            <span class="badge">${item.categoryLabel}</span>
            <span class="badge badge-method">${item.method}</span>
            ${item.featured ? '<span class="badge badge-house">Recomandarea Casei</span>' : ""}
          </div>
          <div class="menu-card-top">
            <h3>${item.name}</h3>
            <span class="menu-price">${item.price} lei</span>
          </div>
          <p class="menu-desc">${item.desc}</p>
        </div>
        <div class="menu-card-bottom">
          <span class="menu-weight">Porție: ${item.weight}</span>
          <button class="add-btn" type="button" data-id="${item.id}">
            + Adaugă în selecție
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function setCategory(cat) {
  activeCategory = cat;
  filterTabs.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === cat);
  });
  renderMenu();
}

filterTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    setCategory(btn.dataset.category);
  });
});

// Quick filter buttons from the 3 Pillars section
document.querySelectorAll("[data-jump-category]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.jumpCategory;
    setCategory(cat);
    document.getElementById("meniu").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

menuGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  const item = MENU_ITEMS.find((m) => m.id === btn.dataset.id);
  if (!item) return;

  const existing = tray.find((t) => t.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    tray.push({ ...item, qty: 1 });
  }
  renderTray();
  showToast(`Adăugat: ${item.name}`);
});

function renderTray() {
  const totalCount = tray.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = tray.reduce((sum, item) => sum + item.price * item.qty, 0);

  trayCountEl.textContent = totalCount;
  trayTotalEl.textContent = `${totalPrice} lei`;

  if (tray.length === 0) {
    trayItemsContainer.innerHTML = `
      <div class="empty-tray">
        <p style="font-size: 1.05rem; color: var(--text-secondary); margin-bottom: 0.4rem;">Selecția ta este goală</p>
        <p style="font-size: 0.88rem;">Alege preparate la ceaun, din smoker sau ciolane de porc din meniu pentru a calcula nota sau a le precomanda la masă.</p>
      </div>
    `;
    return;
  }

  trayItemsContainer.innerHTML = `
    <div class="tray-items">
      ${tray
        .map(
          (item) => `
        <div class="tray-item">
          <div class="tray-item-info">
            <strong>${item.name}</strong>
            <span>${item.price} lei × ${item.qty} = ${item.price * item.qty} lei</span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" type="button" data-action="dec" data-id="${item.id}" aria-label="Scade cantitatea">−</button>
            <span class="font-mono" style="min-width: 18px; text-align: center;">${item.qty}</span>
            <button class="qty-btn" type="button" data-action="inc" data-id="${item.id}" aria-label="Crește cantitatea">+</button>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

trayItemsContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".qty-btn");
  if (!btn) return;
  const id = btn.dataset.id;
  const action = btn.dataset.action;
  const idx = tray.findIndex((i) => i.id === id);
  if (idx === -1) return;

  if (action === "inc") {
    tray[idx].qty += 1;
  } else if (action === "dec") {
    tray[idx].qty -= 1;
    if (tray[idx].qty <= 0) tray.splice(idx, 1);
  }
  renderTray();
});

function openDrawer() {
  trayDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
}

function closeDrawer() {
  trayDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
}

openTrayBtn.addEventListener("click", openDrawer);
closeTrayBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

clearTrayBtn.addEventListener("click", () => {
  tray = [];
  renderTray();
  showToast("Selecția a fost golită.");
});

sendTrayToReserveBtn.addEventListener("click", () => {
  if (tray.length === 0) {
    showToast("Adaugă cel puțin un preparat mai întâi.");
    return;
  }
  const summary = tray.map((i) => `${i.qty}× ${i.name}`).join(", ");
  const total = tray.reduce((s, i) => s + i.price * i.qty, 0);
  reserveNotes.value = `Precomandă preparate: ${summary} (Total estimat: ${total} lei).`;
  closeDrawer();
  document.getElementById("rezervare").scrollIntoView({ behavior: "smooth" });
  showToast("Selecția a fost atașată formularului de rezervare!");
});

// Header scroll effect
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 30);
});

// Mobile menu toggle
mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("mobile-open");
});

navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("mobile-open"));
});

// Reservation submission
reserveForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reserveName").value.trim();
  const guests = document.getElementById("reserveGuests").value;
  const date = document.getElementById("reserveDate").value;
  const time = document.getElementById("reserveTime").value;
  const zone = document.getElementById("reserveZone").value;

  reserveConfirmation.innerHTML = `
    <strong>Rezervare înregistrată pentru ${escapeHtml(name)}!</strong><br>
    Vă așteptăm pe <strong>${date}</strong> la ora <strong>${time}</strong> (${guests} persoane, zonă: ${escapeHtml(zone)}).
    Ceaunul și smoker-ul vor fi pregătite!
  `;
  reserveConfirmation.classList.add("visible");
  showToast("Rezervarea a fost confirmată!");
});

renderMenu();
renderTray();
