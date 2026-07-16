function asset(name) {
    const normalised = name.replace(/[_-]/g, " ");

    console.log("Looking for:", normalised);
    console.log("Found:", assets[normalised]);

    return assets[normalised] || "images/placeholder.png";
}

function renderPeople(title, list){
    if(!list || list.length === 0)
        return "";

    let html = `
        <div class="section">
            <h3>${title}</h3>
    `;

    for (const person of list){
        html += `
            <div class="entry">
                <img src="${asset(person.character)}" alt="${person.character}">
                <div class="entry-content">
                    <strong>${person.character}</strong>
                    <p>${person.note}</p>
                </div>
            </div>
        `;
    }
    html += "</div>";

    return html;
}

function renderLinks(title, section) {
    if (!section)
        return "";

    let html = `
        <div class="section">
            <h3>${title}</h3>
    `;

    if (section.items && section.items.length > 0) {
        html += `<div class="icons">`;

        for (const thing of section.items) {
            html += `
                <div class="icon">
                    <img src="${asset(thing)}" alt="${thing}">
                    <span>${thing}</span>
                </div>
            `;
        }

        html += `</div>`;
    }

    if (section.note) {
        html += `<p>${section.note}</p>`;
    }

    html += `</div>`;

    return html;
}

function showItem(id){
    const item = items[id];
    const mobile = !window.matchMedia("(hover: hover)").matches;

    let html = "";

    if (mobile) {
        html += `<button id="close" onclick="hideSidebar()">x</button>`;
    }

    html += `
        <img class="main-icon"
             src="${asset(item.title)}"
             alt="${item.title}">

        <h2>${item.title}</h2>
        <blockquote>${item.description}</blockquote>
        <p>${item.summary}</p>
    `;

    html += renderLinks(
        "Has Synergies With",
        item.synergies
    );

    html += renderLinks(
        "Has Antisynergies With",
        item.antisynergies
    );

    html += renderPeople(
        "Give this up to",
        item.give
    );

    html += renderPeople(
        "Similar priority, so try to find another item",
        item.equal
    );

    html += renderPeople(
        "Wants this, but you use it better",
        item.contest
    );

    html += renderPeople(
        "Have a decent cope available to them",
        item.cope
    );

    document.getElementById("content").innerHTML = html;

    if (!window.matchMedia("(hover: hover)").matches) {
        document.getElementById("sidebar").classList.add("open");
    }
}

function hideSidebar() {
    if (window.matchMedia("(hover: hover)").matches)
        return;

    document.getElementById("sidebar").classList.remove("open");
}

window.onload = () => {
    const first = Object.keys(items)[0];
    showItem(first);

    const root = document.getElementById("tierlist");
    const tiers = ["W for Windbite", "S+", "S", "A", "B", "someone should take these (support)", "unrankable (qol and other misc)", "this exists", "niche", "don't do this", "why"];

    for (const tier of tiers){
        const tierItems = Object.entries(items)
            .filter(([id, item]) => item.tier === tier);

        if(tierItems.length === 0)
            continue;

        const section = document.createElement("div");
        section.className = "tier";

        const heading = document.createElement("h2");
        heading.textContent = `${tier}`;

        section.appendChild(heading);

        const cards = document.createElement("div");
        cards.className = "tier-items";

        for (const [id, item] of tierItems) {
            const button = document.createElement("button");
            button.className = "item-btn";

            button.innerHTML = `
                <img src="${asset(item.title)}" alt="${item.title}">
                <span>${item.title}</span>
            `;

            const isDesktop = window.matchMedia("(hover: hover)").matches;

            if (isDesktop) {
                button.addEventListener("mouseenter", () => showItem(id));
            } 
            else {
                button.addEventListener("click", () => showItem(id));
            }
            cards.appendChild(button);
        }

        section.appendChild(cards);
        root.appendChild(section);
    }
};