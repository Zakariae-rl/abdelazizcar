const fleet = [
  {
    name: "Lamborghini Huracan EVO",
    type: "Supercar",
    baseRate: 8900,
    available: true,
    nextAvailable: null,
    accent: "#f3b33d",
    accentDark: "#a66d10",
    description: "Un V10 spectaculaire pour les soirées à Marrakech, mariages et arrivées VIP.",
  },
  {
    name: "Ferrari F8 Tributo",
    type: "Supercar",
    baseRate: 9500,
    available: false,
    nextAvailable: "18 mai 2026",
    accent: "#e82932",
    accentDark: "#871018",
    description: "Une émotion de circuit avec une présence élégante pour les clients qui veulent se démarquer.",
  },
  {
    name: "Porsche 911 Turbo S",
    type: "Performance",
    baseRate: 6800,
    available: true,
    nextAvailable: null,
    accent: "#d8dbe2",
    accentDark: "#777f8f",
    description: "Rapide, raffinée et agréable pour les week-ends ou les voyages professionnels.",
  },
  {
    name: "Mercedes-AMG G 63",
    type: "VIP SUV",
    baseRate: 7200,
    available: false,
    nextAvailable: "15 mai 2026",
    accent: "#151b22",
    accentDark: "#050608",
    description: "Le SUV de luxe demandé quand l'arrivée doit imposer le respect.",
  },
  {
    name: "Range Rover Vogue",
    type: "Luxury SUV",
    baseRate: 4200,
    available: true,
    nextAvailable: null,
    accent: "#31513d",
    accentDark: "#16261b",
    description: "Confortable, spacieux et parfait pour les familles, hôtels et longs trajets au Maroc.",
  },
  {
    name: "Bentley Continental GT",
    type: "Grand Tourer",
    baseRate: 7600,
    available: true,
    nextAvailable: null,
    accent: "#133f57",
    accentDark: "#071b26",
    description: "Un grand tourer premium pour les clients qui veulent puissance discrète et statut.",
  },
  {
    name: "BMW M4 Competition",
    type: "Sport Coupe",
    baseRate: 3600,
    available: true,
    nextAvailable: null,
    accent: "#2f61d4",
    accentDark: "#14306e",
    description: "Design agressif et confort quotidien avec l'énergie d'une vraie voiture M.",
  },
  {
    name: "Mercedes S-Class",
    type: "Executive",
    baseRate: 3900,
    available: true,
    nextAvailable: null,
    accent: "#c6c9d0",
    accentDark: "#656c78",
    description: "Le choix sûr pour les rendez-vous d'affaires, transferts aéroport et invités VIP.",
  },
  {
    name: "Audi RS Q8",
    type: "Performance SUV",
    baseRate: 5200,
    available: false,
    nextAvailable: "20 mai 2026",
    accent: "#717a86",
    accentDark: "#2a3038",
    description: "Un SUV de luxe rapide avec espace, confort et forte présence sur la route.",
  },
];

const dayInput = document.querySelector("#global-days");
const discountNote = document.querySelector("#discount-note");
const fleetGrid = document.querySelector("#fleet-grid");
const reservationCar = document.querySelector("#reservation-car");
const reservationForm = document.querySelector("#reservation-form");
const reservationResult = document.querySelector("#reservation-result");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatWindow = document.querySelector("#chat-window");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

const currencyFormatter = new Intl.NumberFormat("en-MA", {
  style: "currency",
  currency: "MAD",
  maximumFractionDigits: 0,
});

function getDiscount(days) {
  if (days >= 14) {
    return 0.2;
  }

  if (days >= 7) {
    return 0.18;
  }

  if (days >= 3) {
    return 0.08;
  }

  return 0;
}

function getDays() {
  const parsedDays = Number.parseInt(dayInput.value, 10);
  return Math.min(Math.max(Number.isNaN(parsedDays) ? 1 : parsedDays, 1), 30);
}

