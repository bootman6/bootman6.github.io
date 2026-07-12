const items = {
    windbite: {
        title: "Windbite Dagger",
        tier: "Windbite",
        description: "Your Secondary's GCD becomes 0.5s, but its damage is reduced by 60%",
        summary: "You as a character were made for this item. Pyromancer's secondary gems, even s2, don't care about the damage as much as the action of being cast",
        synergies: {
            items: [
                "R2",
                "G2",
                "O2",
                "E2",
                "Haunted Gloves"
            ],
            note: "Makes every single secondary gem much much stronger. The bad secondary gems go from nearly unpickable to very strong, and the strong ones become run winningly strong."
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
        description: " 	Your Primary deals 70% more damage. Its GCD is increased by 0.6s. Your movement speed is also moderately reduced.",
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
        give: [
            {
                character: "Bruiser",
                note: "Not that Bruiser uses this better, but Pyromancer can click a lot of other items too, while Bruiser item pool is extremely narrow"
            }
        ],
        equal: [
            {
                character: "Hammermaid",
                note: "Also has ways of cheating the downside, and is relevant to her for the whole game"
            }
        ],
        contest: [
            {
                character: "Heavyblade",
                note: "big primary bwam"
            }
        ]
    },
    obi_rod: {
        title: "Obsidian Rod",
        description: "Your Special's strength becomes the total cooldown time of all your abilities and loot, in seconds, multiplied by 10, divided by the times it hits your target (Maximum of 1000 total).",
        tier: "A",
        summary: "Unfortunately this item is positive at base on you (+40, +60 with charge) and scales fairly well. I personally do not like this item, because it forces you into a certain type of run, that runs counter to what you usually want to be doing, but it is pretty strong when it does work out, and can't really actively brick you",
        synergies: {
            items: [
                "G2",
                "G3",
                "O3"
            ],
            note: "I will not list out every cd item, you can use your brain. One of the only items that makes o3 pickable (but g3 is just better), and g2 pickable without Rabbitluck. G3 double dips on the Rod number, g2's omegacharge works on both numbers, and g2 also increases every cd by 3."
        },
        give: [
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
        summary: "Extremely strong at base, is a +170 gain on your most spammable ability, and takes a LOT of cdr to be negative. To put into perspective how ridiculous Timespace is, even buying E3 and having Firescale Corset active is still +50. If you already have Windbite, you can try to give Timespace up to someone else, but Timespace is still good. Even when you don't build around this, it boasts a huge early game dps increase",
        synergies: {
            items: [
                "R3",
                "S2",
                "Nova Crown",
                "Ruins Sword"
            ],
            note: "S2 counts your strength to calculate the 3 additional hits, which means with base Timespace, S2 will do 135x5, not 54x5. Timespace s2, either with Ruins Sword or Windbite Dagger, is better than Special. \n Timespace with both Ruins and Windbite is a ridiculous 756 dps, and with s2 r3 a completely ridiculous 1568 dps, all before crits, levels and buffs." 
        },
        equal: [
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
        cope:[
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
        tier: "S+",
        summary: "Darkglass singlehandedly makes Primary your main source of damage. Completely ridiculous increase, at +170, and unlike Timespace, can be supercharged or omegacharged. Darkglass's base damage scales with every % damage boost and buffs that apply to your Primary, like Giant Stone Club and Flow Str, so both e1 and e2's buffs will apply to your Darkglass Primary. Far less contested than Timespace, and you are the true best user for it, so you can safely pick it and be right.",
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
        give: [
            {
                character: "Bruiser",
                note: "Not that Bruiser uses this better, but Pyromancer can click a lot of other items too, while Bruiser item pool is extremely narrow"
            }
        ],
        contest: [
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
                note: "Only at base though, it's fairly easy to get a Pyromancer Crown of Love that procs much faster than Sniper's"
            }
        ],
        contest: [
                {
                    character: "Assassin",
                    note: "Goes on her Defensive at base, which can be spammed fairly well. Quick note though, Assassin's g4 can only be spammed once per second, while Pyromancer's g4 can be spammed every 0.7s"
                },
        ],
        cope: [
            {
                character: "Spellsword",
                note: "s4 puts it on her very spammable special, but in this case, you also have s4"
            },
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
                "E2"
            ],
            note: "One of the only items that makes o3 pickable (but r3 is just better anyway). O2 (and to a much lesser extent e2) synergises by resetting specials faster and lowering the cd of other 10s+ items. Also, as all buffs work on loot, E2's Abyssal Flame will work on this"
        },
        give: [
            {
                character: "Spellsword",
                note: "Only at base, Rabbitluck g4 will make you much faster at proccing Blackhole"
            }
        ],
        equal: [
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
        equal: [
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
            note: "Any cdr puts your Primary to ogcd limit, and puts E3 and a lot of items into \"spammable inside Abyssal Flame\" range. I won't list every small cd item, but you want to be clicking these anyway, and Corset lets these pop off"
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
        tier: "B",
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
        description: " 	Deals 50 damage to all enemies when your Primary or Secondary is used.",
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




};