const cars = [
  {
    id: "skyline-r34",
    brand: "Nissan",
    model: "Skyline GT-R R34 V-Spec",
    year: 1999,
    mileage: 42000,
    price: 1290000,
    transmission: "Manual",
    fuel: "Gasolina",
    category: "Importado",
    color: "#d80f20",
    description: "Unidade rara com motor RB26DETT, tracao integral ATTESA, laudo cautelar aprovado, historico de manutencao e configuracao voltada para colecionadores.",
    specs: { motor: "2.6 biturbo", power: "327 cv", drive: "Integral", doors: "2 portas" }
  },
  {
    id: "supra-mk5",
    brand: "Toyota",
    model: "GR Supra 3.0 Premium",
    year: 2022,
    mileage: 11800,
    price: 539900,
    transmission: "Automático",
    fuel: "Gasolina",
    category: "Esportivo",
    color: "#ffffff",
    description: "Coupe moderno, seis cilindros em linha, interior premium, pacote de assistencias e preparacao original preservada.",
    specs: { motor: "3.0 turbo", power: "387 cv", drive: "Traseira", doors: "2 portas" }
  },
  {
    id: "mustang-gt",
    brand: "Ford",
    model: "Mustang GT Performance",
    year: 2021,
    mileage: 26300,
    price: 429900,
    transmission: "Automático",
    fuel: "Gasolina",
    category: "Seminovo",
    color: "#111216",
    description: "V8 aspirado, pacote performance, revisoes em concessionaria e pneus novos para entrega imediata.",
    specs: { motor: "5.0 V8", power: "466 cv", drive: "Traseira", doors: "2 portas" }
  },
  {
    id: "civic-type-r",
    brand: "Honda",
    model: "Civic Type R FL5",
    year: 2024,
    mileage: 3900,
    price: 489900,
    transmission: "Manual",
    fuel: "Gasolina",
    category: "Importado",
    color: "#e9edf2",
    description: "Hot hatch importado, cambio manual preciso, bancos concha, aerodinamica funcional e baixa quilometragem.",
    specs: { motor: "2.0 turbo", power: "319 cv", drive: "Dianteira", doors: "4 portas" }
  },
  {
    id: "porsche-718",
    brand: "Porsche",
    model: "718 Cayman S",
    year: 2020,
    mileage: 17700,
    price: 619900,
    transmission: "Automatizado",
    fuel: "Gasolina",
    category: "Esportivo",
    color: "#b60010",
    description: "Motor central, cambio PDK, pacote Sport Chrono, escape esportivo e acabamento interno em couro.",
    specs: { motor: "2.5 turbo", power: "350 cv", drive: "Traseira", doors: "2 portas" }
  },
  {
    id: "bmw-m3",
    brand: "BMW",
    model: "M3 Competition",
    year: 2023,
    mileage: 8400,
    price: 759900,
    transmission: "Automático",
    fuel: "Gasolina",
    category: "Seminovo",
    color: "#f7f7f7",
    description: "Sedan de alta performance, interior full Merino, assistentes de conducao, garantia vigente e revisoes carimbadas.",
    specs: { motor: "3.0 biturbo", power: "510 cv", drive: "Traseira", doors: "4 portas" }
  }
];

const state = {
  user: JSON.parse(localStorage.getItem("redline:user") || "null"),
  favorites: JSON.parse(localStorage.getItem("redline:favorites") || "[]"),
  history: JSON.parse(localStorage.getItem("redline:history") || "[]")
};

const money = value => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const km = value => `${value.toLocaleString("pt-BR")} km`;

const els = {
  carsGrid: document.querySelector("#carsGrid"),
  detail: document.querySelector("#detalhes"),
  detailContent: document.querySelector("#detailContent"),
  authModal: document.querySelector("#authModal"),
  nav: document.querySelector(".nav-links")
};

function carBackground(car, index = 0) {
  const angle = 135 + index * 18;
  return `linear-gradient(${angle}deg, ${car.color} 0%, rgba(0,0,0,.18) 38%, rgba(0,0,0,.08) 100%), url("assets/skyline-hero.png")`;
}

function renderBrands() {
  const select = document.querySelector("#brandFilter");
  [...new Set(cars.map(car => car.brand))].sort().forEach(brand => {
    const option = document.createElement("option");
    option.value = brand;
    option.textContent = brand;
    select.append(option);
  });
}

