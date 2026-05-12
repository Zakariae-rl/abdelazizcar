const fleet = [
  {
    name: "Lamborghini Huracan EVO",
    type: "Supercar",
    baseRate: 8900,
    available: true,
    nextAvailable: null,
    accent: "#f3b33d",
    accentDark: "#a66d10",
    photos: [
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80",
    ],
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
    photos: [
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
    ],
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
    photos: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    ],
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
    photos: [
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
    ],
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
    photos: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
    ],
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
    photos: [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    ],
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
    photos: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80",
    ],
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
    photos: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
    ],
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
    photos: [
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
    ],
    description: "Un SUV de luxe rapide avec espace, confort et forte présence sur la route.",
  },
];

const fallbackPhoto =
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80";

const arrivals2026 = [
  {
    name: "Audi A6 e-tron 2026",
    brand: "Audi",
    type: "Arrivée 2026",
    year: 2026,
    baseRate: 4800,
    available: true,
    nextAvailable: null,
    accent: "#9ea7b3",
    accentDark: "#303743",
    photos: [
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
    ],
    description: "Nouvelle berline électrique premium, silencieuse, moderne et parfaite pour les clients business.",
    pitch:
      "L'Audi A6 e-tron 2026 donne une image moderne et responsable sans perdre le luxe. Elle est idéale pour les rendez-vous professionnels, les hôtels premium et les trajets Casablanca-Marrakech avec confort haut niveau.",
  },
  {
    name: "Audi Q8 e-tron 2026",
    brand: "Audi",
    type: "SUV Électrique 2026",
    year: 2026,
    baseRate: 5600,
    available: true,
    nextAvailable: null,
    accent: "#717a86",
    accentDark: "#2a3038",
    photos: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
    ],
    description: "SUV électrique premium pour voyager avec espace, technologie et présence.",
    pitch:
      "Le Q8 e-tron 2026 rassure les clients qui veulent une voiture propre, spacieuse et premium. Il donne une présence forte devant un hôtel, un événement ou une villa tout en gardant un confort silencieux.",
  },
  {
    name: "Audi RS6 Avant 2026",
    brand: "Audi",
    type: "Performance 2026",
    year: 2026,
    baseRate: 6400,
    available: true,
    nextAvailable: null,
    accent: "#4f5d6b",
    accentDark: "#111820",
    photos: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80",
    ],
    description: "Performance familiale, luxe discret et puissance pour les longs trajets.",
    pitch:
      "L'Audi RS6 Avant 2026 est le choix intelligent pour combiner sensation, confort et espace. Elle convient au client qui veut la puissance d'une sportive sans sacrifier le côté pratique.",
  },
  {
    name: "Mercedes CLE Coupé 2026",
    brand: "Mercedes",
    type: "Coupé 2026",
    year: 2026,
    baseRate: 4300,
    available: true,
    nextAvailable: null,
    accent: "#c6c9d0",
    accentDark: "#656c78",
    photos: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
    ],
    description: "Coupé élégant pour les sorties, les rendez-vous et les week-ends premium.",
    pitch:
      "Le Mercedes CLE Coupé 2026 donne une impression raffinée dès l'arrivée. C'est une voiture qui motive naturellement à prolonger la location pour profiter d'un week-end plus complet.",
  },
  {
    name: "Mercedes GLE 450 2026",
    brand: "Mercedes",
    type: "SUV 2026",
    year: 2026,
    baseRate: 5100,
    available: true,
    nextAvailable: null,
    accent: "#151b22",
    accentDark: "#050608",
    photos: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
    ],
    description: "SUV premium, spacieux et rassurant pour familles et invités VIP.",
    pitch:
      "Le GLE 450 2026 est parfait pour ceux qui veulent voyager au Maroc sans stress. Il donne de l'espace, du confort et une image premium qui inspire confiance.",
  },
  {
    name: "Mercedes EQS 2026",
    brand: "Mercedes",
    type: "Électrique 2026",
    year: 2026,
    baseRate: 6200,
    available: true,
    nextAvailable: null,
    accent: "#d8dbe2",
    accentDark: "#777f8f",
    photos: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
    ],
    description: "Berline électrique ultra-luxe pour un silence total et une image futuriste.",
    pitch:
      "Le Mercedes EQS 2026 transforme chaque déplacement en expérience premium. Il est parfait pour les clients qui veulent impressionner avec une voiture technologique, silencieuse et très confortable.",
  },
  {
    name: "Volkswagen Golf R 2026",
    brand: "Volkswagen",
    type: "Sport Compact 2026",
    year: 2026,
    baseRate: 2800,
    available: true,
    nextAvailable: null,
    accent: "#2f61d4",
    accentDark: "#14306e",
    photos: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    ],
    description: "Compacte sportive, fun et pratique pour profiter de la ville et de la route.",
    pitch:
      "La Golf R 2026 donne du plaisir sans complication. Elle est idéale pour un client qui veut une voiture moderne, rapide et plus accessible qu'une supercar.",
  },
  {
    name: "Volkswagen Touareg R 2026",
    brand: "Volkswagen",
    type: "SUV 2026",
    year: 2026,
    baseRate: 3600,
    available: true,
    nextAvailable: null,
    accent: "#31513d",
    accentDark: "#16261b",
    photos: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
    ],
    description: "SUV confortable pour familles, voyages et longues distances au Maroc.",
    pitch:
      "Le Touareg R 2026 donne une excellente combinaison entre confort, espace et prix maîtrisé. C'est une option convaincante pour louer plus longtemps sans exploser le budget.",
  },
  {
    name: "Volkswagen ID.7 GTX 2026",
    brand: "Volkswagen",
    type: "Électrique 2026",
    year: 2026,
    baseRate: 3200,
    available: true,
    nextAvailable: null,
    accent: "#9fb4d8",
    accentDark: "#20324d",
    photos: [
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    ],
    description: "Électrique moderne et confortable pour une location premium accessible.",
    pitch:
      "L'ID.7 GTX 2026 convient aux clients qui veulent une voiture récente, propre et confortable. Elle encourage les locations longues grâce à son prix plus accessible.",
  },
  {
    name: "Bentley Continental GT 2026",
    brand: "Bentley",
    type: "Grand Tourer 2026",
    year: 2026,
    baseRate: 9200,
    available: true,
    nextAvailable: null,
    accent: "#133f57",
    accentDark: "#071b26",
    photos: [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
    ],
    description: "Grand luxe britannique pour les clients qui veulent une arrivée inoubliable.",
    pitch:
      "La Bentley Continental GT 2026 est faite pour les clients qui ne veulent pas seulement louer une voiture, mais créer une impression durable. Son confort et son statut justifient naturellement une réservation plus longue.",
  },
  {
    name: "Bentley Bentayga 2026",
    brand: "Bentley",
    type: "SUV Ultra Luxe 2026",
    year: 2026,
    baseRate: 9800,
    available: true,
    nextAvailable: null,
    accent: "#3f3426",
    accentDark: "#15100a",
    photos: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
    ],
    description: "SUV ultra-luxe pour familles VIP, villas, hôtels et événements exclusifs.",
    pitch:
      "Le Bentayga 2026 donne le meilleur équilibre entre espace, puissance et prestige. Il rassure les familles VIP et impressionne dès l'arrivée devant un palace ou une villa.",
  },
];

