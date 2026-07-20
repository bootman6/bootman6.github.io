const items = {
    windbite: {
        title: "Windbite Dagger",
        tier: "W for Windbite",
        description: "Your Secondary's GCD becomes 0.5s, but its damage is reduced by 60%",
        summary: "You as a character were made for this item. Pyromancer's secondary gems, even s2, don't care about the damage as much as the action of being cast",
        synergies: {
            items: [
                "R2",
                "G2",
                "O2",
                "E2",
                "Haunted Gloves",
                "Twinstar Earrings",
                "Ruins Sword"
            ],
            note: "It's not immediately obvious just how much Windbite as an item opens up, but you can list almost everything as a synergy with Pyromancer Windbite due to the way it interacts with the character's secondary gems. Makes every single secondary gem much much stronger. The bad secondary gems go from nearly unpickable to very strong, and the strong ones become run winningly strong.\n To be noted, Metronome Boots and Berserk are the only things in this game that will override Windbite, every other gcd change including Haste doesn't affect it. Quickdraw \"overrides\" it, but I mean, both are 0.5s, the worst is just that the Quickdraw gets wasted."
        },
        contest: [
            {
                character: "Defender",
                note: "Doesn't hate it at base, and has a big highroll with o2, but in that case, you have o2 too"
            },
            {
                character: "Grenadier",
                note: "Removing the reload slow is both dps and significant qol, but she also has g2 and o2 which get way worse with Windbite"
            }
        ]
    },
    lion_charm: {
        title: "Lion Charm",
        description: "Deal 180 damage to nearby enemies when an ability or loot with a cooldown is activated.",
        tier: "S+",
        summary: "Highly contested item, and for a reason, every character can use this well to some degree. Your entire gameplan is built in a way, that, as a side effect, maximises Lion Charm. As a result, at your best, you are the fastest proccer of Lion Charm in the game. You already prioritise cdr, low cd items, you have 2 gems (o2 and e2) that heavily boost proccing them, your Primary is a 3s ogcd ability, and your best Special is a low cd ogcd ability.",
        synergies: {
            items: [
                "O2",
                "E2",
                "S1",
                "E3",
                "G4",
                "Quartz Shield",
                "Mermaid Scalemail",
                "Firescale Corset",
                "Pajama Hat",
                "Pidgeon Bow"
            ],
            note: "Not listing out all of them, but Lion Charm means you just make your usual Pyro decisions, but get a far stronger payoff for it. Cdr, low cd items, the usual s1/o2/e3 bread butter. And rabbitluck g4 of course."
        },
        contest: [
            {
                character: "Ancient",
                note: "At base, uses this about as well as you, and scales fairly high. Just not as high as you tend to, and doesn't usually have her entire gameplan based around proccing a lot of non gcd-locked cds. Ancient g4 is also much weaker as a Lion Charm activator than Pyromancer g4"
            },
            {
                character: "Sniper",
                note: "At base, uses this better than you, but doesn't scale much higher and has to alter her picks to make Lion Charm pop off, while your normal decisions already make it pop off"
            },
            {
                character: "Spellsword",
                note: "Same as Sniper"
            },
            {
                character: "Wizard",
                note: "Can't proc as fast as the characters above at base, but still procs it fairly fast, and can get it to gcd rate of proccing with gems. Also likes clicking cd items as part of her gameplan, and has o1 to proc them faster, however, you have priority on most of the smaller cd items."
            },
            {
                character: "Heavyblade",
                note: "Can't proc it as fast as the characters above, but still procs it fairly fast at base and can get it to gcd rate. Also likes cdr as part of her gameplan, however, you have priority on them"
            },
            {
                character: "Dancer",
                note: "Same as Wizard, except with o3 instead of o1"
            }
        ]
    },
    bonnet: {
        title: "Old Bonnet",
        description: "Abilities and loot that hit once now deal 250 damage, regardless of other loot effects or ability effects.",
        tier: "S+",
        summary: "Boosts your base Primary immediately, making every cdr way stronger. More importantly, Bonnet boosts most of the loot you want to be clicking anyway, like Lion Charm or Sparrow Feather, or even the random bows. I will not list all of them, but you get the idea",

        synergies: {
            items: [
                "S1",
                "E1",
                "R2"
            ],
            note: "One important note is that only buffs (like Abyssal Flame or Flow Str) will work after Old Bonnet boost, and something like Giant Stone Club or E1's % boost is negated. Charge and debuffs work as usual. Another is that Altair Dagger and Tiny Hourglass scale favourably with Bonnet (hourglass also adds 250 each time, while Altair's 30% is on top of the 250)"
        },

        give: [
            {
                character: "Hammermaid",
                note: "This item was made for her"
            }
        ],

        contest: [
            {
                character: "Sniper",
                note: "Uses Bonnet well at base, and has a very good highroll in s2 and a decent one in r1."
            },
            {
                character: "Spellsword",
                note: "Have very good highrolls in r2 and r3, and a decent one in e2"
            }
        ],
        cope: [
            {
                character: "Wizard",
                note: "Don't fall for Wizard players pretending that Wizard Bonnet is anything but cope. You're first pick for most of the items Wizard Bonnet is coping for and it doesn't actively gut most of your lategame except exactly s1 s2 (cough). Also if Wizard sees s1, you would also have s1 Bonnet"
            },
            {
                character: "Grenadier",
                note: "Shouldn't even be close to sniffing a Bonnet but Gren players like to pretend Bonnet is a good pick on her so I will write this note anyway. Good at base, but will scale out of Bonnet where it just becomes either irrelevant or a downside. No primary or secondary gem is good from there and her special also gets nerfed. Just take Bonnet from any Grenadier's hands, it's for their own good too"
            }
        ]
    },

    giant_club: {
        title: "Giant Stone Club",
        description: "Your Primary deals 70% more damage. Its GCD is increased by 0.6s. Your movement speed is also moderately reduced.",
        tier: "S+",
        summary: "Your primary has 0gcd, and therefore completely negates the gcd downside of this. You're also a fast character at +1 movement speed and no slow other than Primary, so the -2 from \"moderately reduced\" doesn't matter much",
        synergies: {
            items: [
                "Darkglass Spear",
                "R2",
                "O2",
                "E2",
                "R1"
            ],
            note: "Being a buff, E2's Abyssal Flame will stack multiplicatively with Giant Stone Club, while E1 being a % increase, will stack additively"
        },
        contest: [
            {
                character: "Bruiser",
                note: "One of Bruiser's best items, unfortunately you are called Pyromancer and easily mog Bruiser on it. Might want to give it up out of pity, since she has a very narrow item pool, but don't get fooled by any Bruiser player into thinking it's better on her"
            },
            {
                character: "Hammermaid",
                note: "Also has ways of cheating the downside, and is relevant to her for the whole game"
            },
            {
                character: "Heavyblade",
                note: "big primary bwam"
            }
        ]
    },
       bloodflower: {
        title: "Bloodflower Brooch",
        description: "All abilities deal 40 damage 2 times to the 2 closest enemies facing away from you.",
        tier: "S+",
        summary: "Very highly contested item, and while you are not the best user at base (Grenadier is), you are close already. You will only get better while Grenadier tends to get worse, and the other low gcd characters don't get much better. Your Primary is already an ogcd ability, and your gameplan is usually to make it as spammable as possible, along with an e3 buy at some point, or even a g4\n\n To be noted, summons are always backstabbed, spinning enemies (like Avy) are always backstabbed, and phase 2 of bosses is always backstabbed",
        synergies: {
            items: [
                "Haunted Gloves",
                "Windbite Dagger",
                "S1",
                "O2",
                "E2",
                "E3",
                "G4",
                "E1",
            ],
            note: "Even with o2/cdr, s1 is a fine buy, just because s1's ogcd is 0.7s while the base ogcd is 1s. I hesitate to recommend e1 as a synergy, as you will find some form of cdr at some point, and with any cdr, e1 is just worse at ability spam than base Primary. However if you do find gcd reduction like Windbite, e1 is bis as it also gives a global 20% buff that applies to Brooch itself."
        },
        contest: [
            {
                character: "Spellsword",
                note: "Starts off slightly better than you at base, but doesn't scale much higher."
            },
            {
                character: "Bruiser",
                note: "Same as Spellsword"
            },
            {
                character: "Shadow",
                note: "Same as Spellsword"
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "s2 + s3 is almost as good as Pyro's peak, while being a gameplan Defender likes to commit to, and s2 is a fairly strong gem Defender wants to buy anyway"
            },
            {
                character: "Wizard",
                note: "s1 + s2 by itself is better than Pyro's peak, as long as the Wizard is content being stuck in 1 place while casting it, but even each gem individually is a fairly strong highroll with Brooch"
            },
            {
                character: "Hammermaid",
                note: "s1 + o2 is very fast, and she also has other fast gcd outs"
            },
            {
                character: "Assassin",
                note: "o2 s2 have fallen from grace, but these are still fairly fast gems. Not faster than you though."
            },
            {
                character: "Heavyblade",
                note: "Has a fair few low gcd gems"
            },
            {
                character: "Druid",
                note: "Has s1 I guess, but in this case you also have s1"
            },
            {
                character: "Grenadier",
                note: "Is still the best character at base to click Brooch, but it should really go on you instead, as her best gems make her average gcd way higher than you"
            }
        ]
    },

    obi_rod: {
        title: "Obsidian Rod",
        description: "Your Special's strength becomes the total cooldown time of all your abilities and loot, in seconds, multiplied by 10, divided by the times it hits your target (Maximum of 1000 total).",
        tier: "S",
        summary: "Unfortunately this thing is positive at base on you (+40, +60 with charge) and scales pretty well. I personally dislike this item, because it forces you into a certain type of run, that runs counter to what you usually want to be doing. That being said, it is very strong with enough cd, can't ever actively brick you, and does mean you aren't directly contesting most items anymore as you just click big cd items that are usually not very good. \nOn the other hand, most characters with enough cd can use the Rod of evil well, while not being able to click the wide range of items that you can, so you know. Try to give this item up if you can, even though it's very strong on you.",
        synergies: {
            items: [
                "G2",
                "G3",
                "O3"
            ],
            note: "I will not list out every cd item, you can use your brain. Click the biggest cd item every chest, the Rod of evil is strong enough to solo carry even when you have only support items for cd. One of the only items that makes o3 pickable (but g3 is just better in every way), and g2 pickable without Rabbitluck. G3 double dips on the Rod number, g2's omegacharge works on both numbers, and g2 also increases every cd by 3."
        },
        similar: [
            {
                character: "Spellsword",
                note: "While you technically start off better than Spellsword with Rod, she has the ability to spam out her boosted special far faster, and it doesn't significantly change her decisions unlike you. She has a ridiculous highroll in r3, but s3 and g3 are fairly good payoffs too"
            }
        ],
        contest: [
            {
                character: "Wizard",
                note: "Starts off at -10, but Wizard tends to pick large cd items to cope for o1 anyway"
            },
            {
                character: "Assassin",
                note: "Starts off at -70, but has a huge highroll in e3 or e2"
            },
            {
                character: "Dancer",
                note: "Starts off at -120, and often wants to click o3 which makes it far more negative, but has a big highroll in e3"
            }
        ]
    },
    timespace: {
        title: "Timespace Dagger",
        description: "Your Secondary's strength becomes your Special and Defensive's cooldown added together, multiplied by 10, divided by the times your Secondary hits your target. (Maximum of 500 total).",
        tier: "S",
        summary: "Extremely strong at base, is a +170 gain on your most spammable ability, and takes a LOT of cdr to be negative. To put into perspective how ridiculous Timespace is, even buying E3 and having Firescale Corset active is still +50. If you already have Windbite, you can try to give Timespace up to someone else, but Timespace is still good. While this usually falls off by lategame without significant support, it boasts a huge early game dps increase, and honestly, early game dps carry is what your character does best, a big number in Shira/Witch isn't as important as being able to carry other characters' low early damage.",
        synergies: {
            items: [
                "R3",
                "S2",
                "Nova Crown",
                "Ruins Sword"
            ],
            note: "S2 counts your strength to calculate the 3 additional hits, which means with base Timespace, S2 will do 135x5, not 54x5. Timespace s2, either with Ruins Sword or Windbite Dagger, is better than Special. \n Timespace with both Ruins and Windbite is a ridiculous 756 dps, and with s2 r3 a completely ridiculous 1568 dps, all before crits, levels and buffs."
        },
        similar: [
            {
                character: "Dancer",
                note: "Has a strong Timespace at base, on an ability she likes spamming the most, and has some very strong highrolls. She can singlehandedly max out Timespace with e3, has access to charging her secondary, and has both s2 and r2 to benefit further from Timespace, rather than just s2."
            },
            {
                character: "Spellsword",
                note: "Has a decent Timespace at base, on her most important ability, and has a very strong highroll in o2, and strong consistent highrolls in r2 and s2. While she can't max it out further with cooldowns, Timespace will never fall off by lategame, unlike some of your gameplans with cdr and e3"
            }
        ],
        contest: [
            {
                character: "Wizard",
                note: "Has a strong Timespace at base, and some very strong highrolls. While I would place Wiz in lower priority for a few Wizard related reasons, Wizard's s1 s2 Timespace is better than your s2 r3 Timespace for example, and has the strongest Timespace highrolls in the game"
            }
        ],
        cope: [
            {
                character: "Sniper",
                note: "Has a very mediocre Timespace at base, but her s2 Timespace is a fair bit better than yours, and she has access to supercharging it with a bit of tech"
            },
            {
                character: "Bruiser",
                note: "Has a decent Timespace at base, and can highroll e3"
            },
            {
                character: "Defender",
                note: "Has a mediocre Timespace at base, but has innate access to charging it, and access to supercharging it, and can highroll e4 o3"
            }

        ]
    },
    darkglass: {
        title: "Darkglass Spear",
        description: "Your Primary's strength becomes your Special's cooldown, multiplied by 30, minus your Secondary's strength, divided by the times your Primary hits your target (Maximum of 500 total).",
        tier: "Darkglass Spear",
        summary: "Darkglass singlehandedly makes Primary your main source of damage. Completely ridiculous increase, at +170, and unlike Timespace, can be supercharged or omegacharged. Darkglass's base damage scales with every % damage boost and buffs that apply to your Primary, like Giant Stone Club and Flow Str, so both e1 and e2's buffs will apply to your Darkglass Primary. Far less contested than Timespace, and you are the true best user for it, so you can usually just blindly pick it and be right.",
        synergies: {
            items: [
                "S1",
                "R2",
                "R3",
                "O2",
                "E2",
                "E1",
                "G2",
                "Nova Crown"
            ],
            note: "You usually no longer have to press Special as soon as you get a Darkglass secondary gem."
        },
        contest: [
            {
                character: "Bruiser",
                note: "Bruiser's best item, unfortunately you are called Pyromancer and easily mog Bruiser on her best item. Might want to give it up out of pity since she has a very narrow item pool, but don't get fooled by any Bruiser player into thinking it's better on her"
            },
            {
                character: "Dancer",
                note: "Has a decent Darkglass at base, a very big highroll in E3 and a decent highroll in G1, but 2 of her 3 best primary gems dislike Darkglass"
            },
            {
                character: "Ancient",
                note: "Has the biggest numeric Darkglass gain, but Ancient wants to do other things usually that aren't Primary focused. She does have a very good highroll in s1 r3, but most of the time Darkglass just falls off very quickly."
            }
        ]
    },

    haunted_gloves: {
        title: "Haunted Gloves",
        description: "Abilities and loot that hit for 100 damage or less now hit for 100 damage, regardless of other loot effects.",
        tier: "S",
        summary: "Doubles your Secondary's damage, boosts a lot of the loot you pick up, like doubling Sparrow Feather and more than doubling Bloodflower Brooch. Gloves priority is given at base, however, if you have any loot that is significantly boosted by Gloves, you are always the priority. Something like Brooch Gloves is far stronger than any gain Dancer has.",
        synergies: {
            items: [
                "S2",
                "S3",
                "Sparrow Feather",
                "Bloodflower Brooch"
            ],
            note: "Gloves will never reduce anything to 100, it only increases numbers below 100. This means it's never harmful except with Darkglass."
        },
        give: [
            {
                character: "Dancer",
                note: "Doubles her Secondary and nearly doubles her Primary. Charge works on the 100, further boosting her Glove use, and never falls off as a result"
            },
            {
                character: "Defender",
                note: "Doubles her Primary, and opens a strong highroll in s1 and o1. Decent with e1."
            }
        ],
        cope: [
            {
                character: "Wizard",
                note: "Doubles s2 and makes s3 (an ability that is just better than your s3 in every way) deal 600 damage at base"
            }
        ]
    },
    crown_of_love: {
        title: "Crown of Love",
        description: "Whenever you activate the longest cooldown among your abilities and loot, deal 400 damage in a large radius around you.",
        tier: "S",
        summary: "Goes on your Defensive at base, but very easy to make this a spammable item, either with Rabbitluck g4, or by putting it on your special with r3, o4, s4. One of the only items that makes o3 pickable if you already have o4/s4 to make your longest cd 12s",
        synergies: {
            items: [
                "Rabbitluck G4",
                "R3",
                "O4",
                "S4",
                "O3"
            ],
            note: "Be careful when taking new items, try to not take anything over 12 seconds if you don't already have r3"
        },
        give: [
            {
                character: "Sniper",
                note: "While it's not that difficult to get a Pyromancer Crown of Love that procs faster than Sniper's, you can miss entirely, while Sniper already uses it very well at base. With Rabbitluck g4, this is yours however."
            }
        ],
        contest: [
            {
                character: "Spellsword",
                note: "s4 puts it on her very spammable special, making it very very strong, however you probably edge this out just because Spellsword only has s4 to activate it (in which case yours is active too). With s4 already in, this is always Spellsword's"
            },
            {
                character: "Assassin",
                note: "Goes on her Defensive at base, which can be spammed fairly well. Quick note though, Assassin's g4 can only be spammed once per second, while Pyromancer's g4 can be spammed every 0.7s"
            },
        ],
        cope: [
            {
                character: "Defender",
                note: "Has a decent cope in e4, or s4 o3"
            },
            {
                character: "Dancer",
                note: "Has a good cope in e3 and g2"
            },
            {
                character: "Wizard",
                note: "Has good copes in o1, r1 or e4, and is not terrible at base"
            }
        ]
    },

    
    blackhole_charm: {
        title: "Blackhole Charm",
        description: "Deal 200 damage to all enemies when you use an ability or loot item with a cooldown of 10s or more. Hits one extra time for every 10s longer the cooldown is than that, up to 5 times.",
        tier: "S",
        summary: "Goes on your Special and Defensive. To be noted, this hits all enemies screenwide, unlike most of the other \"on x trigger\" items, so it's stronger than usual into Subterra Sanctum or Churchmouse Street",
        synergies: {
            items: [
                "R3",
                "O3",
                "G4",
                "O2",
                "E2",
                "Vega Spear"
            ],
            note: "ok I'm being funny about the Vega synergy, but I just had a run as of writing this, where Vega put Primary to exactly 10s into next item Blackhole into first shop r2 so I have to mention it. One of the only items that makes o3 pickable (but r3 is just better anyway). O2 (and to a much lesser extent e2) synergises by resetting specials faster and lowering the cd of other 10s+ items. Also, as all buffs work on loot, E2's Abyssal Flame will work on this"
        },
        give: [
            {
                character: "Spellsword",
                note: "Rabbitluck g4 will make you faster at proccing Blackhole, but Spellsword's lategame already tends towards making Blackhole very spammable. Just a very strong item on her."
            }
        ],
        similar: [
            {
                character: "Sniper",
                note: "Has slightly higher usage at base, but requires much more micro than Pyromancer does, and Pyromancer will usually outscale Sniper's Blackhole usage"
            }
        ],
        contest: [
            {
                character: "Assassin",
                note: "Goes on her Defensive, which can be spammed fairly well. Quick note though, Assassin's g4 can only be spammed once per second, while Pyromancer's g4 can be spammed every 0.7s"
            },
            {
                character: "Ancient",
                note: "Goes on her Defensive and Special, which can be reduced fairly quickly, and resets Special a lot by lategame. Also has the very low cd Defensive + r2 highroll. Ancient's g4 can only be spammed once per second, while Pyromancer's g4 can be spammed every 0.7s"
            },
        ],
        cope: [
            {
                character: "Wizard",
                note: "Has a good cope in o1 r1 e4, or g2e3 (but if Wizard has this, the game is over anyway), and is fairly good at base. Her usual item picks also favour Blackhole Charm"
            },
            {
                character: "Dancer",
                note: "Has a very good cope in e3 and a good cope in g2"
            },
            {
                character: "Defender",
                note: "Has a very good cope in o3 or e4"
            }

        ]
    },
    firescale: {
        title: "Firescale Corset",
        description: "All of your cooldowns are reduced by 3s. If you use your Defensive, this effect ends until the end of battle.",
        tier: "S+",
        summary: "Highly contested item, however, if this is your first cdr and there isn't rabbitluck in the team, you are the best user. Instantly puts primary at ogcd, e3 to 3s and works very nicely with the items you usually want to click",
        synergies: {
            items: [
                "E3",
                "R1",
                "O2",
                "E2",
                "Lion Charm",
                "Pidgeon Bow"
            ],
            note: "Any cdr puts your Primary to ogcd limit, and puts E3 and a lot of items into \"spammable inside Abyssal Flame\" range. I won't list every small cd item, but you want to be clicking these anyway, and Corset lets these pop off"
        },

        contest: [
            {
                character: "Druid",
                note: "Has very good payoff in s3, and is good at base"
            },
            {
                character: "Heavyblade",
                note: "Has very good payoffs for cdr, and can choose to never break Corset if necessary with her invuln Special"
            },
            {
                character: "Ancient",
                note: "While cdr is very strong on her, and Corset is still very strong at base, losing her Defensive is a significant downside in the long run as she has multiple build paths that can make Corset entirely irrelevant"
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "Has very good copes in r1 e2 e1 o3, and has an option with r3 to never have to break Corset"
            },
            {
                character: "Wizard",
                note: "Has very good copes in g2, or even r1/o3 gameplans. Also likes picking up cd items as part of her gameplan, however, you are usually priority for them"
            }
        ]
    },
    mermaid: {
        title: "Mermaid Scalemail",
        description: "All cooldowns are reduced by 2s. All loot and abilities with cooldowns start battles on a 8s cooldown.",
        tier: "S+",
        summary: "Highly contested item, however, if this is your first cdr and there isn't rabbitluck in the team, you are the best user after Ancient. Instantly puts primary at ogcd, e3 to 4s and works very nicely with the items you usually want to click",
        synergies: {
            items: [
                "E3",
                "R1",
                "O2",
                "E2",
                "Lion Charm",
                "Pidgeon Bow"
            ],
            note: "Any cdr puts your Primary to ogcd limit, and puts E3 and a lot of items into \"spammable inside Abyssal Flame\" range. I won't list every small cd item, but you want to be clicking these anyway, and Corset lets these pop off"
        },
        similar: [
            {
                character: "Ancient",
                note: "At base, just barely better on Ancient solely due to how disgusting a low cd defensive on her is. You are both the best users in the game"
            }
        ],
        contest: [
            {
                character: "Druid",
                note: "Has very good payoff in s3, and is good at base"
            },
            {
                character: "Heavyblade",
                note: "Has very good payoffs for cdr"
            },
        ],
        cope: [
            {
                character: "Defender",
                note: "Has very good copes in r1 e2 e1 o3"
            },
            {
                character: "Wizard",
                note: "Has very good copes in g2, or even r1/o3 gameplans. Also likes picking up cd items as part of her gameplan, however, you are usually priority for them"
            }
        ]
    },

    quartz: {
        title: "Quartz Shield",
        description: "Your Defensive's cooldown becomes 2 seconds longer. All other cooldowns become 2 seconds shorter.",
        tier: "S+",
        summary: "Highly contested item, however, if this is your first cdr and there isn't rabbitluck in the team, you are the best user. Instantly puts primary at ogcd, e3 to 4s and works very nicely with the items you usually want to click. The downside is almost always irrelevant",
        synergies: {
            items: [
                "E3",
                "R1",
                "O2",
                "E2",
                "Lion Charm",
                "Pidgeon Bow"
            ],
            note: "Any cdr puts your Primary to ogcd limit, and puts E3 and a lot of items into \"spammable inside Abyssal Flame\" range. I won't list every small cd item, but you want to be clicking these anyway, and Quartz lets these pop off"
        },

        contest: [
            {
                character: "Druid",
                note: "Has very good payoff in s3, and is good at base"
            },
            {
                character: "Heavyblade",
                note: "Has very good payoffs for cdr"
            },
            {
                character: "Ancient",
                note: "Most of her demand for cdr is on her Defensive, so the +2 is significant enough to make her no longer be a better user than you"
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "Has very good copes in r1 e2 e1 o3"
            },
            {
                character: "Wizard",
                note: "Has very good copes in g2, or even r1/o3 gameplans. Also likes picking up cd items as part of her gameplan, however, you are usually priority for them"
            }
        ]
    },
 

    divine_mirror: {
        title: "Divine Mirror",
        description: " 	Every 10 times you use an ability, deal 500 damage to all enemies.",
        tier: "S",
        summary: "Very highly contested item, and while you are not the best user at base (Grenadier is), you are close already. You will only get better while Grenadier tends to get worse, and the other low gcd characters don't get much better. Your Primary is already an ogcd ability, and your gameplan is usually to make it as spammable as possible, along with an e3 buy at some point, or even a g4. \n To be noted, Divine Mirror hits all enemies, screenwide",
        synergies: {
            items: [
                "Windbite Dagger",
                "S1",
                "O2",
                "E2",
                "E3",
                "G4",
                "E1",
            ],
            note: "Even with o2/cdr, s1 is a fine buy, just because s1's ogcd is 0.7s while the base ogcd is 1s. I hesitate to recommend e1 as a synergy, as you will find some form of cdr at some point, and with any cdr, e1 is just worse at ability spam than base Primary. However if you do find gcd reduction like Windbite, e1 is bis as it also gives a global 20% buff that applies to Mirror itself."
        },
        contest: [
            {
                character: "Spellsword",
                note: "Starts off slightly better than you at base, but doesn't scale much higher."
            },
            {
                character: "Bruiser",
                note: "Same as Spellsword"
            },
            {
                character: "Shadow",
                note: "Same as Spellsword"
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "s2 + s3 is almost as good as Pyro's peak, while being a gameplan Defender likes to commit to, and s2 is a fairly strong gem Defender wants to buy anyway"
            },
            {
                character: "Wizard",
                note: "s1 + s2 by itself is better than Pyro's peak, as long as the Wizard is content being stuck in 1 place while casting it, but even each gem individually is a fairly strong highroll with Mirror"
            },
            {
                character: "Hammermaid",
                note: "s1 + o2 is very fast, and she also has other fast gcd outs"
            },
            {
                character: "Assassin",
                note: "o2 s2 have fallen from grace, but these are still fairly fast gems. Not faster than you though."
            },
            {
                character: "Heavyblade",
                note: "Has a fair few low gcd gems"
            },
            {
                character: "Druid",
                note: "Has s1 I guess, but in this case you also have s1"
            },
            {
                character: "Grenadier",
                note: "Is still the best character at base to click Mirror, but it should really go on you instead, as her best gems make her average gcd way higher than you"
            }
        ]
    },

    thunderclap: {
        title: "Thunderclap Gloves",
        description: "All abilities have a 20% chance of dealing 200 damage to all enemies when used.",
        tier: "S",
        summary: "Highly contested item, and while you are not the best user at base (Grenadier is), you are close already. You will only get better while Grenadier tends to get worse, and the other low gcd characters don't get much better. Your Primary is already an ogcd ability, and your gameplan is usually to make it as spammable as possible, along with an e3 buy at some point, or even a g4. \n To be noted, Thunderclap Glove hits all enemies, screenwide. This is S+ with Rabbitluck.",
        synergies: {
            items: [
                "Windbite Dagger",
                "S1",
                "O2",
                "E2",
                "E3",
                "G4",
                "E1",
            ],
            note: "Even with o2/cdr, s1 is a fine buy, just because s1's ogcd is 0.7s while the base ogcd is 1s. I hesitate to recommend e1 as a synergy, as you will find some form of cdr at some point, and with any cdr, e1 is just worse at ability spam than base Primary. However if you do find gcd reduction like Windbite, e1 is bis as it also gives a global 20% buff that applies to Gloves itself."
        },
        similar: [
            {
                character: "Wizard",
                note: "While she can't spam out abilities as fast as you, she has 12 seconds out of 20 of access to innate Rabbitluck with g4, which far outpaces non rl ability spam. s1 + s2 by itself is better than Pyro's peak, as long as the Wizard is content being stuck in 1 place while casting it, but even each gem individually is a fairly strong highroll with Gloves."
            }
        ],
        contest: [
            {
                character: "Spellsword",
                note: "Starts off slightly better than you at base, but doesn't scale much higher."
            },
            {
                character: "Bruiser",
                note: "Same as Spellsword"
            },
            {
                character: "Shadow",
                note: "Same as Spellsword"
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "s2 + s3 is almost as good as Pyro's peak, while being a gameplan Defender likes to commit to, and s2 is a fairly strong gem Defender wants to buy anyway"
            },

            {
                character: "Hammermaid",
                note: "While o2 will not work, s1 is very fast, and she also has other fast gcd outs, while also having innate access to Rabbitluck"
            },
            {
                character: "Assassin",
                note: "o2 s2 have fallen from grace, but these are still fairly fast gems. Not faster than you though."
            },
            {
                character: "Heavyblade",
                note: "Has a fair few low gcd gems"
            },
            {
                character: "Druid",
                note: "Has s1 I guess, but in this case you also have s1"
            },
            {
                character: "Grenadier",
                note: "Is still the best character at base to click Gloves, but it should really go on you instead, as her best gems make her average gcd way higher than you"
            }
        ]
    },

    katana: {
        title: "Golden Katana",
        description: "Your Primary and Secondary have a 5% chance to deal 100 damage 5 times to a large radius around your targeted enemy when used.",
        tier: "Rabbitluck cope",
        summary: "Not a very contested item since its ev is half of Sparrow Feather. Because of how luck works, this maxes out at 10% with any luck increase, so it's pretty bad without Rabbitluck, but S+ with. This is worth coping for, if there is a Dancer or a Hammermaid in the lobby, and sometimes Glittering Trumpet is in the same chest too.",
        synergies: {
            items: [
                "Windbite Dagger",
                "Kunoichi Hood",
                "S1",
                "O2",
                "E2",
                "E3",
                "G4",
                "E1",
            ],
            note: "Even with o2/cdr, s1 is a fine buy, just because s1's ogcd is 0.7s while the base ogcd is 1s. I hesitate to recommend e1 as a synergy, as you will find some form of cdr at some point, and with any cdr, e1 is just worse at ability spam than base Primary. However if you do find gcd reduction like Windbite, e1 is bis as it also gives a global 20% buff that applies to Gloves itself. \nSame with recommending g1, where because of how luck works, it just puts Katana at 10% which is not that good, and any other luck item can do the same"
        },
        give: [
            {
                character: "Wizard",
                note: "While she can't spam out abilities as fast as you, she has 12 seconds out of 20 of access to innate Rabbitluck with g4, which far outpaces non rl ability spam. s1 + s2 by itself is better than Pyro's peak, as long as the Wizard is content being stuck in 1 place while casting it, but even each gem individually is a fairly strong highroll with Katana. Wizard s1 + s2 + g4 + Katana is one of the strongest highrolls in the game that's reasonably achievable"
            }
        ],

        cope: [
            {
                character: "Defender",
                note: "s2 + s3 is almost as good as Pyro's peak, while being a gameplan Defender likes to commit to, and s2 is a fairly strong gem Defender wants to buy anyway"
            },

            {
                character: "Hammermaid",
                note: "While o2 will not work, s1 is very fast, and she also has other fast gcd outs, while also having innate access to Rabbitluck"
            },
            {
                character: "Assassin",
                note: "o2 s2 have fallen from grace, but these are still fairly fast gems. Not faster than you though."
            },
            {
                character: "Heavyblade",
                note: "Has a fair few low gcd gems"
            },
            {
                character: "Druid",
                note: "Has s1 I guess, but in this case you also have s1"
            },
            {
                character: "Grenadier",
                note: "Is still the best character at base to click Katana, but it should really go on you instead, as her best gems make her average gcd way higher than you"
            }
        ]
    },

    sparrow: {
        title: "Sparrow Feather",
        description: "Deals 50 damage to all enemies when your Primary or Secondary is used.",
        tier: "S",
        summary: "Very highly contested item, and while you are not the best user at base (Grenadier is), you are close already. You will only get better (for Primary + Secondary, peaking at around 0.4 average gcd/2.3 ability use per second without Windbite), while Grenadier tends to get worse, and the other low gcd characters don't get much better. Your Primary is already an ogcd ability, and your gameplan is usually to make it as spammable as possible. \n To be noted, Feather hits all enemies, screenwide",
        synergies: {
            items: [
                "Windbite Dagger",
                "Old Bonnet",
                "Haunted Gloves",
                "S1",
                "O2",
                "E2",
                "E3",
                "G4",
                "E1",
            ],
            note: "Even with o2/cdr, s1 is a fine buy, just because s1's ogcd is 0.7s while the base ogcd is 1s. I hesitate to recommend e1 as a synergy, as you will find some form of cdr at some point, and with any cdr, e1 is just worse at ability spam than base Primary. However if you do find gcd reduction like Windbite, e1 is bis as it also gives a global 20% buff that applies to Feather itself. \nWhile E3 doesn't directly affect Feather, it's still noted as a synergy as it's just free damage without eating gcd"
        },
        contest: [
            {
                character: "Wizard",
                note: "s1 + s2 is the fastest Feather proc in the game, as long as the Wizard is content being stuck in 1 place while casting it, but even each gem individually still matches if they're not better than you"
            },
            {
                character: "Hammermaid",
                note: "s1 + o2 is very fast at around 3.3 abilities procced per second, and she also has other fast gcd outs"
            },

        ],
        cope: [
            {
                character: "Bruiser",
                note: "Starts off slightly better than you at base, but doesn't scale much higher"
            },
            {
                character: "Defender",
                note: "s2 + s3 is almost as good as Pyro's peak, while being a gameplan Defender likes to commit to, and s2 is a fairly strong gem Defender wants to buy anyway"
            },

            {
                character: "Assassin",
                note: "o2 s2 have fallen from grace, but these are still fairly fast gems. Not faster than you though."
            },
            {
                character: "Heavyblade",
                note: "Has a fair few low gcd gems"
            },
            {
                character: "Druid",
                note: "Has s1 I guess, but in this case you also have s1"
            },
            {
                character: "Grenadier",
                note: "Just don't give Grenadiers this even if they pretend it's better on them, their average gcd goes way higher than most of the cast as soon as they buy any gem"
            }
        ]
    },

    chakram: {
        title: "Spinning Chakram",
        description: "Every 3 times you use an ability, deal 80 damage twice to your left and right.",
        tier: "A",
        summary: "Fairly contested item, and while you are not the best user at base (Grenadier is), you are close already. You will only get better while Grenadier tends to get worse, and the other low gcd characters don't get much better. Your Primary is already an ogcd ability, and your gameplan is usually to make it as spammable as possible, along with an e3 buy at some point, or even a g4. \n To be noted, Chakram's range is tiny so you will have to be very close to the enemy to let it hit",
        synergies: {
            items: [
                "Windbite Dagger",
                "Haunted Gloves",
                "S1",
                "O2",
                "E2",
                "E3",
                "G4",
                "E1",
            ],
            note: "Even with o2/cdr, s1 is a fine buy, just because s1's ogcd is 0.7s while the base ogcd is 1s. I hesitate to recommend e1 as a synergy, as you will find some form of cdr at some point, and with any cdr, e1 is just worse at ability spam than base Primary. However if you do find gcd reduction like Windbite, e1 is bis as it also gives a global 20% buff that applies to Chakram itself."
        },
        contest: [
            {
                character: "Spellsword",
                note: "Starts off slightly better than you at base, but doesn't scale much higher."
            },
            {
                character: "Bruiser",
                note: "Same as Spellsword"
            },
            {
                character: "Shadow",
                note: "Same as Spellsword"
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "s2 + s3 is almost as good as Pyro's peak, while being a gameplan Defender likes to commit to, and s2 is a fairly strong gem Defender wants to buy anyway"
            },
            {
                character: "Wizard",
                note: "s1 + s2 by itself is better than Pyro's peak, as long as the Wizard is content being stuck in 1 place while casting it, but even each gem individually is a fairly strong highroll with Chakram"
            },
            {
                character: "Hammermaid",
                note: "s1 + o2 is very fast, and she also has other fast gcd outs"
            },
            {
                character: "Assassin",
                note: "o2 s2 have fallen from grace, but these are still fairly fast gems. Not faster than you though."
            },
            {
                character: "Heavyblade",
                note: "Has a fair few low gcd gems"
            },
            {
                character: "Druid",
                note: "Has s1 I guess, but in this case you also have s1"
            },
            {
                character: "Grenadier",
                note: "Is still the best character at base to click Chakram, but it should really go on you instead, as her best gems make her average gcd way higher than you"
            }
        ]
    },

    bolt_staff: {
        title: "Bolt Staff",
        tier: "A",
        description: "Deals 150 damage to all enemies when you use your Special.",
        summary: "This is decent on you, but you should probably give it to someone else as you have gameplans that will pivot out of making full use of it. Still very strong at base, and pretty good into area 1 Subterra Sanctum or Churchmouse Streets",
        synergies: {
            items: [
                "Old Bonnet",
                "O2",
                "E2",
                "O3"
            ],
            note: "o3 is so bad, Bolt Staff alone is not really worth buying that terrible gem. Maybe next to nothing into a bad Sanctum matchup. o2 + s3 is kind of cute with Bolt Staff, o2 + e3 also fairly strong"
        },
        give: [
            {
                character: "Spellsword",
                note: "Spams her Special a lot at base without any downside, and her lategame tends towards Special spam anyway. Has 2 gem highrolls and is priority on Gemini, so this never really falls off on her. Is probably the best character to get this."
            },
            {
                character: "Hammermaid",
                note: "Spams special constantly, has g3, and is almost always the Bonnet priority, don't have to say much here"
            },
            {
                character: "Sniper",
                note: "Similar to Spellsword, but to a lesser degree"
            },
            {
                character: "Dancer",
                note: "Similar to Spellsword, but to a lesser degree"
            }
        ]
    },
    saltwater_staff: {
        title: "Saltwater Staff",
        tier: "someone should take these (support)",
        description: "Your Special grants Flash-Chr to nearby allies.",
        summary: "This is alright on you, but you should most likely give it to someone else as you have gameplans that will pivot out of making full use of it. Crucially, (without o3) it never lands on your Special itself, so you're usually just buffing your team far more than yourself",
        synergies: {
            items: [
                "O2",
                "E2",
                "O3"
            ],
            note: "o3 is so bad, Saltwater alone is not really worth buying that terrible gem unless you're content being a Flash Chr bot for your team. o2 + s3 is kind of cute with Bolt Staff, o2 + e3 also fairly strong"
        },
        give: [
            {
                character: "Spellsword",
                note: "Spams her Special a lot at base without any downside, and her lategame tends towards Special spam anyway. Has 2 gem highrolls and is priority on Gemini, so this never really falls off on her. Is probably the best character to get this."
            },
            {
                character: "Hammermaid",
                note: "Spams special constantly, has g3, don't have to say much here"
            },
            {
                character: "Sniper",
                note: "Similar to Spellsword, but to a lesser degree"
            },
            {
                character: "Dancer",
                note: "Similar to Spellsword, but to a lesser degree"
            }
        ]
    },

    book_of_cheats: {
        title: "Book of Cheats",
        tier: "S",
        description: "Your Special will have random, chaotic effects.",
        summary: "Highly contested, very strong item that you should probably leave to someone else. This item is strong enough that you might want to pivot out of your general gameplan just to get a more spammy Special.",
        synergies: {
            items: [
                "Old Bonnet",
                "O2",
                "E2",
                "O3"
            ],
            note: "O3 is terrible, but Book of Cheats is one of the few items that make it worth it. o2 + s3 is kind of cute with Bolt Staff, o2 + e3 also fairly strong. The Bonnet synergy is me being funny, but two of the effects do get boosted by Bonnet (200 > 250 and 50x3 > 250x3) and one gets nerfed (400 > 250 to all enemies)"
        },
        give: [
            {
                character: "Spellsword",
                note: "Spams her Special a lot at base without any downside, and her lategame tends towards Special spam anyway. Has 2 gem highrolls and is priority on Gemini, so this never really falls off on her. Also has a highroll with o2 because of the debuffs"
            },
            {
                character: "Hammermaid",
                note: "Spams special constantly, has g3, don't have to say much here"
            },
            {
                character: "Sniper",
                note: "Similar to Spellsword, but also has an additional boost in the debuffs being very strong on her due to o2 and s2."
            },
            {
                character: "Wizard",
                note: "Spams her Special a fair amount at base and has multiple strong highrolls to use Cheats very effectively. Even the classic g2 e3 is fairly fast at actually specialling and still very much likes the buffs, and that's usually the most irrelevance Cheats will fall into"
            },
        ],
        similar: [
            {
                character: "Defender",
                note: "You play more Specials than her at base, but she does have multiple highrolls that will make her spam it out very very fast and it never really gets irrelevant on her. Also opens the buy of a gem that's next to unpickable otherwise"
            },
            {
                character: "Dancer",
                note: "Similar to Spellsword, but to a lesser degree"
            }
        ]
    },
    clockwork_tome: {
        title: "Clockwork Tome",
        description: "Your Special has a 50% chance of giving you (8 seconds of) Haste",
        tier: "A",
        summary: "You really really like gcd reduction, but so do most characters, and the movement speed up isn't something you care about as much as others. Haste is highly contested, but Haste that requires you to spam Special should probably go on someone else.\n\nTo be noted, while Timespace set Haste stacks with random gen item Haste (like Book of Cheats) and character ability Haste (like Defender o4), it does not stack with other Timespace set Hastes (like Timewarp Wand) and only refreshes the timer",
        synergies: {
            items: [
                "O2",
                "E2",
                "Usagi Kamen",
                "Colorful Earrings",
                "Desert Earrings",
                "Sacred Bow",
                "Shrinemaiden's Kosode"
            ],
            note: "o2 + e3 is fast enough for Clockwork Tome to have very good uptime on Haste"
        },
        give: [
            {
                character: "Defender",
                note: "Really likes Haste for both the gcd reduction and the speed up. Defender is extremely gcd locked and Tome will never fall off on her as she will always have Special plays as a part of her gameplan"
            },
            {
                character: "Dancer",
                note: "Really likes Haste, for every reason: the gcd reduction, the speed up and the fact it's a buff. Tome also being a % proc item is something Dancer likes for similar reasons as you. She spams a lot of Specials at base and never really pivots out of it"
            },
            {
                character: "Wizard",
                note: "Likes Haste a lot, and Tome has pretty much perfect uptime on her, especially on the runs that need Tome the most, often on something like o4 e3"
            },
            {
                character: "Spellsword",
                note: "Likes Haste, and just always has perfect uptime on it"
            }

        ]
    },

    shinsoku: {
        title: "Shinsoku Katana",
        description: "Your Primary's GCD has a 50% chance to be 0.8s instead of its normal amount.",
        tier: "why",
        summary: "i mean... do i really need to write about this? The % doesn't even proc for % chance item purposes either, nor does it have any \"disabled item\" uses so this is literally useless in every single way. Just skip it so you can say you won with 5 items",

    },

    occult: {
        title: "Occult Dagger",
        description: "Your Secondary is 80% more powerful. 5s of cooldown is added to your Secondary.",
        tier: "don't do this",
        summary: "o2 does not work on itself don't try it. like technically there's the -5s cdr where occult is completely free but like i trust you will know to click it then",
    },

    lancer: {
        title: "Lancer Gauntlets",
        description: "All damage is increased by 30%. Your Primary and Secondary gain cooldowns of 2s.",
        tier: "niche",
        summary: "o2 does not work on itself don't try it. like technically there's the -2s cdr where Gauntlet is completely free but like i trust you will know to click it then. All damage does mean literally all damage, including loot and debuffs (INCLUDING bleed)",
    },

    ghost_spear: {
        title: "Ghost Spear",
        description: "Your Primary now only deals 10 damage, and applies (325) Ghostflame",
        tier: "niche",
        synergies: {
            items: [
                "Old Bonnet",
                "Darkglass Spear",
                "Witch's Cloak",
                "Venom Hood",
                "E2",
                "E1"
            ],
            note: "Ghostflame is affected by global % damage increase and buffs, so both E2's Abyssal Flame and E1 work on it. Darkglass Spear and Old Bonnet override the 10 damage."
        },
        summary: "Obvious usecase would be after Darkglass or Old Bonnet, where this is just free no downside +108~ dps. Otherwise this is ok maybe by like last chest if you have somehow managed to not find a single Primary item, or gem, or cdr in the whole game, since it does increase your Primary dps from 57~ to 111~. But I've seen way too many Pyromancers click this at random ass chest 1, slight dps increase for completely shooting your lategame. don't do that.",
    },

    midsummer: {
        title: "Midsummer Dress",
        description: "Your max HP is increased by 1. Ability or loot effects that temporarily slow your movement no longer affect you. Slightly increases movement speed.",
        tier: "unrankable (qol and other misc)",
        synergies: {
            items: [
                "Fairy Spear",
                "R1"
            ],
            note: "Dress cancels all slowdowns, this does include Fairy Spear. R1 does slow you down to 40% of your normal speed, so it's not nothing, but like come on."
        },

        summary: "i cannot believe i'm writing a separate note for this but don't take it unless no one has. I've had enough runs as Wizard or Defender with a Pyromancer begging me for Dress, when Pyromancer's slowdown is negligible compared to theirs. \n\nYour slow is negligible outside a spammable r1 (which is STILL better than the real slow characters), so it's way better to form good habits by just getting used to it\n\n Of course, if no one has clicked it and there's nothing to take, it's good, 1 max hp pretty good too.",
    },

    timewarp_wand: {
        title: "Timewarp Wand",
        description: "Your Secondary has a 40% chance of giving you (5 seconds of) Haste",
        tier: "S",
        summary: "Highly contested item as Haste is loved by almost the entire cast. However, you are almost always the priority on Wand, between gcd reduction being extremely valuable on you, the % chance being valuable on you and making Sacred Bow easier to pick than just \"generic cooldown item\" and you having permanent uptime on this for the full run.\n\nTo be noted, while Timespace set Haste stacks with random gen item Haste (like Book of Cheats) and character ability Haste (like Defender o4), it does not stack with other Timespace set Hastes (like Timewarp Wand) and only refreshes the timer",
        synergies: {
            items: [
                "Windbite Dagger",
                "Altair Dagger",
                "Usagi Kamen",
                "Colorful Earrings",
                "Desert Earrings",
                "Sacred Bow",
                "Shrinemaiden's Kosode"
            ],
            note: "Every secondary gem is better with Haste, so no point listing them"
        },
        contest: [
            {
                character: "Defender",
                note: "Really likes Haste for both the gcd reduction and the speed up. Defender is extremely gcd locked and Wand will never fall off on her as she will always have Secondary plays as a part of her gameplan"
            },
            {
                character: "Dancer",
                note: "Really likes Haste, for every reason: the gcd reduction, the speed up and the fact it's a buff. Wand also being a % proc item is something Dancer likes for similar reasons as you."
            },
            {
                character: "Wizard",
                note: "Likes Haste a lot, and Wand has very good uptime on her. Not as good of a user as Defender, Dancer and you, but likes it a lot nonetheless. She can also function as a % user, and usually gets first priority on buff items like Desert Earrings and Sacred Bow anyway."
            },

        ]
    },
    usagi_kamen: {
        title: "Usagi Kamen",
        description: "When a % chance succeeds, gain a random buff for 5s.",
        tier: "S+",
        summary: "Best of the items that proc on % chance activation. While it's not that insane at base, and can make you not insta click e3 on sight or have to click some terrible gems like g2, its payoff is completely bonkers. Buffs are multiplicative with % boost, so having 13890123 buffs is pretty good I think. I'm not going to list every character, but pretty much everyone has some access to % in their gems more or less, even if it's something as bad as Defender g3, and everyone can soak up % items to some extent. You just want that to be you.",
        synergies: {
            items: [
                "Desert Earrings",
                "Sacred Bow",
                "Shrinemaiden's Kosode",
                "S2",
                "O2",
                "G2",
                "S1"
            ],
            note: "While I do say it makes you not insta click e3 on sight, you might want to still do this, but it does come with the risk of you never seeing another % item or gem again, and then you've broken a very strong item. It's not that huge of an antisynergy, the chance you never see another % item is pretty low, but it is something to keep in mind. \n\nConversely, you might not have to be forced to buy something wretched like g2 just to activate Kamen, where g2 is a pretty good activator, but the gem really goes against what you usually want to be doing. G1 is technically an activator, but going from 50% to 60% is just not worth it, compared to being able to roll 50% twice for S1"
        },
        similar: [
            {
                character: "Dancer",
                note: "Also starts with % at base, has multiple gems with more % on them (and has the r2 Usagi highroll) and Usagi will usually never fall off on her. The reason I think you should still take Usagi is that it's better for 1 character to soak up all the % based items, and you want this to be you instead of Dancer"
            },
            {
                character: "Wizard",
                note: "People call me a coper for putting Wizard here, but it's because they straight up forget how the kit works. She starts with 30% on a spammable skill!!! And she has access to a 60% uptime innate Rabbitluck!!! All the snapshot buffs go on the charged Special (which is bigger than yours, on a character who wants to build a nuke Special), both on base kit and with g2. All three of her abilities's base numbers are bigger than yours, so buffs work nicer. Once again, the only reason you should be taking it, is because you want % based items to be on you."
            }
        ],
    },
    curse_talon: {
        title: "Curse Talon",
        description: "Your Secondary applies Curse",
        tier: "someone should take these (support)",
        summary: "Not much to say here, you are an inherently selfish character so you're probably not the one picking this leftover scrap up. But if you have nothing to click, don't leave this on the ground, teamwide 10% is a lot, and the Curses stack on each other as they're all different icons",
        synergies: {
            items: [
                "Artist Smock",
                "Painter's Beret"
            ],
            note: "While there's more synergies, those are items you don't really want to pick up, so I didn't list them, you can use your brain. Witch's Cloak and Venom Hood have no effect on Curse"
        },
    },
    raven_grimoire: {
        title: "Raven Grimoire",
        description: "Your Special applies Curse",
        tier: "someone should take these (support)",
        summary: "Not much to say here, you are an inherently selfish character so you're probably not the one picking this leftover scrap up. But if you have nothing to click, don't leave this on the ground, teamwide 10% is a lot, and the Curses stack on each other as they're all different icons",
        synergies: {
            items: [
                "Artist Smock",
                "Painter's Beret"
            ],
            note: "While there's more synergies, those are items you don't really want to pick up, so I didn't list them, you can use your brain. Witch's Cloak and Venom Hood have no effect on Curse"
        }
    },
    blackwing: {
        title: "Blackwing Staff",
        description: "Your Primary applies Curse",
        tier: "someone should take these (support)",
        summary: "Not much to say here, you are an inherently selfish character so you're probably not the one picking this leftover scrap up. But if you have nothing to click, don't leave this on the ground, teamwide 10% is a lot, and the Curses stack on each other as they're all different icons",
        synergies: {
            items: [
                "Artist Smock",
                "Painter's Beret"
            ],
            note: "While there's more synergies, those are items you don't really want to pick up, so I didn't list them, you can use your brain. Witch's Cloak and Venom Hood have no effect on Curse"
        }
    },
    opal_necklace: {
        title: "Opal Necklace",
        description: "Your Defensive applies Curse",
        tier: "someone should take these (support)",
        summary: "Not much to say here, you are an inherently selfish character so you're probably not the one picking this leftover scrap up. But if you have nothing to click, don't leave this on the ground, teamwide 10% is a lot, and the Curses stack on each other as they're all different icons",
        synergies: {
            items: [
                "Artist Smock",
                "Painter's Beret"
            ],
            note: "While there's more synergies, those are items you don't really want to pick up, so I didn't list them, you can use your brain. Witch's Cloak and Venom Hood have no effect on Curse"
        }
    },
    eternity_flute: {
        title: "Eternity Flute",
        description: "Every 12s, grants Haste to all allies",
        tier: "someone should take these (support)",
        summary: "Not much to say here, you are an inherently selfish character so you're probably not the one picking this leftover scrap up. But if you have nothing to click, don't leave this on the ground, teamwide Haste is very strong (Your Sniper player might not like it, but you can probably just tell them to suck it up because Haste is very strong on most other players). To be noted, while Timespace set Haste stacks with random gen item Haste (like Book of Cheats) and character ability Haste (like Defender o4), it does not stack with other Timespace set Hastes (like Timewarp Wand) and only refreshes the timer",
        synergies: {
            items: [
                "O2",
                "Sacred Bow",
                "Desert Earrings",
                "Shrinemaiden's Kosode"
            ],
            note: "While there's more synergies, those are items you don't really want to pick up, so I didn't list them, you can use your brain."
        }
    },

    metronome: {
        title: "Metronome Boots",
        description: "Your GCDs become 1.1s. Also moderately increases movement speed.",
        tier: "this exists",
        summary: "gcd reduction is good, but the -0.3 on your Special and -0.1 is not worth that much to you, nor do you have any gems or must have items that increase your gcd. Will override Windbite, so you gain almost nothing to potentially lose your single strongest item. On the other hand, the characters who do pick Metronome absolutely love the item",
        synergies: {
            items: [
                "Pocketwatch",
                "Winter Hat",
                "Twinstar Earrings",
                "Tough Gauntlet",
                "Mountain Staff",
                "Ruins Sword"
            ],
            note: "I list Mountain Staff as a synergy, but you aren't ever clicking Mountain Staff outside already having E3, in which case Boots is useless. Metronome Boots overrides everything except Berserk and Quickdraw (and technically Shinsoku Katana but like... why are you clicking that)"
        }
    },

    timemage: {
        title: "Timemage Cap",
        description: "Cooldowns less than or equal to 10s become 5s",
        tier: "niche",
        summary: "The characters who do pick Timemage absolutely love the item, so just leave it to them unless it's pretty obviously good on you",
        synergies: {
            items: [
                "O2",
                "E2",
                "E3",
                "Firescale Corset",
                "Quartz Shield",
                "Sacred Bow",
                "Starry Cloak",
            ],
            note: "I'm not going to list every 5-10s cd item, you get the idea. To be noted, if your Primary (or any cd) is already at 0s due to other cdr (like Corset), it will stay at 0s and not go to 5s. If you deactivate Corset, it will instantly go back to 5s though."
        }
    },

    gemini: {
        title: "Gemini Necklace",
        description: "Your Special and Defensive have a 30% chance of instantly resetting when used.",
        tier: "niche",
        summary: "This is pretty terrible on you, your base Special is just not worth playing uncharged, and your only big Special gem is non resettable. Most characters use this decent to amazingly so just leave it to them. That being said, with Rabbitluck, this acts like a discount g4 while you can also add other defensive's effects",
        synergies: {
            items: [
                "O4",
                "R4",
                "Usagi Kamen",
                "Mimick Rabbitfoot"
            ],
            note: "I'm not listing out more luck items, you can use your brain. (With rabbitluck or luck boosting items) R4 very strong, O4 also decent. Same synergies as g4 apply"
        }
    },

    chrome_shield: {
        title: "Chrome Shield",
        description: "Using your Defensive will grant you (8 seconds of) Haste",
        tier: "S",
        summary: "Highly contested item as Haste is loved by almost the entire cast. You are always the priority if you have Rabbitluck G4, otherwise you might want to leave it for better users. To be noted, while Timespace set Haste stacks with random gen item Haste (like Book of Cheats) and character ability Haste (like Defender o4), it does not stack with other Timespace set Hastes (like Timewarp Wand) and only refreshes the timer",
        synergies: {
            items: [
                "G4",
                "E4",
                "O2",
                "Desert Earrings",
                "Sacred Bow",
                "Shrinemaiden's Kosode"
            ],
            note: "Every secondary gem is better with Haste, but O2 gets a special shoutout for making it faster for you to recast your Defensive. "
        },
        give: [
            {
                character: "Assassin",
                note: "Really likes Haste, and will pretty much always have full uptime on this. Also has high priority on buff based items"
            },
            {
                character: "Wizard",
                note: "Likes Haste a lot, and will have nearly full uptime on this. Also has high priority on buff based items"
            },


        ],
        contest: [
            {
                character: "Defender",
                note: "Really likes Haste for both the gcd reduction and the speed up. She also has 2 gems she likes to buy anyway that make it nearly perma uptime on her, and another that lets her have 2 Hastes at the same time"
            },
            {
                character: "Dancer",
                note: "Really likes Haste, for every reason: the gcd reduction, the speed up and the fact it's a buff. She also has 2 gems she likes to buy anyway that make it nearly perma uptime on her, and another that lets her have 2 Hastes at the same time"
            },


        ]
    },

    hawkfeather: {
        title: "Hawkfeather Fan",
        description: "Reduces your Special's cooldown by 2s.",
        tier: "this exists",
        summary: "Useless outside E3, like I would rather not have it on S3. It's strong on E3 though",
        synergies: {
            items: [
                "E3"
            ],
            note: "4s E3 does put it in spammable range for E2 purposes, and is of course stronger with more cdr"
        },
    },

    pidgeon_bow: {
        title: "Pidgeon Bow",
        description: "Every 3s, fires a projectile at your targeted enemy that deals 70 damage.",
        tier: "A- (o2 slop but good)",
        summary: "Pretty unassuming item, but it's just so nice. 1s cd with e2, 1.8s~ with o2, works very nicely with things you want to click anyway like Lion Charm or cdr",
        synergies: {
            items: [
                "E2",
                "O2",
                "Old Bonnet",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Greatsword Pendant",
                "Darkcloud Necklace",
                "Firescale Corset",
                "Mermaid Scalemail",
                "Dark Wings",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Quartz Shield",
                "Pajama Hat",
                "Comforting Coat",
                "Lion Charm",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "some of these are common to most items but like i wanted to say that this thing has like a million synergies, just a cute item"
        },
    },

    eaglewing_charm: {
        title: "Eaglewing Charm",
        description: "All your abilities deal 20 more damage. Significantly increases movement speed.",
        tier: "this exists",
        summary: "not much to say this is just ok, you don't actually hit that much with your abilities. also unlike bleed, doesn't scale with anything really",
        synergies: {
            items: [
                "E1",
                "S1",
                "S2",
                "S3"
            ],
            note: ""
        },
    },

    winged_cap: {
        title: "Winged Cap",
        description: "Grants a brief speed boost when your Secondary is used. Moderately increases movement speed.",
        tier: "this exists",
        summary: "not much to say. you go faster for movement items I guess",
        synergies: {
            items: [
                "Cloud Guard",
                "Crane Katana",
                "Falconfeather Dagger",
                "Tornado Staff",
                "Hermes Bow",
                "Talon Charm"
            ],
            note: "Crane Katana, Hermes Bow and Talon Charm are actually pretty nice dps items you want to take anyway so I guess there's that. Cloud Guard procs roughly in 3/4th the usual time of moving"
        },
    },

    thief_coat: {
        title: "Thief's Coat",
        description: "Every 10s, Gain Vanish and gain a brief speed boost when you use your Special. Moderately increases movement speed.",
        tier: "unrankable (qol and other misc)",
        summary: "pretty nothing for dps, but very strong for survival. Unlike most characters with an easily accessible Special, your usual builds means you don't have that much damage tied to your Special, so if you predict an upcoming mech is particularly suspicious due to corpses or something, you can hold onto your Special for an extra iframe",
        synergies: {
            items: [
                "Timemage Cap",
                "O2"
            ],
            note: "technically s4 is a synergy as it means you can Special into Primary into another attack to have the +30% on the second attack too, but like you aren't ever using Coat for its dps. Vanish does increase ALL damage dealt while you're vanished without consuming it, including loot, debuffs (bleed too) and r4, so there's that"
        },
    },

    sleeping_greatbow: {
        title: "Sleeping Greatbow",
        description: "Every 6s, fires a slow-moving projectile at your targeted enemy that deals 200 damage.",
        tier: "A- (o2 slop but good)",
        summary: "A worse version of Pidgeon Bow, with technically higher base dps. Similar to that, works nicely with things you want to click anyway like Lion Charm or cdr. Cdr doubly good as it puts it into E2 spammable range",
        synergies: {
            items: [
                "E2",
                "O2",
                "Old Bonnet",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Greatsword Pendant",
                "Darkcloud Necklace",
                "Firescale Corset",
                "Mermaid Scalemail",
                "Dark Wings",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Quartz Shield",
                "Pajama Hat",
                "Comforting Coat",
                "Lion Charm",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "some of these are common to most items but like i wanted to say that this thing has like a million synergies just like Pidgeon Bow. It can miss if the enemy moves when it has been fired, they weren't kidding about it being a slow moving projectile"
        },
    },

    crescentmoon_dagger: {
        title: "Crescentmoon Dagger",
        description: "Every 10s, your Secondary will deal an additional 400 damage on hit.",
        tier: "A- (o2 slop but good)",
        summary: "A worse version of Pidgeon Bow, with technically higher base dps. Similar to that, works nicely with things you want to click anyway like Lion Charm or cdr. This isn't aoe even if your Secondary hits multiple targets, and just acts as single target 400 damage.",
        synergies: {
            items: [
                "O2",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Greatsword Pendant",
                "Darkcloud Necklace",
                "Firescale Corset",
                "Mermaid Scalemail",
                "Dark Wings",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Quartz Shield",
                "Pajama Hat",
                "Comforting Coat",
                "Lion Charm",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "some of these are common to most items but like i wanted to say that this thing has like a million synergies just like Pidgeon Bow."
        },
    },

    moon_pendant: {
        title: "Moon Pendant",
        description: "Every 12s, using your Special will deal 400 damage to enemies in a moderate radius around you.",
        tier: "A- (o2 slop but good)",
        summary: "A worse version of Pidgeon Bow, with technically higher base dps. Similar to that, works nicely with things you want to click anyway like Lion Charm or cdr. You do want to be in range to press this, but this radius is pretty big, and in aoe fights, any position where your Special hits will probably have this item hit everything too",
        synergies: {
            items: [
                "O2",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Greatsword Pendant",
                "Darkcloud Necklace",
                "Firescale Corset",
                "Mermaid Scalemail",
                "Dark Wings",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Quartz Shield",
                "Pajama Hat",
                "Comforting Coat",
                "Lion Charm",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "some of these are common to most items but like i wanted to say that this thing has like a million synergies just like Pidgeon Bow."
        },
    },

    nightstar_grimoire: {
        title: "Nightstar Grimoire",
        description: "Every 25s, deal 900 damage to all enemies",
        tier: "B (o2 slop but mid)",
        summary: "This thing has terrible base dps and almost no one wants to click this. Good thing you have o2 and claim on cdr, Miner's Headlamp, the loot boosting items and Obsidian Rod",
        synergies: {
            items: [
                "O2",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Greatsword Pendant",
                "Darkcloud Necklace",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "Headlamp is not usually that insane on you, but items like Nightstar make it insane. o2 Headlamp alone puts Grimoire at around 11s~ cd. Another major reason you might click this is to see Obsidian Rod and have it instantly +250."
        },
    },

    pajama_hat: {
        title: "Pajama Hat",
        description: "Defensive and loot cooldowns are shortened by 2s.",
        tier: "A",
        summary: "Pretty unassuming item, but the -2cd on loot puts a lot of loot into E2 spammable range, and just generally having a lower cd makes o2 way more effective. This also has the additional bonus of not being contested almost at all, other than exactly Ancient",
        synergies: {
            items: [
                "O2",
                "E2"

            ],
            note: "I'm not going to list out every item with a cd, I trust you to figure it out"
        },
        similar: [
            {
                character: "Ancient",
                note: "While you love the \"-2cd on loot\" part of this text, Ancient loves the \"-2cd on Defensive\" part. Ancient mostly takes cdr just for her Defensive, and this directly affects that. A 2s E4 is just obscene on Ancient and a 4s S4 is pretty strong, however outside that, you will have the stronger effect."
            }
        ]
    },

    lullaby_harp: {
        title: "Lullaby Harp",
        description: "Every 10s, resets Defensive cooldowns for you and all allies.",
        tier: "A- (o2 slop but good)",
        summary: "As an inherently selfish character, you probably don't want to waste an item slot on a support item, however, you are one of the best characters to pick this as you're usually equipped with all the lobby's cdr and have access to o2. Being able to see the timer tick in your hotbar to know when to throw out your Defensive for dps is another good bonus",
        synergies: {
            items: [
                "O2",
                "R4",
                "O4",
                "S4",
                "Timemage Cap",
                "Mermaid Scalemail",
                "Quartz Shield",
                "Pajama Hat",
                "Caver's Cloak",
                "Sharpedged Shield"
            ],
            note: "technically Firescale Corset is also a synergy but you can guess the obvious problem with that for yourself. I'm also not going to list out every Defensive triggered item, but you can use your brain"
        },
    },

    stuffed_rabbit: {
        title: "Stuffed Rabbit",
        description: "Increases Special damage by 20%. Every 12s, using your Special will grant you invulnerability for 3s. Starts battle on cooldown.",
        tier: "unrankable (qol and other misc)",
        summary: "it's eh for dps, but very strong for survival. Unlike most characters with an easily accessible Special, your usual builds means you don't have that much damage tied to your Special, so if you predict an upcoming mech is particularly suspicious due to corpses or something, you can hold onto your Special for an extra iframe",
        synergies: {
            items: [
                "O2",
                "Firescale Corset",
                "Greysteel Shield",
                "Butterfly Hairpin",
                "Maid Outfit",
                "Storm Petticoat",
                "Caver's Cloak",
                "Polar Coat"

            ],
            note: "I'm not going to list every cdr item, I believe in you to figure them out"
        },
    },

    nightingale_gown: {
        title: "Nightingale Gown",
        description: "Every 15s, Omegacharge your Special.",
        tier: "this exists",
        summary: "Cute with o2 e3, but like just leave it to other classes, who want access to Omegacharge infinitely more than you do, you and Wizard are the only characters with access to innate Omegacharge on your Special in the first place",
        synergies: {
            items: [
                "O2",
                "E3",
                "Meteor Staff",
                "Mountain Staff",
                "Obsidian Rod"

            ],
            note: "I'm not going to list every cdr item, I believe in you to figure them out"
        },
    },

    vampiric_dagger: {
        title: "Vampiric Dagger",
        description: "Your Secondary inflicts Bleed",
        tier: "A-",
        summary: "While you don't multihit much at base, most of your loot items will be dealing your damage for you, which usually come as a death by a thousand cuts. Something to be noted about Bleed is that even besides the explicit debuff synergies, it scales with levels, buffs (like Abyssal Flame) and global % modifiers (like E1), and will scale literally everything which includes loot and other debuffs. \n\n In a lobby, Bleed will have the full value on the holder, and (Bleed Value/Number of Players) on everyone else. This means Bleed is highly contested, as almost every character likes Bleed and wants to have the full Bleed value on themselves.\n\n If you have something else to click, best leave Bleed to other characters, as having synergistic loot damage is more important to you than a damage amplifier",
        synergies: {
            item: [
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace",
                "E2",
                "E1"
            ],
            note: "too many things, bleed good, but these are specifically the items other than generic buffs and % modifier that increase Bleed value. Bleed also has debuff synergy with Artist Smock or whatever, but again, too many synergies, Bleed good."
        },
    },

    leech_staff: {
        title: "Leech Staff",
        description: "Your Primary inflicts Bleed",
        tier: "A-",
        summary: "While you don't multihit much at base, most of your loot items will be dealing your damage for you, which usually come as a death by a thousand cuts. Something to be noted about Bleed is that even besides the explicit debuff synergies, it scales with levels, buffs (like Abyssal Flame) and global % modifiers (like E1), and will scale literally everything which includes loot and other debuffs. \n\n In a lobby, Bleed will have the full value on the holder, and (Bleed Value/Number of Players) on everyone else. This means Bleed is highly contested, as almost every character likes Bleed and wants to have the full Bleed value on themselves.\n\n If you have something else to click, best leave Bleed to other characters, as having synergistic loot damage is more important to you than a damage amplifier",
        synergies: {
            item: [
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace",
                "E2",
                "E1"
            ],
            note: "too many things, bleed good, but these are specifically the items other than generic buffs and % modifier that increase Bleed value. Bleed also has debuff synergy with Artist Smock or whatever, but again, too many synergies, Bleed good."
        },
    },

    bloody_bandage: {
        title: "Bloody Bandage",
        description: "Your Defensive inflicts Bleed",
        tier: "A-",
        summary: "While you don't multihit much at base, most of your loot items will be dealing your damage for you, which usually come as a death by a thousand cuts. Something to be noted about Bleed is that even besides the explicit debuff synergies, it scales with levels, buffs (like Abyssal Flame) and global % modifiers (like E1), and will scale literally everything which includes loot and other debuffs. \n\n In a lobby, Bleed will have the full value on the holder, and (Bleed Value/Number of Players) on everyone else. This means Bleed is highly contested, as almost every character likes Bleed and wants to have the full Bleed value on themselves.\n\n If you have something else to click, best leave Bleed to other characters, as having synergistic loot damage is more important to you than a damage amplifier",
        synergies: {
            item: [
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace",
                "E2",
                "E1"
            ],
            note: "too many things, bleed good, but these are specifically the items other than generic buffs and % modifier that increase Bleed value. Bleed also has debuff synergy with Artist Smock or whatever, but again, too many synergies, Bleed good."
        },
    },

    bloodhound_greatsword: {
        title: "Bloodhound Greatsword",
        description: "Every 12s, slices the air around you dealing 380 damage and applying Bleed to nearby enemies.",
        tier: "A- (o2 slop but good)",
        summary: "While you don't multihit much at base, most of your loot items will be dealing your damage for you, which usually come as a death by a thousand cuts. Something to be noted about Bleed is that even besides the explicit debuff synergies, it scales with levels, buffs (like Abyssal Flame) and global % modifiers (like E1), and will scale literally everything which includes loot and other debuffs. \n\n In a lobby, Bleed will have the full value on the holder, and (Bleed Value/Number of Players) on everyone else. This means Bleed is highly contested, as almost every character likes Bleed and wants to have the full Bleed value on themselves.\n\n While most Bleed you can choose to leave to other characters, this one IS loot damage, so you prefer to click this over the other Bleed items",
        synergies: {
            item: [
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace",
                "E2",
                "E1"
            ],
            note: "Too many things that synergise with Bleed, but these are specifically the items other than generic buffs and % modifier that increase Bleed value. Bleed also has debuff synergy with Artist Smock or whatever, but again, too many synergies, Bleed good. And then too many things that synergise with loot damage, I trust you to figure them out. \n\nTo be noted though, debuffs (other than Spellsword's Hexes) will not refresh, and you have to wait for the timer to end to reapply it, so while at base this item just reapplies itself, cdr/o2 might make the reapplication fucky"
        },
    },

    reaper_cloak: {
        title: "Reaper Cloak",
        description: "Your Defensive additionally deals 100 damage 3 times to enemies facing away from you. Slightly increases movement speed.",
        tier: "Rabbitluck cope",
        summary: "Defensive spam, not much to say here. S+ and you just click this over everyone else if you have G4 with Rabbitluck. \n\nTo be noted, summons are always backstabbed, spinning enemies (like Avy) are always backstabbed, and phase 2 of bosses is always backstabbed.",
        synergies: {
            items: [
                "Rabbitluck G4",
                "O2",
                "E4",
                "G4",
                "Kunoichi Hood",
                "Shadow Bracelet"
            ],
            note: "While not as strong as Rabbitluck G4, even regular G4/E4 with your bread and butter S1/O2/E3 is still extremely fast at proccing this. A reminder that G4 depends on how fast you proc your other abilities, so of course the usual synergies that apply to making you a fast spammer, apply to Reaper Cloak.\n\n Technically Gemini Necklace is a synergy but... you're not clicking that item most of the time. All the usual loot synergies apply etc"
        },
        give: [
            {
                character: "Ancient",
                note: "Her lategame is always based around having a low cd Defensive"
            },

            {
                character: "Assassin",
                note: "Has a very spammable Defensive"
            },

        ]
    },

    wolf_hood: {
        title: "Wolf Hood",
        description: "Every 6 seconds when you use your Primary, deal 250 damage to enemies facing away from you. Moderately increases movement speed.",
        tier: "A- (o2 slop but good)",
        summary: "A worse version of Pidgeon Bow, with technically higher base dps. Similar to that, works nicely with things you want to click anyway like Lion Charm or cdr. Cdr doubly good as it puts it into E2 spammable range",
        synergies: {
            items: [
                "E2",
                "O2",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Greatsword Pendant",
                "Darkcloud Necklace",
                "Firescale Corset",
                "Mermaid Scalemail",
                "Dark Wings",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Quartz Shield",
                "Pajama Hat",
                "Comforting Coat",
                "Lion Charm",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "some of these are common to most items but like i wanted to say that this thing has like a million synergies just like Pidgeon Bow. \n\n To be noted, summons are always backstabbed, spinning enemies (like Avy) are always backstabbed, and phase 2 of bosses is always backstabbed"
        },
    },

    blood_vial: {
        title: "Blood Vial",
        description: "At the start of each fight, inflict all enemies with Sap",
        tier: "someone should take these (support)",
        summary: "As an inherently selfish character, you probably don't want to waste an item slot on a support item, however, if you did end up clicking either of Venom Hood or Witch's Cloak or Darkcloud Necklace, probably click this, just because of how strong the boost is for your team. Unlike Bleed, the full value of Sap is on every player. Like Bleed, it scales off of global % and levels, and scales every other debuff too",
        synergies: {
            items: [
                "E1",
                "Venom Hood",
                "Darkcloud Necklace",
                "Witch's Cloak",
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Blood Vial counts as a \"disabled\" item for the purposes of Fanciful Book and Apple Plate. Sap will unfortunately only apply once and disable, so it's useless in Mell and Tassha"
        },
    },

    black_wakizashi: {
        title: "Black Wakizashi",
        description: "Your Primary has a 30% chance of dealing an additional 3 blows, dealing 50 damage each, in a radius around your target enemy.",
        tier: "A-",
        summary: "Your gameplan revolves around spamming out as many Primaries as possible, and with any cdr, usually only Wizard can hit faster than 0.7s (Pyromancer s1's ogcd). Grenadier can technically match this, but her best primary gems put her at much higher average gcd. More importantly, you want all % procs that will be relevant to you throughout the game, to go on you instead of another character",
        synergies: {
            items: [
                "O2",
                "E2",
                "E1",
                "Haunted Gloves",
                "Kunoichi Hood",
                "Shadow Bracelet",
                "Darkcloud Necklace",
                "Usagi Kamen",
                "Colorful Earrings"
            ],
            note: "I'm not going to list every % proc item, but another cute thing about having an external % proc is that you can now easily buy E3 without having to worry about cutting off your innate %. To be noted, this procs on use and not on hit, so if somehow you have a 0 damage primary, it will still work"
        },
        contest: [
            {
                character: "Assassin",
                note: "Likes having % items on her for similar reasons as you and most of her gcd tends to go on Primary. She used to have your niche of being able to take every item and then dealing the entire team's dps, but you just do it better now."
            },
            {
                character: "Grenadier",
                note: "While her average gcd tends to go very high as soon as she gets any good Primary gem, she still has s2 to bring it back down and is technically the best user at base. You still want to take this for yourself just to pool % on yourself."
            },
            {
                character: "Wizard",
                note: "Worse than the other two listed at base with her 1.5s gcd Primary, but has a pretty strong highroll out at either g4 or s1. Her s1 outpaces yours by a margin, however is more annoying to use without support."
            }
        ]
    },

    assassin_knife: {
        title: "Assassin's Knife",
        description: "Your Secondary has a 30% chance of dealing an additional 2 blows, dealing 50 damage each, in a radius around your target enemy.",
        tier: "A-",
        summary: "Your gameplan revolves around you being able to spam Secondary as much as possible. More importantly, you want all % procs that will be relevant to you throughout the game, to go on you instead of another character",
        synergies: {
            items: [
                "E3",
                "Windbite Dagger",
                "Haunted Gloves",
                "Kunoichi Hood",
                "Shadow Bracelet",
                "Darkcloud Necklace",
                "Usagi Kamen",
                "Colorful Earrings"
            ],
            note: "I'm not going to list every % proc item, but another cute thing about having an external % proc is that you can now easily buy E3 without having to worry about cutting off your innate %. E3 also doubly acts as a synergy as it leaves way more gcd time to go on Secondary (now the only ability that uses all your gcd time).\n\nTo be noted, this procs on use and not on hit, so if you have a 0 damage Secondary, it will still work"
        },
        contest: [
            {
                character: "Dancer",
                note: "Likes having % items on her for similar reasons as you, but does it way worse than you as her Secondary's gcd is far more contested than yours"
            },
        ],
        cope: [
            {
                character: "Wizard",
                note: "Has a very strong highroll out in either s2 or g4, and her s2+g4 outpaces any usage you could have of this, let alone her s1+s2+g4."
            },
            {
                character: "Defender",
                note: "Has a decent highroll out in s2, but unlike Wizard, doesn't really have much of a future in a % based gameplan"
            }
        ],
    },

    ninjutsu_scroll: {
        title: "Ninjutsu Scroll",
        tier: "A-",
        description: "Your Special has a 30% chance of dealing an additional 3 blows, dealing 150 damage each, in a radius around your target enemy.",
        summary: "This is decent on you, but you should probably give it to someone else as you have gameplans that will pivot out of making full use of it. Still strong at base and of course has a % attached to it",
        synergies: {
            items: [
                "Kunoichi Hood",
                "Shadow Bracelet",
                "O2",
                "E2",
                "O3"
            ],
            note: "o3 is so bad, Ninjutsu Scroll alone is not really worth buying that terrible gem. Maybe next to nothing into a bad matchup. o2 + s3 is kind of cute with Ninjutsu Scroll, o2 + e3 also fairly strong. Having external % to allow you to freely click E3 without losing innate % also very nice"
        },
        give: [
            {
                character: "Spellsword",
                note: "Spams her Special a lot at base without any downside, and her lategame tends towards Special spam anyway. Has 2 gem highrolls and is priority on Gemini, so this never really falls off on her. Is probably the best character to get this."
            },
            {
                character: "Hammermaid",
                note: "Spams special constantly, has g3, don't have to say much here"
            },
            {
                character: "Sniper",
                note: "Similar to Spellsword, but to a lesser degree"
            },
            {
                character: "Dancer",
                note: "Similar to Spellsword, but to a lesser degree. Also likes % items for similar reasons to you"
            }
        ]
    },

    throwing_dagger: {
        title: "Throwing Dagger",
        description: "Every 5s, fires a projectile at your targeted enemy that deals 120 damage. Cooldown resets every time you use your Special.",
        tier: "A- (o2 slop but good)",
        summary: "A worse version of Pidgeon Bow, with slightly higher base dps. Similar to that, works nicely with things you want to click anyway like Lion Charm or cdr. Cdr doubly good as it puts it into E2 spammable range. While you want this because it's a cd item, other characters want it as it's a special spam item",
        synergies: {
            items: [
                "E2",
                "O2",
                "Old Bonnet",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Greatsword Pendant",
                "Darkcloud Necklace",
                "Firescale Corset",
                "Mermaid Scalemail",
                "Dark Wings",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Quartz Shield",
                "Pajama Hat",
                "Comforting Coat",
                "Lion Charm",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "some of these are common to most items but like i wanted to say that this thing has like a million synergies just like Pidgeon Bow. e3 + o2 also fairly fast at proccing this, and while o2 + s3 and o3 are technically synergies for this too, the item isn't strong enough to build around special spam just to use it"
        },
        similar: [
            {
                character: "Spellsword",
                note: "Spams her Special a lot at base without any downside, and her lategame tends towards Special spam anyway. Has 2 gem highrolls and is priority on Gemini, so this never really falls off on her."
            },
            {
                character: "Hammermaid",
                note: "Spams special constantly, has g3, don't have to say much here"
            },
            {
                character: "Sniper",
                note: "Similar to Spellsword, but to a lesser degree"
            },
            {
                character: "Dancer",
                note: "Similar to Spellsword, but to a lesser degree. Also has a funny highroll in o3 to make it a 1s item"
            }
        ]
    },

    shadow_bracelet: {
        title: "Shadow Bracelet",
        description: "Abilities and loot that hit more than once deal 30 more damage.",
        tier: "A-",
        summary: "Nearly doubles your Secondary, but more importantly is a lot of damage on any of your loot that multihits",
        synergies: {
            note: "too lazy to list synergies, s2 and s3 works but that's obvious, I trust you to use your brain for what loot works and what doesn't"
        },
        similar: [
            {
                character: "Spellsword",
                note: "Works on all her abilities"
            },
            {
                character: "Assassin",
                note: "Works on her Primary and makes her strongest Primary gem better, and a lot of her Secondary gems better. She also likes dealing damage off of loot like you, which is a boost she gets too"
            },

            {
                character: "Dancer",
                note: "Has multihit on both her Primary and Secondary, which gets the bonus boosted with Charge. Also has several highrolls off of Bracelet"
            }
        ]
    },

    tabi: {
        title: "Shinobi Tabi",
        description: "Standing still will cause you to Vanish (for 5s) and resets your Special. Available every 8s. Starts battle on cooldown. Slightly increases movement speed.",
        tier: "unrankable (qol and other misc)",
        summary: "i mean. You will only click this for the insane amount of survival it gives you. Terrible for dps, while half the cast really wants this for the dps and will still use the survival fine. I'm not even going to bother with listing characters who you give this up to, because it's pretty much everyone. You just never want to be using uncharged Special. A big Obsidian Rod is one of the only times you might want to end up contesting for it and even then maybe just leave it to someone else",
        synergies: {
            items: [
                "O2",
                "Pajama Hat",
                "Firescale Corset",
            ],
            note: "Any cdr will make you nearly permanently invincible (Corset is just permanent) as long as you deal no damage. Technically s4 and Smoke Shield are synergies, letting you use more abilities in Vanish but like..."
        }
    },

    kunoichi_hood: {
        title: "Kunoichi Hood",
        description: "Your abilities do 15 more damage. Your loot does 50 more damage. Slightly increases movement speed.",
        tier: "A",
        summary: "50 whole ass damage on your loot holy crap. Also minor boost on all your abilities when you throw out a million a second, but 50 whole ass damage on your loot. Some characters like to multihit more, but the +50 on loot is rarer and matters way more than the minor +15 part",
        synergies: {
            note: "too lazy to list synergies, s2 and s3 are more boosted than usual but that's obvious, I trust you to use your brain for what loot works and what doesn't"
        },
    },

    dragonhead_spear: {
        title: "Dragonhead Spear",
        description: "Your Primary is 40% more powerful, but gains a cooldown of 3s. Also slightly reduces movement speed.",
        tier: "don't do this",
        summary: "It's not that hard to make this usable, but 40% is too little of a boost for all that effort and making a lot of your strongest items terrible. Vega Spear is 70%, is infinitely easier to make usable and opens a few cool stuff. You don't really want to be wasting a slot on 40% and the additional cd makes all your usual cdr items infinitely worse. While I do prefer clicking slightly worse items that are at least usable on Pyro when they're completely unpickable on others (like Vega Spear), this item is just not worth your effort",
        synergies: {
            items: [
                "Rabbitluck G4",
                "R2",
                "G2",
                "O1",
                "R1"

            ],
            note: "usually only pickable if you have g2/r2 or Rabbitluck, but also like, click literally anything else"
        },
    },

    greysteel_shield: {
        title: "Greysteel Shield",
        description: "Your Defensive has a 30% larger radius. Invulnerability effects last 1s longer.",
        tier: "this exists",
        summary: "why would you click this. i mean it's not negative but like...",
    },

    granite_greatsword: {
        title: "Granite Greatsword",
        description: "Every 16s, slices a large radius around you dealing 700 damage.",
        tier: "B (o2 slop but mid)",
        summary: "This thing has decent base dps but the range is fairly small and almost no one really loves click this. Good thing you have o2 and claim on cdr, Miner's Headlamp, the loot boosting items and Obsidian Rod",
        synergies: {
            items: [
                "O2",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Greatsword Pendant",
                "Darkcloud Necklace",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "Headlamp is not usually that insane on you, but items like Granite make it insane. o2 Headlamp alone puts Granite at around 7s~ cd. Another major reason you might click this is to see Obsidian Rod and have it instantly +160."
        },
    },

    stonebreaker_staff: {
        title: "Stonebreaker Staff",
        description: "Your Special's cooldown is increased by 2s, but deals 40% more damage.",
        tier: "B",
        summary: "Completely free 40% at base, however you don't really care about Special in the long term, and it's a negligible dps increase for E3 while also shutting off some cdr E3 E2 line. Unless you will be Specialling till lategame (for example with Obsidian Rod, or with Rabbitluck), this is usually just not worth an item slot, especially when a different character would love 40% boost.",
        synergies: {
            items: [
                "O2",
                "G2",
                "Obsidian Rod",
                "Rabbitluck G4"
            ],
        },
    },

    tough_gauntlet: {
        title: "Tough Gauntlet",
        description: "Your abilities and loot all deal 30% more damage, but all GCDs are 0.2s longer.",
        tier: "A-",
        summary: "global 30% not much more to say. Goes on whoever wants it tbh, global 30% does mean it applies on your various loot too, but you would rather have an actual item because the downside is fairly real on you.",
    },

    obsidian_hairpin: {
        title: "Obsidian Hairpin",
        description: "Increases Special damage by 20%. Whenever you gain invulnerability, your Special has a 50% chance of resetting.",
        tier: "don't do this",
        summary: "This is pretty terrible on you, your base Special is just not worth playing uncharged, and your only big Special gem is non resettable. A lot of characters use this decent to amazingly so just leave it to them. Technically I should put this in niche as you can end up with something Special spammy, and somehow have Garnet Staff too, but like come on",
        give: [
            {
                character: "Defender",
                note: "has r3."
            },
        ]
    },

    rockdragon: {
        title: "Rockdragon Mail",
        description: "Your movement speed is slightly reduced. \nEvery 30 seconds, your Defensive will grant you Dragonskin (for 10 seconds). \nCooldown cannot be reset by ability or loot effects.",
        tier: "unrankable (qol and other misc)",
        summary: "honestly this should go to the o2 slop tier, 40% global buff for 10 whole seconds isn't bad at all, but you primarily click this for the iframe. To be noted, Dragonskin does not persist in Spell Manifest's Mirror sections and Merran's Time Slow sections",
        synergies: {
            items: [
                "O2",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Obsidian Rod"
            ],
            note: "Headlamp is not usually that insane on you, but items like Rockdragon make it insane. o2 Headlamp alone puts Rockdragon at around 13s~ cd. Another major reason you might click this is to see Obsidian Rod and have it instantly +300."
        }
    },

    iron_greaves: {
        title: "Iron Greaves",
        description: "Every 12s, standing still will grant brief (1 second) invulnerability and reset your Defensive. Movement speed is slightly reduced. Starts battle on cooldown.",
        tier: "unrankable (qol and other misc)",
        summary: "honestly this should go to the o2 slop tier, low cd defensive reset and iframe proc is decent damage, but you primarily click this for the iframe",
        synergies: {
            items: [
                "O2",
                "R4",
                "O4",
                "Obsidian Rod"
            ],
            note: "I don't want to list them separately as synergies but cdr with Timemage will put this at a 5s iframe on demand even without the Defensive reset. Greaves' own iframe is also 1 whole second, that's the same as your base iframe"
        }
    },

    volcano_spear: {
        title: "Volcano Spear",
        description: "Your Primary applies Burn",
        tier: "A",
        summary: "Decent at base at around 47 dps, but you are building around making your Primary big after all, so it gets much stronger later",
        synergies: {
            items: [
                "R2",
                "R1",
                "G2",
                "Darkglass Spear",
                "Giant Stone Club",
                "Vega Spear",
                "Flamedancer Dagger",
                "Crane Katana",
                "Waterfall Polearm",
                "Witch's Cloak",
                "Venom Hood",
                "Artist's Smock"
            ],
            note: "the other Primary buffs and % boosts are also synergies but they're not as good as these so I'm too lazy to list them. Youkai Bracelet also a synergy but like, when are you as Pyromancer clicking that. \n\nAlso too lazy to list debuff synergy items like Beret or other buffs, but Burn only cares about how much damage you dealt with your Primary and then adds on Curse's 10% boost (?? idk don't ask me why only Curse) Witch's Cloak, Venom Hood and Youkai Bracelet's debuff boosts. Nothing else affects Burn."
        },
        give: [
            {
                character: "Heavyblade",
                note: "Also wants to build around making her Primary big, and starts off with a way bigger base Primary than you. This of course only implies at base, it doesn't take much to have a better Volcano Spear than Heavyblade (like a single Darkglass Spear)"
            }
        ],
        similar: [
            {
                character: "Sniper",
                note: "Also wants to build around making her Primary big, has o2/s2 to boost this Burn, and usually has priority on Witch's Cloak/Youkai Bracelet/Venom Hood. Has innate access to Supercharge on her Primary at base, and Omegacharge with a gem. She also has some E1 cope available I guess"
            }
        ],
        contest: [
            {
                character: "Wizard",
                note: "I'm probably the only Wizard player who would put this as high as here, but the character starts off at a much higher base Primary than you and Sniper and has multiple build paths that boost her Primary way higher. Her e2 charges her already big ass Primary, her r1 is massive, her g1 gives her flow str, and all that is ignoring that she comes with innate damage buffs, one as large as 60% global"
            },
            {
                character: "Hammermaid",
                note: "Also wants to build around making her Primary big and starts off at a higher base Primary than you. She however isn't as item hungry as you and can afford to give it up"
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "Has a huge Primary in R1, in which case you might want to give it up to her"
            },
            {
                character: "Assassin",
                note: "Has a huge Primary in R1"
            },
            {
                character: "Bruiser",
                note: "Has E1 I guess but also who cares about Bruiser man, that character is not touching a single Primary item with you in the lobby"
            }
        ]
    },

    reddragon_blade: {
        title: "Reddragon Blade",
        description: "Your Secondary applies Burn",
        tier: "this exists",
        summary: "17 dps NOWAYING",
        synergies: {
            items: [
                "Timespace Dagger"
            ],
            note: "why are you even clicking this. it's not even that good with Timespace"
        }
    },

    meteor_staff: {
        title: "Meteor Staff",
        description: "Your Special applies Burn",
        tier: "A",
        summary: "Pretty good at base at around 65-130 dps depending on Primary rng, but this is a highly contested item that you should probably give someone else who uses it better. Pretty much every character has some form of cope available to them with this, so I won't bother listing them. That being said, O2 E3 O4 is a pretty strong Meteor combination, and that alone would allow you to start contesting this from actual Special users. If somehow you have Mountain Staff E3, you are also immediately first priority on Meteor",
        synergies: {
            items: [
                "O2",
                "E2",
                "G2",
                "E3",
                "O4",
                "Obsidian Rod",
                "Mountain Staff",
                "Witch's Cloak",
                "Venom Hood",
                "Artist's Smock"
            ],
            note: "the other Special buffs and % boosts are also synergies but they're not as good as these or you as Pyromancer will not be clicking them so I'm too lazy to list them. Youkai Bracelet also a synergy but like, when are you as Pyromancer clicking that. \n\nAlso too lazy to list debuff synergy items like Beret or other buffs, but Burn only cares about how much damage you dealt with your Special and then adds on Curse's 10% boost (?? idk don't ask me why only Curse) Witch's Cloak, Venom Hood and Youkai Bracelet's debuff boosts. Nothing else affects Burn."
        },
        give: [
            {
                character: "Wizard",
                note: "if someone is taking it over Wizard, fight for the Wizard. This item was made for her. So tired of people not doing basic maths and insisting other characters have a better Meteor when it requires 5 seconds of you using your brain and a calculator to know it's blatantly false. Yes I did salty maths after a Druid gambled me as Wizard for Meteor on chest 1, insisting it was better, how did you know. \nWizard gets first priority over very few items, and this is one of them. Sometimes another character has a better Meteor but it's pretty rare."
            },
            {
                character: "Defender",
                note: "Similar to Wizard, one of the few items she has claim over. While the priority is Wizard of the two, Defender is usually second place. Rare to have a character with a better Meteor than those two."
            },
            {
                character: "Dancer",
                note: "Has a slightly smaller Special than you at base, but can reapply it very consistently. Also tends to do more Special related stuff than you would"
            },

        ],
        similar: [
            {
                character: "Druid",
                note: "I did slander Druid, but it does basically double her Special at base. While it won't work very well with the whole cdr -> spam a million Specials thing Druid often does, you usually take all the cdr and Meteor tends to stay basically double damage."
            }
            
        ],
        contest: [
            {
                character: "Assassin",
                note: "Actually a pretty good item on her, she still has a pretty big Special accounting for Vanish and Backstab, but she can't actually keep up the uptime in Extra and the range is pretty small"
            },
            {
                character: "Hammermaid",
                note: "Builds towards a big Special (Primary), so it will always be decent on her, and has a good highroll in R3"
            }
        ],
    },

    flame_bow: {
        title: "Flame Bow",
        description: "Every 10s, fires a projectile at your targeted enemy that deals 180 damage and applies Burn.",
        tier: "A- (o2 slop but good)",
        summary: "A worse version of Pidgeon Bow, with technically higher base dps. Similar to that, works nicely with things you want to click anyway like Lion Charm or cdr.",
        synergies: {
            items: [
                "E2",
                "O2",
                "Old Bonnet",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Greatsword Pendant",
                "Darkcloud Necklace",
                "Firescale Corset",
                "Mermaid Scalemail",
                "Dark Wings",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Quartz Shield",
                "Pajama Hat",
                "Comforting Coat",
                "Lion Charm",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "some of these are common to most items but like i wanted to say that this thing has like a million synergies just like Pidgeon Bow. The Burn is affected by how much damage the projectile deals, which means Bonnet will apply a 250 Burn "
        },
    },























};