function filterCars() {
  const brand = document.querySelector("#brandFilter").value;
  const model = document.querySelector("#modelFilter").value.toLowerCase();
  const year = Number(document.querySelector("#yearFilter").value || 0);
  const price = Number(document.querySelector("#priceFilter").value || Infinity);
  const transmission = document.querySelector("#transmissionFilter").value;
  const category = document.querySelector("#categoryFilter").value;

  return cars.filter(car => {
    return (!brand || car.brand === brand)
      && (!model || `${car.brand} ${car.model}`.toLowerCase().includes(model))
      && (!year || car.year >= year)
      && car.price <= price
      && (!transmission || car.transmission === transmission)
      && (!category || car.category === category);
  });
}

function renderCars() {
  const filtered = filterCars();
  els.carsGrid.innerHTML = filtered.map((car, index) => `
    <article class="car-card reveal visible">
      <div class="car-image" style='--car-bg: ${carBackground(car, index)}'>
        <div class="car-badges">
          <span>${car.category}</span>
          <span>${car.year}</span>
        </div>
      </div>
      <div class="car-body">
        <div class="car-title-row">
          <div>
            <h3>${car.brand} ${car.model}</h3>
            <p class="price">${money(car.price)}</p>
          </div>
          <button class="favorite" type="button" aria-label="Favoritar ${car.model}" data-favorite="${car.id}">${state.favorites.includes(car.id) ? "♥" : "♡"}</button>
        </div>
        <div class="spec-list">
          <span>${km(car.mileage)}</span>
          <span>${car.transmission}</span>
          <span>${car.fuel}</span>
          <span>${car.category}</span>
        </div>
        <a class="btn primary" href="#detalhes/${car.id}">Ver detalhes</a>
      </div>
    </article>
  `).join("") || `<p>Nenhum veículo encontrado com esses filtros.</p>`;
}

function renderDetail(id) {
  const car = cars.find(item => item.id === id) || cars[0];
  addHistory(car.id);
  els.detail.classList.remove("hidden");
  document.querySelector("#carros").classList.add("hidden");
  els.detailContent.innerHTML = `
    <div class="detail-layout">
      <div class="gallery">
        <div style='background-image: ${carBackground(car, 1)}'></div>
        <div style='background-image: ${carBackground(car, 2)}'></div>
        <div style='background-image: ${carBackground(car, 3)}'></div>
      </div>
      <aside class="detail-panel">
        <p class="eyebrow">${car.category}</p>
        <h2>${car.brand} ${car.model}</h2>
        <p>${car.description}</p>
        <p class="price">${money(car.price)}</p>
        <div class="tech-list">
          <div><span>Ano</span><strong>${car.year}</strong></div>
          <div><span>Quilometragem</span><strong>${km(car.mileage)}</strong></div>
          <div><span>Câmbio</span><strong>${car.transmission}</strong></div>
          <div><span>Combustível</span><strong>${car.fuel}</strong></div>
          <div><span>Motor</span><strong>${car.specs.motor}</strong></div>
          <div><span>Potência</span><strong>${car.specs.power}</strong></div>
          <div><span>Tração</span><strong>${car.specs.drive}</strong></div>
          <div><span>Portas</span><strong>${car.specs.doors}</strong></div>
        </div>
        <div class="detail-actions">
          <a class="btn primary" target="_blank" rel="noopener" href="https://wa.me/551140028922?text=Tenho%20interesse%20no%20${encodeURIComponent(car.brand + " " + car.model)}">Contato via WhatsApp</a>
          <a class="btn ghost" href="#financiamento" data-finance="${car.price}">Simular financiamento</a>
          <button class="btn ghost" type="button" data-favorite="${car.id}">${state.favorites.includes(car.id) ? "Remover favorito" : "Favoritar"}</button>
        </div>
      </aside>
    </div>
  `;
  window.scrollTo({ top: els.detail.offsetTop - 72, behavior: "smooth" });
  renderProfile();
}

function toggleFavorite(id) {
  if (!state.user) {
    openLogin();
    return;
  }
  state.favorites = state.favorites.includes(id)
    ? state.favorites.filter(item => item !== id)
    : [...state.favorites, id];
  localStorage.setItem("redline:favorites", JSON.stringify(state.favorites));
  renderCars();
  renderProfile();
  if (location.hash.startsWith("#detalhes/")) renderDetail(id);
}