const allCars = [...fleet, ...arrivals2026];
let selectedCheckoutCar = null;

const dayInput = document.querySelector("#global-days");
const discountNote = document.querySelector("#discount-note");
const fleetGrid = document.querySelector("#fleet-grid");
const reservationCar = document.querySelector("#reservation-car");
const reservationForm = document.querySelector("#reservation-form");
const reservationResult = document.querySelector("#reservation-result");
const carSearch = document.querySelector("#car-search");
const clearSearch = document.querySelector("#clear-search");
const searchResultNote = document.querySelector("#search-result-note");
const modelPage = document.querySelector("#model-page");
const checkoutModal = document.querySelector("#checkout-modal");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutSummary = document.querySelector("#checkout-summary");
const checkoutResult = document.querySelector("#checkout-result");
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

function getCarBrand(car) {
  if (car.brand) {
    return car.brand;
  }

  return car.name.split(" ")[0].replace("Mercedes-AMG", "Mercedes");
}

function getCarSlug(car) {
  return car.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getCarPitch(car) {
  return (
    car.pitch ||
    `${car.name} n'est pas seulement une voiture à louer, c'est une entrée remarquée. Elle donne plus de présence devant un hôtel, une villa, un restaurant ou un rendez-vous important. Avec Abdelaziz Car, vous profitez d'une expérience luxe, simple et rassurante, avec livraison partout au Maroc.`
  );
}

function getLuxuryCardDescription(car) {
  return `${car.description} Une location pensée pour donner plus de présence, plus de confort et une vraie sensation VIP dès la première minute.`;
}

function getSearchText(car) {
  return `${car.name} ${getCarBrand(car)} ${car.type} ${car.year || ""}`.toLowerCase();
}

function isLuxuryCar(car) {
  const luxuryBrands = [
    "Audi",
    "Bentley",
    "BMW",
    "Ferrari",
    "Lamborghini",
    "Mercedes",
    "Porsche",
    "Range",
  ];

  return luxuryBrands.some((brand) => getCarBrand(car).includes(brand));
}

function getFilteredCars() {
  const query = carSearch.value.trim().toLowerCase();

  if (!query) {
    return allCars;
  }

  return allCars.filter((car) => car.available && getSearchText(car).includes(query));
}

function getCarBySlug(slug) {
  return allCars.find((car) => getCarSlug(car) === slug);
}

function toDateValue(date) {
  return date.toISOString().slice(0, 10);
}

function getDefaultPickupDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return toDateValue(date);
}

function getDefaultReturnDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + Math.max(days, 2));
  return toDateValue(date);
}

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

function renderCarCard(car, days) {
  const price = getPrice(car, days);
  const statusClass = car.available ? "available" : "booked";
  const statusText = car.available ? "Disponible maintenant" : "Non disponible";
  const availabilityText = car.available
    ? "Prête pour livraison aujourd'hui"
    : `Disponible à nouveau le ${car.nextAvailable}`;
  const photos = car.photos;
  const slug = getCarSlug(car);
  const thumbnailMarkup = photos
    .map(
      (photo, photoIndex) => `
        <button
          class="gallery-thumb ${photoIndex === 0 ? "active" : ""}"
          type="button"
          data-gallery-photo="${photo}"
          data-gallery-alt="${car.name} - photo ${photoIndex + 1}"
          aria-label="Voir la photo ${photoIndex + 1} de ${car.name}"
        >
          <img src="${photo}" alt="${car.name} miniature ${photoIndex + 1}" loading="lazy" onerror="this.src='${fallbackPhoto}'" />
        </button>
      `,
    )
    .join("");
  const savingsText =
    price.savings > 0
      ? `Vous économisez ${currencyFormatter.format(price.savings)} sur cette réservation.`
      : "Prolongez à 3+ jours pour un meilleur prix par jour.";

  return `
    <article class="car-card">
      <div class="car-visual" style="--accent: ${car.accent}; --accent-dark: ${car.accentDark};">
        <img class="car-main-photo" src="${photos[0]}" alt="${car.name} - photo principale" loading="lazy" onerror="this.src='${fallbackPhoto}'" />
        <span class="car-type">${car.type}</span>
        <span class="availability ${statusClass}">${statusText}</span>
        <span class="photo-count">${photos.length} photos pro</span>
        ${car.year === 2026 ? '<span class="arrival-badge">Arrivée 2026</span>' : ""}
      </div>
      <div class="gallery-thumbs" aria-label="Galerie photos ${car.name}">
        ${thumbnailMarkup}
      </div>
      <div class="car-body">
        <h3>${car.name}</h3>
        <p class="car-desc">${getLuxuryCardDescription(car)}</p>
        <div class="price-row">
          <strong>${currencyFormatter.format(price.dailyRate)}</strong>
          <span>/ jour</span>
        </div>
        <div class="car-meta">
          <span><strong>${currencyFormatter.format(price.total)}</strong> total estimé pour ${days} jour${days > 1 ? "s" : ""}</span>
          <span>${availabilityText}</span>
          <span class="savings">${savingsText}</span>
        </div>
        <div class="card-actions">
          <button class="button secondary" type="button" data-detail-slug="${slug}">
            Voir la page du modèle
          </button>
          <button class="button ${car.available ? "primary" : "secondary"}" type="button" data-checkout-slug="${slug}">
            ${car.available ? "Réserver ce modèle" : "Demander un rappel"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCategorySection(title, description, cars, days) {
  if (!cars.length) {
    return "";
  }

  return `
    <section class="fleet-category">
      <div class="category-heading">
        <div>
          <p class="eyebrow">${title}</p>
          <h3>${title}</h3>
        </div>
        <span>${cars.length} modèle${cars.length > 1 ? "s" : ""}</span>
      </div>
      <p class="category-description">${description}</p>
      <div class="category-grid">
        ${cars.map((car) => renderCarCard(car, days)).join("")}
      </div>
    </section>
  `;
}

function renderFleet() {
  const days = getDays();
  const query = carSearch.value.trim();
  const cars = getFilteredCars();
  dayInput.value = days;
  discountNote.textContent = getDiscountLabel(days);

  if (query) {
    searchResultNote.textContent = cars.length
      ? `${cars.length} modèle${cars.length > 1 ? "s" : ""} disponible${cars.length > 1 ? "s" : ""} trouvé${cars.length > 1 ? "s" : ""} pour "${query}".`
      : `Aucun modèle disponible trouvé pour "${query}". Essayez Mercedes, Audi, Volkswagen ou Bentley.`;
  } else {
    searchResultNote.textContent =
      "Tapez une marque ou un modèle pour voir uniquement les voitures disponibles.";
  }

  if (!cars.length) {
    fleetGrid.innerHTML = `
      <article class="empty-state">
        <h3>Aucun résultat disponible</h3>
        <p>Essayez une autre marque ou demandez un rappel. L'équipe peut proposer une alternative premium rapidement.</p>
      </article>
    `;
    return;
  }

  const luxuryCars = cars.filter(isLuxuryCar);
  const otherCars = cars.filter((car) => !isLuxuryCar(car));

  fleetGrid.innerHTML = `
    ${renderCategorySection(
      "Luxury Cars",
      "Voitures de luxe, SUV VIP et modèles premium pour créer une arrivée forte, rassurer vos invités et profiter du Maroc avec style.",
      luxuryCars,
      days,
    )}
    ${renderCategorySection(
      "Other Cars",
      "Voitures modernes et confortables pour les clients qui veulent une location plus simple, pratique et rentable sur plusieurs jours.",
      otherCars,
      days,
    )}
  `;
}

function populateReservationCars() {
  allCars.forEach((car) => {
    const option = document.createElement("option");
    option.value = car.name;
    option.textContent = car.available
      ? car.name
      : `${car.name} - disponible le ${car.nextAvailable}`;
    reservationCar.append(option);
  });
}

function renderModelPage(slug) {
  const car = getCarBySlug(slug);

  if (!car) {
    modelPage.innerHTML = "";
    return;
  }

  const days = getDays();
  const price = getPrice(car, days);
  const galleryMarkup = car.photos
    .map(
      (photo, index) => `
        <img src="${photo}" alt="${car.name} photo ${index + 1}" loading="lazy" onerror="this.src='${fallbackPhoto}'" />
      `,
    )
    .join("");

  modelPage.innerHTML = `
    <div class="model-page-card">
      <a class="back-link" href="#fleet">← Retour à la flotte</a>
      <div class="model-gallery">${galleryMarkup}</div>
      <div class="model-copy">
        <p class="eyebrow">${car.year === 2026 ? "Nouvelle arrivée 2026" : getCarBrand(car)}</p>
        <h2>${car.name}</h2>
        <p>${getCarPitch(car)}</p>
        <p class="luxury-script">
          Choisissez vos dates, laissez votre numéro et notre équipe vous rappelle rapidement. Nous préparons la voiture, la livraison et les détails pour que vous puissiez arriver avec confiance, sans stress et avec une image premium.
        </p>
        <div class="model-highlights">
          <span>${car.type}</span>
          <span>${car.available ? "Disponible maintenant" : `Disponible le ${car.nextAvailable}`}</span>
          <span>${currencyFormatter.format(price.dailyRate)} / jour</span>
        </div>
        <div class="model-booking-box">
          <label>
            Date de pickup
            <input type="date" id="model-pickup" />
          </label>
          <label>
            Date de retour
            <input type="date" id="model-return" />
          </label>
          <div>
            <strong>${currencyFormatter.format(price.total)}</strong>
            <span>Total estimé pour ${days} jour${days > 1 ? "s" : ""}</span>
          </div>
          <button class="button primary full" type="button" data-checkout-slug="${slug}">
            Demander cette voiture
          </button>
          <small>Pickup et retour sont choisis manuellement par le client. Confirmation finale par téléphone.</small>
        </div>
      </div>
    </div>
  `;

  modelPage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function syncCheckoutDatesFromModel() {
  const pickup = document.querySelector("#model-pickup");
  const returnDate = document.querySelector("#model-return");

  if (pickup?.value) {
    checkoutForm.elements.pickup.value = pickup.value;
  }

  if (returnDate?.value) {
    checkoutForm.elements.returnDate.value = returnDate.value;
  }
}

function openCheckout(car) {
  selectedCheckoutCar = car;
  const days = getDays();
  const price = getPrice(car, days);

  checkoutResult.textContent = "";
  checkoutSummary.textContent = `${car.name} - ${currencyFormatter.format(price.dailyRate)} / jour. Choisissez vos dates, votre heure et votre adresse, puis l'équipe vous rappelle pour confirmer.`;
  checkoutForm.reset();
  syncCheckoutDatesFromModel();

  checkoutModal.classList.add("open");
  checkoutModal.setAttribute("aria-hidden", "false");
}

