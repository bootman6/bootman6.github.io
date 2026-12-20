const TOOLTIPS = {
    o2: {
        icon: "images/gems/O2.png",
        title: "Opal Secondary",
        text: "Decreases all other cooldowns (including loot) by 1 second each time it's used."
    },
    g4: {
        icon: "images/gems/G4.png",
        title: "Garnet Defensive",
        text: "Cooldown has a 10% chance to reset whenever an attack is used."
    },
    e4: {
        icon: "images/gems/E4.png",
        title: "Emerald Defensive",
        text: "Now gains 2 uses per cooldown. (or reset)"
    },

    rabbitluck: {
        icon: "images/other/Rabbitluck.png",
        title: "Rabbitluck",
        text: "Temporarily become extremely lucky. (All your % chances will activate, and your crit chance gets maxed at the cap of 60%)"
    },

    flowstr: {
        icon: "images/other/Flow-Str.png",
        title: "Flow Str",
        text: "Your Primary deals 70% more damage."
    },

    cdr: {
        text: "Cooldown Reduction"
    },

    brooch: {
        icon: "images/items/Bloodflower-Brooch.png",
        title: "Bloodflower Brooch",
        text: "All abilities deal 40 damage 2 times to the 2 closest enemies facing away from you."
    },

    darkglass: {
        icon: "images/items/Darkglass-Spear.png",
        title: "Darkglass Spear",
        text: "Your Primary's strength becomes your Special's cooldown, multiplied by 30, minus your Secondary's strength, divided by the times your Primary hits your target (Maximum of 500 total)."
    },

    club: {
        icon: "images/items/Giant-Stone-Club.png",
        title: "Giant Stone Club",
        text: "Your Primary deals 70% more damage. Its GCD is increased by 0.6s. Your movement speed is also moderately reduced."
    },

    vega: {
        icon: "images/items/Vega-Spear.png",
        title: "Vega Spear",
        text: "Your Primary deals 70% more damage, but gains a 7s cooldown. When a % chance succeeds, its cooldown resets."
    },


};

const tooltip = document.createElement("div");
tooltip.id = "tooltip";
document.body.appendChild(tooltip);

document.querySelectorAll(".term").forEach(term => {

    term.addEventListener("mouseenter", e => {
        const data = TOOLTIPS[term.dataset.term];
        if (!data) return;

        tooltip.innerHTML = `
        ${data.icon ? `<img src="${data.icon}">` : ""}

        <div>
            ${data.title ? `<strong>${data.title}</strong>` : ""}
            <p>${data.text}</p>
        </div>
    `;

        tooltip.classList.add("show");
    });

    term.addEventListener("mousemove", e => {
        tooltip.style.left = e.pageX + 18 + "px";
        tooltip.style.top = e.pageY + 18 + "px";
    });

    term.addEventListener("mouseleave", () => {
        tooltip.classList.remove("show");
    });
});