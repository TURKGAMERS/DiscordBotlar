const commandsData = {
  general: [
    { cmd: "!yardım", desc: "Displays the full interactive command menu and bot categories." },
    { cmd: "!ping / !bilgi", desc: "Shows bot latency, uptime, and server statistics." },
    { cmd: "!avatar", desc: "Fetches a high-resolution profile avatar of any user." },
    { cmd: "!sunucu", desc: "Displays detailed information about the current Discord server." }
  ],
  moderation: [
    { cmd: "!sil <miktar>", desc: "Bulk-deletes messages cleanly in the current channel." },
    { cmd: "!ban / !kick", desc: "Moderates rule-breaking members with proper permission checks." },
    { cmd: "!timeout", desc: "Temporarily mutes a member for a specified duration." },
    { cmd: "!kilit", desc: "Locks or unlocks a channel during raids or maintenance." }
  ],
  sports: [
    { cmd: "!macsonuc kanal #kanal", desc: "Sets a text or forum channel for automatic global match result cards." },
    { cmd: "!macsonuc gorunum foto|yazi", desc: "Switches between Ultra HD score cards and clean text updates." },
    { cmd: "!macsonuc mod hepsi|populer", desc: "Filters match updates by global leagues or top competitions." },
    { cmd: "!macsonuc son", desc: "Posts the latest finished match result on demand." }
  ],
  admin: [
    { cmd: "!durum oto", desc: "Enables dynamic rotating presence with live server & ping stats." },
    { cmd: "!durum ayarla <text>", desc: "Sets a persistent custom bot status." },
    { cmd: "!bakim", desc: "Toggles maintenance mode safely across bot systems." },
    { cmd: "!ayarlar", desc: "Manages per-server bot configuration and notification channels." }
  ]
};

const listEl = document.getElementById("cmd-list");
const tabBtns = document.querySelectorAll(".tab-btn");

function renderCommands(category) {
  if (!listEl) return;
  listEl.innerHTML = "";
  (commandsData[category] || []).forEach((item) => {
    const div = document.createElement("div");
    div.className = "cmd-item";
    div.innerHTML = `<code>${item.cmd}</code><p>${item.desc}</p>`;
    listEl.appendChild(div);
  });
}

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCommands(btn.getAttribute("data-cat"));
  });
});

renderCommands("general");
