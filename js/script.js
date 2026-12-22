// ================= DATA =================
const announcements = [
  {
    title: "Early-Bird Passes Open",
    date: "Dec 22, 2026",
    text: "Register before Jan 15, 2027 to get 20% off on Hackathon & Pro-Night passes."
  },
  {
    title: "Hackathon Tracks Live",
    date: "Dec 20, 2026",
    text: "CodePulse 24H tracks include FinTech, Climate AI, and Smart Campus."
  },
  {
    title: "Pro-Night Headliner",
    date: "Dec 18, 2026",
    text: "Indie band 'Neon Horizon' will perform live on Day 2 at the Amphitheatre."
  }
];

const events = [
  {
    id: "codepulse",
    title: "CodePulse 24H Hackathon",
    category: "technical",
    day: "Day 1",
    venue: "Innovation Center",
    fee: "₹250",
    image: "assets/images/hackathon.jpg",
    desc: "Build an AI or web prototype in 24 hours with mentors from top startups."
  },
  {
    id: "robowars",
    title: "RoboWars & Rover Sprint",
    category: "technical",
    day: "Day 2",
    venue: "Central Quad Arena",
    fee: "₹300",
    image: "assets/images/robotics-expo.jpg",
    desc: "Autonomous rovers and custom bots compete on an obstacle track."
  },
  {
    id: "sonic-clash",
    title: "Sonic Clash: Battle of Bands",
    category: "cultural",
    day: "Day 2",
    venue: "Open Air Amphitheatre",
    fee: "₹400",
    image: "assets/images/cultural-night.jpg",
    desc: "College bands perform live under festival lights for the grand trophy."
  },
  {
    id: "street-dance",
    title: "StepUp Street Dance",
    category: "cultural",
    day: "Day 1",
    venue: "Main Stage",
    fee: "₹200",
    image: "assets/images/hero-fest.jpg",
    desc: "High-energy crew choreography and 1v1 hip-hop freestyle battles."
  },
  {
    id: "valorant-cup",
    title: "AURA Valorant LAN Cup",
    category: "gaming",
    day: "Day 3",
    venue: "CS Esports Lab",
    fee: "₹250",
    image: "assets/images/hackathon.jpg",
    desc: "5v5 tactical shooter tournament played live on high-refresh LAN rigs."
  },
  {
    id: "genai-workshop",
    title: "GenAI & Web Workshop",
    category: "workshop",
    day: "Day 1",
    venue: "Auditorium Hall 2",
    fee: "₹150",
    image: "assets/images/robotics-expo.jpg",
    desc: "Hands-on 3-hour workshop on building responsive AI-powered web apps."
  }
];

const schedule = {
  "Day 1": [
    { time: "09:00 AM", title: "Inauguration & Keynote", venue: "Main Auditorium" },
    { time: "10:00 AM", title: "CodePulse 24H Hackathon Kickoff", venue: "Innovation Center" },
    { time: "02:00 PM", title: "GenAI & Web Workshop", venue: "Auditorium Hall 2" },
    { time: "05:30 PM", title: "StepUp Street Dance", venue: "Main Stage" }
  ],
  "Day 2": [
    { time: "10:00 AM", title: "Hackathon Judging", venue: "Innovation Center" },
    { time: "11:00 AM", title: "RoboWars & Rover Sprint", venue: "Central Quad Arena" },
    { time: "06:00 PM", title: "Sonic Clash: Battle of Bands", venue: "Open Air Amphitheatre" }
  ],
  "Day 3": [
    { time: "10:00 AM", title: "AURA Valorant LAN Cup", venue: "CS Esports Lab" },
    { time: "05:00 PM", title: "Prize Distribution", venue: "Main Auditorium" },
    { time: "07:00 PM", title: "DJ Closing Night", venue: "Central Quad" }
  ]
};

