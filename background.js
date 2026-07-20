const container = document.getElementById("embers");

const colors = [
    "#8a4437",
    "#9d513d",
    "#b95f42",
    "var(--fire)",
    "var(--fire-bright)"
];

for (let i = 0; i < 200; i++) {
    const e = document.createElement("div");
    e.className = "ember";
    e.style.left = Math.random() * 100 + "vw";
    e.style.top = Math.random() * 100 + "vh";

    const w = 2 + Math.random() * 6;
    const h = w * (0.7 + Math.random() * 1.6);

    e.style.width = `${w}px`;
    e.style.height = `${h}px`;
    e.style.opacity = 0.01 + Math.random() * 0.3;
    e.style.rotate = `${Math.random() * 360}deg`;
    e.style.background =
        colors[Math.floor(Math.random() * colors.length)];
    e.style.setProperty("--dx", `${Math.random() * 30 - 15}px`);

    e.style.animationDuration = `${10 + Math.random() * 12}s`;
    e.style.animationDelay = `${-Math.random() * 20}s`;


    container.appendChild(e);
}

const pyro = document.getElementById("pyro-embers");

function spawnPyroEmber() {
    const e = document.createElement("div");
    e.className = "ember";

    const width = pyro.clientWidth;
    const height = pyro.clientHeight;
    const margin = 15;

    e.style.left =
        `${margin + Math.random() * (width - margin * 2)}px`;

    e.style.top =
        `${margin + Math.random() * (height - margin * 2)}px`;

    const size = 2 + Math.random() * 5;
    e.style.width = `${size}px`;
    e.style.height = `${size * 1.5}px`;
    e.style.opacity = 0.25 + Math.random() * 0.5;
    e.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    const dir = (-90 + (Math.random() - 0.5) * 110) * Math.PI / 180;
    const speed = 30 + Math.random() * 60;
    e.style.setProperty("--dx", `${Math.cos(dir) * speed}px`);
    e.style.setProperty("--dy", `${Math.sin(dir) * speed}px`);

    const duration = 1.4 + Math.random() * 1.8;
    e.style.animation = `pyro-drift ${duration}s linear forwards`;
    pyro.appendChild(e);

    e.addEventListener("animationend", () => e.remove());
}

setInterval(spawnPyroEmber, 70);