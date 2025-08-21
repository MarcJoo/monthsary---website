function showMessage() {
  const messages = [
    "My love, 💖",
    "Happy 2nd Monthsary to us! 🌸",
    "Every single day with you is such a blessing.",
    "I’m so very thankful and grateful for everything you’ve done for me. 💕",
    "Your love, your care, and your patience mean the world to me.",
    "You make me feel special in ways I never imagined. ✨",
    "Thank you for always being there when I need you most.",
    "I’m so lucky to have you, and I promise to love you more each day. 💗",
    "Here’s to more months, more memories, and a lifetime together. ❤️"
  ];

  const container = document.getElementById("loveMessage");
  const button = document.querySelector("button");

  container.innerHTML = ""; // clear before adding
  button.style.display = "none"; // hide button after click
  container.style.display = "flex"; // make sure it's visible

  messages.forEach((text, index) => {
    setTimeout(() => {
      const p = document.createElement("p");
      p.textContent = text;
      container.appendChild(p);
      p.style.display = "block";

      // auto scroll down if content is taller than the card
      container.scrollIntoView({ behavior: "smooth", block: "end" });
    }, index * 2000); // 2s delay per line
  });
}