// ================= DOM ELEMENTS =================
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");
const announcementsGrid = document.getElementById("announcements-grid");
const eventsGrid = document.getElementById("events-grid");
const noEventsMsg = document.getElementById("no-events");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const tabBtns = document.querySelectorAll(".tab-btn");
const scheduleList = document.getElementById("schedule-list");
const regSelect = document.getElementById("reg-event");
const registerForm = document.getElementById("register-form");
const contactForm = document.getElementById("contact-form");

// ================= MOBILE MENU =================
menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

navbar.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navbar.classList.remove("open"));
});

// ================= ANNOUNCEMENTS =================
announcementsGrid.innerHTML = announcements
  .map(
    (item) => `
    <article class="card">
      <div class="card-body">
        <span class="tag">${item.date}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    </article>`
  )
  .join("");

// ================= EVENT LISTINGS =================
let currentCategory = "all";

function renderEvents() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = events.filter((ev) => {
    const matchCategory = currentCategory === "all" || ev.category === currentCategory;
    const matchSearch =
      ev.title.toLowerCase().includes(query) || ev.desc.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  noEventsMsg.classList.toggle("hidden", filtered.length > 0);

  eventsGrid.innerHTML = filtered
    .map(
      (ev) => `
      <article class="card">
        <img src="${ev.image}" alt="${ev.title}" />
        <div class="card-body">
          <span class="tag">${ev.category}</span>
          <h3>${ev.title}</h3>
          <p>${ev.desc}</p>
          <div class="card-meta">
            <span>${ev.day} &bull; ${ev.venue}</span>
            <strong>${ev.fee}</strong>
          </div>
          <button class="btn btn-primary" onclick="selectEventForRegistration('${ev.id}')">
            Register
          </button>
        </div>
      </article>`
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderEvents();
  });
});

searchInput.addEventListener("input", renderEvents);

function selectEventForRegistration(eventId) {
  regSelect.value = eventId;
  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
}

// Populate Registration Event Dropdown
events.forEach((ev) => {
  const option = document.createElement("option");
  option.value = ev.id;
  option.textContent = `${ev.title} (${ev.fee})`;
  regSelect.appendChild(option);
});

renderEvents();

// ================= SCHEDULE =================
function renderSchedule(day) {
  scheduleList.innerHTML = schedule[day]
    .map(
      (item) => `
      <div class="schedule-item">
        <span class="schedule-time">${item.time}</span>
        <div>
          <h3>${item.title}</h3>
          <p>${item.venue}</p>
        </div>
      </div>`
    )
    .join("");
}

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderSchedule(btn.dataset.day);
  });
});

renderSchedule("Day 1");

// ================= REGISTRATION FORM =================
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const phone = document.getElementById("reg-phone").value.trim();
  const college = document.getElementById("reg-college").value.trim();
  const eventId = regSelect.value;
  const type = document.getElementById("reg-type").value;

  const errorEl = document.getElementById("reg-error");
  const successEl = document.getElementById("reg-success");
  errorEl.classList.add("hidden");
  successEl.classList.add("hidden");

  if (!name || !email.includes("@") || phone.length < 10 || !college || !eventId) {
    errorEl.textContent = "Please fill in all required fields with valid details.";
    errorEl.classList.remove("hidden");
    return;
  }

  const chosen = events.find((ev) => ev.id === eventId);
  successEl.textContent = `Registration confirmed for ${name} (${type}) in "${chosen.title}"!`;
  successEl.classList.remove("hidden");
  registerForm.reset();
});

// ================= GALLERY LIGHTBOX =================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = card.querySelector("figcaption").textContent;
    lightbox.classList.remove("hidden");
  });
});

document.getElementById("lightbox-close").addEventListener("click", () => {
  lightbox.classList.add("hidden");
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.add("hidden");
});

// ================= CONTACT FORM =================
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();

  const errorEl = document.getElementById("contact-error");
  const successEl = document.getElementById("contact-success");
  errorEl.classList.add("hidden");
  successEl.classList.add("hidden");

  if (!name || !email.includes("@") || message.length < 5) {
    errorEl.textContent = "Please enter your name, a valid email, and a message.";
    errorEl.classList.remove("hidden");
    return;
  }

  successEl.classList.remove("hidden");
  contactForm.reset();
});
