const data = [
  {
    title: "Mountains",
    img: "https://images.unsplash.com/photo-1610212570473-6015f631ae96?auto=format&fit=crop&w=1350&q=80",
    desc: "Breathtaking mountain views.",
  },
  {
    title: "Desert",
    img: "https://images.unsplash.com/photo-1606838830438-5f380a664a4e?auto=format&fit=crop&w=1350&q=80",
    desc: "Golden dunes and starry nights.",
  },
  {
    title: "Forest",
    img: "https://images.unsplash.com/photo-1606059100151-b09b22709477?auto=format&fit=crop&w=1778&q=80",
    desc: "Peaceful green escapes.",
  },
  {
    title: "Ocean",
    img: "https://images.unsplash.com/photo-1603048675767-6e79ff5b8fc1?auto=format&fit=crop&w=1350&q=80",
    desc: "Endless waves and salty breeze.",
  },
  {
    title: "City",
    img: "https://images.unsplash.com/photo-1595433502559-d8f05e6a1041?auto=format&fit=crop&w=1350&q=80",
    desc: "Lights that never sleep.",
  },
];

const container = document.querySelector(".cards-container");

// Create cards dynamically
data.forEach(({ title, img, desc }) => {
  const figure = document.createElement("figure");
  figure.className = "card";
  figure.style.backgroundImage = `url(${img})`;
  figure.innerHTML = `
    <figcaption>
      <h2>${title}</h2>
      <p>${desc}</p>
    </figcaption>
  `;
  container.appendChild(figure);
});

// Activate first card
const cards = document.querySelectorAll(".card");
cards[0].classList.add("active");

// Card activation function
function activateCard(card) {
  cards.forEach((c) => c.classList.remove("active"));
  card.classList.add("active");
}

// Click event
cards.forEach((card) => {
  card.addEventListener("click", () => activateCard(card));
});

// Keyboard navigation
let index = 0;
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    index = (index + 1) % cards.length;
    activateCard(cards[index]);
  } else if (e.key === "ArrowLeft") {
    index = (index - 1 + cards.length) % cards.length;
    activateCard(cards[index]);
  } else if (e.key === "Enter") {
    activateCard(cards[index]);
  }
});

// Dark mode toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});

// Optional autoplay (uncomment to enable)
/*
setInterval(() => {
  index = (index + 1) % cards.length;
  activateCard(cards[index]);
}, 5000);
*/