function addHistory(id) {
  state.history = [id, ...state.history.filter(item => item !== id)].slice(0, 6);
  localStorage.setItem("redline:history", JSON.stringify(state.history));
}

function renderProfile() {
  document.querySelector("#profileName").textContent = state.user?.name || "Visitante";
  document.querySelector("#profileEmail").textContent = state.user?.email || "Faça login para acessar sua área.";
  const list = ids => ids.map(id => cars.find(car => car.id === id)).filter(Boolean)
    .map(car => `<span><strong>${car.brand} ${car.model}</strong><em>${money(car.price)}</em></span>`).join("") || "<p>Nada por aqui ainda.</p>";
  document.querySelector("#favoritesList").innerHTML = list(state.favorites);
  document.querySelector("#historyList").innerHTML = list(state.history);
  document.querySelector("#perfil").classList.toggle("hidden", !state.user);
}

function openLogin() {
  if (typeof els.authModal.showModal === "function") els.authModal.showModal();
}

function calculateFinance(price, down, months) {
  const financed = Math.max(price - down, 0);
  const monthlyRate = 0.0175;
  const payment = financed * (monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
  return payment || 0;
}

function handleHash() {
  if (location.hash.startsWith("#detalhes/")) {
    renderDetail(location.hash.split("/")[1]);
  } else {
    els.detail.classList.add("hidden");
    document.querySelector("#carros").classList.remove("hidden");
  }
  els.nav.classList.remove("open");
}

document.querySelector(".theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("redline:theme", document.body.classList.contains("dark") ? "dark" : "light");
});

document.querySelector(".menu-toggle").addEventListener("click", event => {
  const open = els.nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("[data-open-login]").forEach(button => button.addEventListener("click", openLogin));
document.querySelector("[data-close-login]").addEventListener("click", () => els.authModal.close());

document.querySelectorAll("[data-auth-tab]").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll("[data-auth-tab]").forEach(item => item.classList.toggle("active", item === tab));
    document.querySelector("#loginForm").classList.toggle("hidden", tab.dataset.authTab !== "login");
    document.querySelector("#signupForm").classList.toggle("hidden", tab.dataset.authTab !== "signup");
  });
});

document.querySelector("#loginForm").addEventListener("submit", event => {
  event.preventDefault();
  state.user = {
    name: localStorage.getItem("redline:name") || "Cliente Redline",
    email: document.querySelector("#loginEmail").value
  };
  localStorage.setItem("redline:user", JSON.stringify(state.user));
  els.authModal.close();
  location.hash = "#perfil";
  renderProfile();
});

document.querySelector("#signupForm").addEventListener("submit", event => {
  event.preventDefault();
  state.user = {
    name: document.querySelector("#signupName").value,
    email: document.querySelector("#signupEmail").value
  };
  localStorage.setItem("redline:name", state.user.name);
  localStorage.setItem("redline:user", JSON.stringify(state.user));
  els.authModal.close();
  location.hash = "#perfil";
  renderProfile();
});

document.querySelector(".forgot").addEventListener("click", () => {
  alert("Enviamos as instruções de recuperação para o e-mail informado.");
});

document.querySelector("#logoutButton").addEventListener("click", () => {
  state.user = null;
  localStorage.removeItem("redline:user");
  renderProfile();
  location.hash = "#inicio";
});

document.querySelector("#filters").addEventListener("input", renderCars);
document.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) toggleFavorite(favorite.dataset.favorite);
  const finance = event.target.closest("[data-finance]");
  if (finance) document.querySelector("#financePrice").value = finance.dataset.finance;
});

document.querySelector("#backToCars").addEventListener("click", () => {
  location.hash = "#carros";
});

document.querySelector("#financeForm").addEventListener("submit", event => {
  event.preventDefault();
  const price = Number(document.querySelector("#financePrice").value);
  const down = Number(document.querySelector("#financeDown").value);
  const months = Number(document.querySelector("#financeMonths").value);
  document.querySelector("#financeResult").textContent = `Parcela estimada: ${money(calculateFinance(price, down, months))}`;
});

document.querySelector(".contact-form").addEventListener("submit", event => {
  event.preventDefault();
  alert("Mensagem enviada. Um consultor entrará em contato em breve.");
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(item => observer.observe(item));

if (localStorage.getItem("redline:theme") === "dark") document.body.classList.add("dark");
renderBrands();
renderCars();
renderProfile();
handleHash();
window.addEventListener("hashchange", handleHash);
