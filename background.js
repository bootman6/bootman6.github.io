const container = document.getElementById("embers");

for (let i = 0; i < 80; i++) {
    const e = document.createElement("div");
    e.className = "ember";

    e.style.left = Math.random() * 100 + "vw";
    e.style.top = Math.random() * 100 + "vh";

    const size = 1 + Math.random() * 8;
    e.style.width = size + "px";

    e.style.setProperty("--dx", (Math.random() * 40 - 20) + "px");

    e.style.animationDuration = (8 + Math.random() * 10) + "s";
    e.style.animationDelay = (-Math.random() * 20) + "s";
    e.style.opacity = 0.03 + Math.random() * 0.08;

    container.appendChild(e);
}