function closeCheckout() {
  checkoutModal.classList.remove("open");
  checkoutModal.setAttribute("aria-hidden", "true");
}

function handleRoute() {
  const match = window.location.hash.match(/^#model\/(.+)$/);

  if (match) {
    renderModelPage(match[1]);
    return;
  }

  modelPage.innerHTML = "";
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
    handleRoute();
  });
});

dayInput.addEventListener("input", () => {
  renderFleet();
  handleRoute();
});

carSearch.addEventListener("input", renderFleet);

clearSearch.addEventListener("click", () => {
  carSearch.value = "";
  renderFleet();
  carSearch.focus();
});

fleetGrid.addEventListener("click", (event) => {
  const galleryButton = event.target.closest("[data-gallery-photo]");

  if (galleryButton) {
    const card = galleryButton.closest(".car-card");
    const mainPhoto = card.querySelector(".car-main-photo");

    mainPhoto.src = galleryButton.dataset.galleryPhoto;
    mainPhoto.alt = galleryButton.dataset.galleryAlt;

    card
      .querySelectorAll(".gallery-thumb")
      .forEach((thumb) => thumb.classList.remove("active"));
    galleryButton.classList.add("active");
    return;
  }

  const detailButton = event.target.closest("[data-detail-slug]");

  if (detailButton) {
    window.location.hash = `model/${detailButton.dataset.detailSlug}`;
    return;
  }

  const checkoutButton = event.target.closest("[data-checkout-slug]");

  if (checkoutButton) {
    const car = getCarBySlug(checkoutButton.dataset.checkoutSlug);

    if (car?.available) {
      openCheckout(car);
    } else if (car) {
      reservationCar.value = car.name;
      reservationForm.elements.days.value = getDays();
      document.querySelector("#reserve").scrollIntoView({ behavior: "smooth" });
    }
  }
});

modelPage.addEventListener("click", (event) => {
  const checkoutButton = event.target.closest("[data-checkout-slug]");

  if (!checkoutButton) {
    return;
  }

  const car = getCarBySlug(checkoutButton.dataset.checkoutSlug);

  if (car) {
    openCheckout(car);
  }
});

checkoutModal.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-checkout]")) {
    closeCheckout();
  }
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(checkoutForm);
  const name = formData.get("fullName");
  const phone = formData.get("phone");
  const address = formData.get("address");
  const pickup = formData.get("pickup");
  const pickupTime = formData.get("pickupTime");
  const returnDate = formData.get("returnDate");

  checkoutResult.textContent = `Merci ${name}. Votre demande pour ${selectedCheckoutCar.name} est enregistrée du ${pickup} à ${pickupTime} jusqu'au ${returnDate}. L'équipe vous appellera au ${phone} pour confirmer la livraison à ${address} et bloquer la voiture.`;
  checkoutForm.reset();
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

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
  }
});

window.addEventListener("hashchange", handleRoute);

populateReservationCars();
renderFleet();
handleRoute();
