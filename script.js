const socialLinks = [
  {
    name: "Telegram Channel",
    description: "Join our cricket community",
    action: "Join",
    href: "https://t.me/+mPW6LZDZJ8hkNmE1",
    icon: "i-send",
    color: "indigo",
  },
  {
    name: "Yaar Channel",
    description: "Join our Yaar community",
    action: "Join",
    href: "https://yaar.online/invite/b862d9bdee914f79964b5b490510a323",
    icon: "i-send",
    color: "blue",
  },
  {
    name: "WhatsApp Channel",
    description: "Free predictions & match updates",
    action: "Join",
    href: "https://whatsapp.com/channel/0029Vb7WTdj4inonxQIadP08",
    icon: "i-message",
    color: "emerald",
  },
  {
    name: "Instagram",
    description: "@akashgalaxyreal",
    action: "Follow",
    href: "https://www.instagram.com/akashgalaxyreal?hvrq=em5vZHliODZuMzJr",
    icon: "i-instagram",
    color: "pink",
  },
];

// Render social cards
const cardsEl = document.getElementById("social-cards");
cardsEl.innerHTML = socialLinks
  .map(
    (item) => `
  <a class="card ${item.color}" href="${item.href}" target="_blank" rel="noopener noreferrer">
    <div class="card-main">
      <div class="card-icon">
        <svg class="icon" width="24" height="24"><use href="#${item.icon}"></use></svg>
      </div>
      <div class="card-text">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
    </div>
    <span class="card-btn">
      ${item.action}
      <svg class="icon" width="14" height="14"><use href="#i-arrow"></use></svg>
    </span>
  </a>`,
  )
  .join("");

// Save website (copy link) — header + banner buttons
const saveButtons = document.querySelectorAll(".js-save");
let resetTimer;

async function saveWebsite() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    saveButtons.forEach(
      (b) => (b.querySelector(".js-save-label").textContent = "Link copied!"),
    );
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      saveButtons.forEach(
        (b) => (b.querySelector(".js-save-label").textContent = "Save website"),
      );
    }, 2000);
  } catch {
    window.prompt("Copy this website link:", window.location.href);
  }
}

saveButtons.forEach((b) => b.addEventListener("click", saveWebsite));
