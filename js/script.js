function asset(name) {
    const normalised = name.replace(/[_-]/g, " ");

    console.log("Looking for:", normalised);
    console.log("Found:", assets[normalised]);

    return assets[normalised] || "images/placeholder.png";
}

function renderPeople(title, list) {
    if (!list || list.length === 0)
        return "";

    let html = `
        <div class="section">
            <h3>${title}</h3>
    `;

    for (const person of list) {
        html += `
            <div class="entry">
                <img src="../${asset(person.character)}" alt="${person.character}">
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
                    <img src="../${asset(thing)}" alt="${thing}">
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

function showItem(id) {
    document.querySelector(".item-btn.selected")?.classList.remove("selected");

    const item = items[id];
    const mobile = !window.matchMedia("(hover: hover)").matches;

    let html = "";

    if (mobile) {
        html += `<button id="close" onclick="hideSidebar()">x</button>`;
    }

    html += `
        <img class="main-icon"
             src="../${asset(item.title)}"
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
        item.similar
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

    document.querySelector(`.item-btn[data-id="${id}"]`)?.classList.add("selected");
    localStorage.setItem("selectedItem", id);
}

function hideSidebar() {
    if (window.matchMedia("(hover: hover)").matches)
        return;

    document.getElementById("sidebar").classList.remove("open");
}

window.onload = () => {
    const root = document.getElementById("tierlist");
    const tiers = [
        {
            id: "W for Windbite",
            description: "disgusting pyromancer item, i cannot even begin to explain how strong this item is for Pyromancer. Everything ever that you want to do just gets infinitely amplified by this thing, gems that are usually meh become strong, so much of the item pool gets better with this. Just a monster of an item in terms of flexibility."
        },
        {
            id: "Darkglass Spear",
            description: "Probably the single strongest standalone item Pyromancer has. Windbite is ranked higher because of how much it opens up to Pyro, but it is still fundamentally an item that opens and amplifies gameplans that you do still need to buy gems and have items for in the first place, while Darkglass is THE item you want to build around."
        },
        {
            id: "S+",
            description: "Run defining items. Usually goes perfectly with your general gameplan, or is strong enough to be worth changing your gameplan for"
        },
        {
            id: "S",
            description: "Very strong items, can often become run defining, but usually require more support than the S+ tier. They're still either very strong earlygame (like Timespace Dagger), or provide a lot of highroll outs apart from their base utility (like Timewarp Wand)"
        },
        {
            id: "A",
            description: "Strong items that either require a lot more support to be broken, have straight up lower numbers for the same niche than tiers above (example Bloodflower Brooch vs Spinning Chakram) or are more important to other classes' gameplans than to you (example Bolt Staff)."
        },
        {
            id: "Rabbitluck cope",
            description: "Usually mediocre without Rabbitluck, insane with. Anything below this tier will probably not have priority charts because either these items are not contested much, or they are insane on someone else while being mediocre on you and you should just let them have it"
        },
        {
            id: "A- (o2 slop but good)",
            description: "(Almost) every run that you don't see Rabbitluck in, you just want to instantly buy o2, so you want the gem to be as good as possible on buy. These are the fairly good o2 buys, that also usually make e2 a better buy too"
        },
        {
            id: "A-",
            description: "Items that amplify what your other items do (Kunoichi Hood, Haunted Gloves and Old Bonnet are exceptions because of how big their numbers are). Either by directly boosting their numbers like Bleed, or by providing a generic % proc. "
        },
        {
            id: "B (o2 slop but mid)",
            description: "(Almost) every run that you don't see Rabbitluck in, you just want to instantly buy o2, so you want the gem to be as good as possible on buy. These are the mediocre o2 copes, and won't work well with e2, but I guess these exist too"
        },
        {
            id: "B",
            description: "Either mediocre damage up items or decent early game items, that often end up falling off hard by lategame. While Timespace technically falls under this too, that item is a bit too obscene early and can be built around lategame, to put it here"
        },
        {
            id: "someone should take these (support)",
            description: "Don't leave these on the ground. If your lobby has 3 insane items for their classes and you have something not that great, just take this leftover"
        },
        {
            id: "unrankable (qol and other misc)",
            description: "Either have other reasons to make them unrankable or are usually dogshit for dps, but you could potentially choose to click these for qol reasons or to be able to survive more"
        },
        {
            id: "this exists",
            description: "nothingburger items, will do little, but will usually not harm you either."
        },
        {
            id: "niche",
            description: "I call these niche but what I secretly mean is click literally anything else. These have usecases but it's often not worth it, usually straight up harm you, and usually have a better user in your lobby anyway"
        },
        {
            id: "don't do this",
            description: "just don't it's not worth it"
        },
        {
            id: "why",
            description: "?"
        }

    ];

    for (const [i, tier] of tiers.entries()) {
    const tierItems = Object.entries(items)
        .filter(([id, item]) => item.tier === tier.id);

    if (tierItems.length === 0)
        continue;

    const section = document.createElement("div");
    section.className = "tier";
    section.style.setProperty("--t", i / (tiers.length - 1));

        const heading = document.createElement("h2");
        heading.textContent = `${tier.id}`;

        const desc = document.createElement("p");
        desc.className = "tier-description";
        desc.textContent = tier.description;

        section.appendChild(heading);
        section.appendChild(desc);

        const cards = document.createElement("div");
        cards.className = "tier-items";

        for (const [id, item] of tierItems) {
            const button = document.createElement("button");
            button.className = "item-btn";
            button.dataset.id = id;

            button.innerHTML = `
                <img src="../${asset(item.title)}" alt="${item.title}">
                <span>${item.title}</span>
            `;

            button.addEventListener("click", () => showItem(id));
            cards.appendChild(button);
        }

        section.appendChild(cards);
        root.appendChild(section);
    }

    const saved = localStorage.getItem("selectedItem");

    if (saved && items[saved]) {
        showItem(saved);
    } else {
        showItem(Object.keys(items)[0]);
    }

    document.querySelectorAll("details").forEach(details => {
    const key = `details:${details.id}`;

    details.open = localStorage.getItem(key) === "true";

    details.addEventListener("toggle", () => {
        localStorage.setItem(key, details.open);
    });
});

};