function getPrice(car, days) {
  const discount = getDiscount(days);
  const dailyRate = Math.round(car.baseRate * (1 - discount));
  return {
    discount,
    dailyRate,
    total: dailyRate * days,
    savings: car.baseRate * days - dailyRate * days,
  };
}

function getDiscountLabel(days) {
  const discount = getDiscount(days);

  if (!discount) {
    return "Choisissez 3+ jours pour débloquer le tarif fidélité.";
  }

  return `${days} jour${days > 1 ? "s" : ""} sélectionné${days > 1 ? "s" : ""} : avantage longue durée de ${Math.round(discount * 100)}% actif.`;
}

function renderFleet() {
  const days = getDays();
  dayInput.value = days;
  discountNote.textContent = getDiscountLabel(days);

  fleetGrid.innerHTML = fleet
    .map((car, index) => {
      const price = getPrice(car, days);
      const statusClass = car.available ? "available" : "booked";
      const statusText = car.available ? "Disponible maintenant" : "Non disponible";
      const availabilityText = car.available
        ? "Prête pour livraison aujourd'hui"
        : `Disponible à nouveau le ${car.nextAvailable}`;
      const savingsText =
        price.savings > 0
          ? `Vous économisez ${currencyFormatter.format(price.savings)} sur cette réservation.`
          : "Prolongez à 3+ jours pour un meilleur prix par jour.";

      return `
        <article class="car-card">
          <div class="car-visual" style="--accent: ${car.accent}; --accent-dark: ${car.accentDark};">
            <span class="car-type">${car.type}</span>
            <span class="availability ${statusClass}">${statusText}</span>
          </div>
          <div class="car-body">
            <h3>${car.name}</h3>
            <p class="car-desc">${car.description}</p>
            <div class="price-row">
              <strong>${currencyFormatter.format(price.dailyRate)}</strong>
              <span>/ jour</span>
            </div>
            <div class="car-meta">
              <span><strong>${currencyFormatter.format(price.total)}</strong> total estimé pour ${days} jour${days > 1 ? "s" : ""}</span>
              <span>${availabilityText}</span>
              <span class="savings">${savingsText}</span>
            </div>
            <button class="button ${car.available ? "primary" : "secondary"}" type="button" data-reserve-index="${index}">
              ${car.available ? "Réserver cette voiture" : "Demander un rappel"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function populateReservationCars() {
  fleet.forEach((car) => {
    const option = document.createElement("option");
    option.value = car.name;
    option.textContent = car.available
      ? car.name
      : `${car.name} - disponible le ${car.nextAvailable}`;
    reservationCar.append(option);
  });
}

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;
  message.textContent = text;
  chatWindow.append(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

document.querySelectorAll("[data-day-step]").forEach((button) => {
  button.addEventListener("click", () => {
    const nextValue = getDays() + Number(button.dataset.dayStep);
    dayInput.value = Math.min(Math.max(nextValue, 1), 30);
    renderFleet();
  });
});

dayInput.addEventListener("input", renderFleet);

fleetGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-reserve-index]");

  if (!button) {
    return;
  }

  const car = fleet[Number(button.dataset.reserveIndex)];
  reservationCar.value = car.name;
  reservationForm.elements.days.value = getDays();
  document.querySelector("#reserve").scrollIntoView({ behavior: "smooth" });
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = chatInput.value.trim();
  if (!text) {
    return;
  }

  addMessage(text, "user");
  chatInput.value = "";

  window.setTimeout(() => {
    addMessage(
      "Parfait. Laissez votre numéro dans le formulaire de réservation et l'équipe confirmera la meilleure voiture, la ville de livraison et le tarif longue durée.",
      "agent",
    );
  }, 450);
});

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(reservationForm);
  const name = formData.get("name");
  const car = formData.get("car");
  const days = formData.get("days");
  const city = formData.get("city");

  reservationResult.textContent = `Merci ${name}. Abdelaziz Car vous appellera pour confirmer ${car} pour ${days} jour${Number(days) > 1 ? "s" : ""} à ${city}.`;
  reservationForm.reset();
  reservationForm.elements.days.value = getDays();
});

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
});

populateReservationCars();
renderFleet();
