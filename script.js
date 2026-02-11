const introScreen = document.getElementById("introScreen");
const contractScreen = document.getElementById("contractScreen");
const exploreBtn = document.getElementById("exploreBtn");

const contract = document.getElementById("contract");
const acceptBtn = document.getElementById("accept");
const rejectBtn = document.getElementById("reject");
const modal = document.getElementById("nameModal");
const confirmBtn = document.getElementById("confirmName");
const partnerInput = document.getElementById("partnerName");
const mainContent = document.getElementById("mainContent");

let scrolledToBottom = false;
let signed = false;

const heartsBg = document.getElementById("hearts-bg");

function createHeart() {
  const h = document.createElement("div");
  h.className = "heart";
  h.textContent = "🤍";
  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDuration = Math.random() * 6 + 6 + "s";
  heartsBg.appendChild(h);

  setTimeout(() => h.remove(), 12000);
}

setInterval(createHeart, 1200);


/* Screen Switch */
exploreBtn.addEventListener("click", () => {
  introScreen.classList.remove("active");
  contractScreen.classList.add("active");
});

/* Enable Accept After Scroll */
contract.addEventListener("scroll", () => {
  if (contract.scrollTop + contract.clientHeight >= contract.scrollHeight - 5) {
    if (!scrolledToBottom) {
      scrolledToBottom = true;
      acceptBtn.disabled = false;
      acceptBtn.classList.add("enabled");
    }
  }
});

/* Reject Moves */
rejectBtn.addEventListener("mouseover", () => {
  if (signed) return;
  const x = Math.random() * 150 - 75;
  const y = Math.random() * 80 - 40;
  rejectBtn.style.transform = `translate(${x}px, ${y}px)`;
});

/* Open Modal */
acceptBtn.addEventListener("click", () => {
  if (signed) return;
  modal.classList.remove("hidden");
});

/* Confirm Name */
confirmBtn.addEventListener("click", () => {
  const name = partnerInput.value.trim();
  if (!name) return;

  modal.classList.add("hidden");
  signed = true;

  showSignedState(name);
  launchConfetti();
});

/* Signed Screen */
function showSignedState(name) {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  document.body.classList.add("signed-glow");

  mainContent.innerHTML = `
    <h1>Contract Officially Signed ❤️</h1>

    <div class="forever-text">
      ${name} is forever mine 🤝
    </div>

    <img src="stamp.png" class="stamp-img" />

    <div class="date-text">
      Signed on: ${today}
    </div>

    <p class="closing-line">
      Forever starts now 🤍
    </p>
  `;
}

/* Confetti */
function launchConfetti() {
  for (let i = 0; i < 120; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = `hsl(${Math.random() * 360}, 80%, 60%)`;
    piece.style.animationDuration = Math.random() * 3 + 2 + "s";
    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 5000);
  }
}
