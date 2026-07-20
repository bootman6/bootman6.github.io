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

    e.style.opacity = 0.08 + Math.random() * 0.3;

    e.style.rotate = `${Math.random() * 360}deg`;

    e.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    e.style.setProperty("--dx", `${Math.random() * 30 - 15}px`);

    e.style.animationDuration = `${10 + Math.random() * 12}s`;
    e.style.animationDelay = `${-Math.random() * 20}s`;


    container.appendChild(e);
}