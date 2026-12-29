(function () {
	const ABILITIES = ["P", "S", "X", "D"]; // spec is x yes
	const ABILITY_NUMBER = { P: 1, S: 2, X: 3, D: 4 };
	const GEMS = [
		["none", "Base"], 
		["ruby", "Ruby"], 
		["sapphire", "Sapphire"],
		["emerald", "Emerald"], 
		["garnet", "Garnet"], 
		["opal", "Opal"],
	];
	const GEM_IMAGE_LETTER = { 
		ruby: "R", 
		sapphire: "S", 
		emerald: "E", 
		garnet: "G", 
		opal: "O" 
	};

	const fields = GEM_DATA.meta.fields;

	// i was going to put more of an effort into the  "real" rotation sim and 
	// then realised
	// a) ain't nobody reading allat and
	// b) hold 4 is what matters anyway
	// anyway, this is what you get to see on the page initially
	let rotation = "hold4";
	let showPostCrit = false;

	// im lazy: quick shortcuts
	const byId = id => document.getElementById(id); // find element
	const oneDecimal = n => (Math.round(n * 10) / 10).toFixed(1); // format to 1 place
	const setText = (id, text) => { byId(id).textContent = text; }; // set element text

	// actually goes and looks up and finds the result for what gems were picked
	// like for example rotation: "hold4" key: "none|opal|emerald|none"
	function lookupLoadout() {
		const key = ABILITIES.map(slot => byId("gem-" + slot).value).join("|");
		return readRow(GEM_DATA.loadouts[rotation][key]);
	}

	// turns the numbers from gem_data.js that's passed from lookupLoadout into 
	// labelled object
	function readRow(row) {
		const loadout = {};
		fields.forEach((name, i) => { loadout[name] = row[i]; });
		return loadout;
	}

	function lookupBase() {
		return readRow(GEM_DATA.loadouts[rotation]["none|none|none|none"]);
	}

	// this thing runs after any change in the calc
	function showLoadout() {
		const loadout = lookupLoadout();
		const base = lookupBase();

		// the stored data is all pre crit, post crit just multiplies by
		// 1.225 (with g1 alone having a higher mult)
		const scale = showPostCrit ? loadout.critMult : 1;
		const baseScale = showPostCrit ? base.critMult : 1;
		const shown = loadout.total * scale;
		const shownBase = base.total * baseScale;
		const difference = shown - shownBase;

		setText("g-total", oneDecimal(shown));
		setText("g-base", oneDecimal(shownBase));
		setText("g-raw", oneDecimal(loadout.total) + " DPS");
		setText("g-critMult", loadout.critMult.toFixed(3));

		// the number where you say +-[value of dps] vs base
		const delta = byId("g-delta");
		delta.textContent = (difference >= 0 ? "+" : "") + oneDecimal(difference) + " vs base";
		delta.className = "delta " + (Math.abs(difference) < 0.5 ? "zero" : difference > 0 ? "pos" : "neg");

		// the actual piechart creation
		const parts = [
			["p", loadout.primary], 
			["s", loadout.secondary], 
			["x", loadout.special], 
			["d", loadout.defensive]
		];

		let sliceEnd = 0;
		parts.forEach(([key, dps]) => {
			const percent = dps / (loadout.total || 1) * 100;
			setText("g-" + key, oneDecimal(dps * scale));
			setText("g-" + key + "p", Math.round(percent));
			sliceEnd += percent;
			byId("g-pie").style.setProperty("--" + key + "-end", sliceEnd + "%");
		});

		// the additional fun fact values on the side
		setText("g-spint", oneDecimal(loadout.specInterval));
		setText("g-spm", oneDecimal(loadout.specPerMin));
		setText("g-prm", oneDecimal(loadout.primPerMin));
		setText("g-worst", oneDecimal(loadout.worst * scale));
		setText("g-best", oneDecimal(loadout.best * scale));
	}

	// i need to make my dropdown look cute, this swaps the gem icon to what's 
	// being checked right now
	function pickGemImage(slot) {
		const gem = byId("gem-" + slot).value;
		const number = ABILITY_NUMBER[slot];
		byId("gi-" + slot).src = gem === "none"
			? "../images/abilities/N" + number + ".png"
			: "../images/gems/" + GEM_IMAGE_LETTER[gem] + number + ".png";
	}

	// this is for the pre/post-crit and the real/hold4 rotation buttons
	// this swaps active/passive styles and swaps function between each other
	function onButton(buttonId, otherButtonId, change) {
		byId(buttonId).addEventListener("click", () => {
			change();
			byId(buttonId).classList.add("active");
			byId(otherButtonId).classList.remove("active");
			showLoadout();
		});
	}

	// fill out the dropdowns and redraw them if there's change
	ABILITIES.forEach(slot => {
		const select = byId("gem-" + slot);
		GEMS.forEach(([value, label]) => select.add(new Option(label, value)));
		select.value = "none";
		select.addEventListener("change", () => { pickGemImage(slot); showLoadout(); });
	});

	onButton("rot-real", "rot-hold4", () => { rotation = "real"; });
	onButton("rot-hold4", "rot-real", () => { rotation = "hold4"; });
	onButton("crit-pre", "crit-post", () => { showPostCrit = false; });
	onButton("crit-post", "crit-pre", () => { showPostCrit = true; });

	showLoadout();
})();
