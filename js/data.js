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
                note: "Similar to Sniper, but slightly more likely to have random cd items for random Obsidian Rod cope, and can often scale higher than Sniper"
            },
            {
                character: "Wizard",
                note: "Can't proc as fast as the characters above at base, but still procs it fairly fast, and can get it to gcd rate of proccing with gems. Also likes clicking cd items as part of her gameplan, and has o1 to proc them faster, however, you have priority on most of the smaller cd items."
            },
            {
                character: "Dancer",
                note: "Same as Wizard, except with o3 instead of o1. Has the highroll of r1+e2+o3 where she can spam out slightly more than 2 Charm procs a second at base"
            },
            {
                character: "Heavyblade",
                note: "Can't proc it as fast as the characters above, but still procs it fairly fast at base and can get it to gcd rate. Also likes cdr as part of her gameplan, however, you have priority on them"
            },
            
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
            note: "One important note is that only buffs (like Abyssal Flame or Flow Str) will work after Old Bonnet boost, and all % boosts like Giant Stone Club or E1's % boost is negated. Charge and debuffs work as usual. Another is that Altair Dagger and Tiny Hourglass scale favourably with Bonnet (hourglass also adds 250 each time, while Altair's 30% is on top of the 250)"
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
                note: "Technically a cope since it does nothing at base, but have game winning highrolls in r2 (+ r1 is straight up gamewinning off just Bonnet) or r3, and an okay one in e2 (doesn't work with o2 don't even ask). Also likes a lot of loot that go well with Bonnet. I'm just putting this here instead of in the cope section to say PLEASE fight for your local Spellsword rights if some dumbass Wizard or Grenadier tries to take it from her (assuming you don't want the Bonnet yourself)"
            }
        ],
        cope: [
            {
                character: "Wizard",
                note: "Don't fall for Wizard players pretending that Wizard Bonnet is anything but cope. This is a decent dps increase for area 1 (and a good mobility item), but it ends up killing most of Wizard's lategame plans. You're first pick for most of the items Wizard Bonnet is coping for (it's exactly only Tiny Hourglass where Wizard gets priority) and it doesn't actively gut most of your lategame except exactly s1 s2 (cough). Also if Wizard sees s1, you would also have s1 Bonnet. That being said, yes if Wizard already has s1 (or s2) and you do not, you should be giving it to Wizard (and every Bonnet item cope)."
            },
            {
                character: "Grenadier",
                note: "Shouldn't even be close to sniffing a Bonnet with you in the lobby but Gren players like to pretend Bonnet is a good pick on her so I will write this note anyway. Very good at base, but will scale out of Bonnet where it just becomes irrelevant. Just take Bonnet from any Grenadier's hands, unless you just need to win area 1."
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
                "Youkai Bracelet",
                "Kunoichi Hood",
                "S1",
                "O2",
                "E2",
                "E3",
                "G4",
                "E1",
            ],
            note: "Even with o2/cdr, s1 is a fine buy, just because s1's ogcd is 0.7s while the base ogcd is 1s. I hesitate to recommend e1 as a synergy, as you will find some form of cdr at some point, and with any cdr, e1 is just worse at ability spam than base Primary. However if you do find gcd reduction stronger than 0.7s (like Windbite), e1 is bis as it also gives a global 20% buff that applies to Brooch itself."
        },
        contest: [
            {
                character: "Spellsword",
                note: "Starts off better than you at base, but doesn't scale much higher. Has s1 as her main out, but in that case you also have s1. She will however tend to already have multihit loot supporting items (like Shadow Bracelet) more than you, so just use your brain"
            },
            {
                character: "Bruiser",
                note: "Similar to Spellsword but worse"
            },
            {
                character: "Shadow",
                note: "Similar to Spellsword but worse"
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
                character: "Dancer",
                note: "r1 + e2 + o3 is almost as good as Pyro's peak, while being a gameplan Dancer likes to commit to, especially with Pyromancer soaking up % in her lobby, and r1/o3 are gems Dancer likes to buy anyway. That being said, that's 3 whole gems unlike Wizard/Defender/Hammermaid being 2"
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
                note: "Is still the best character at base to click Brooch, but it should really go on you instead, as her typical gameplan played correctly make her average gcd way higher than you, and a good Grenadier player should be trying to build Special instead of ability use anyway in a lobby with Pyromancer"
            }
        ]
    },

    obi_rod: {
        title: "Obsidian Rod",
        description: "Your Special's strength becomes the total cooldown time of all your abilities and loot, in seconds, multiplied by 10, divided by the times it hits your target (Maximum of 1000 total).",
        tier: "S",
        summary: "Unfortunately this thing is positive at base on you (+40, +60 with charge) and scales pretty well. I personally dislike this item, because it forces you into a certain type of run, that runs counter to what you usually want to be doing. That being said, it is very strong with enough cd, can't ever actively brick you, and does mean you aren't directly contesting most items anymore as you just click big cd items that are usually not very good for the clicker. \nOn the other hand, most characters with enough cd can use the Rod of evil well, while not being able to click the wide range of items that you can, so you know. Try to give this item up if you can (to your local Spellswords thank you thank you), even though it's very, very strong on you.",
        synergies: {
            items: [
                "G2",
                "G3",
                "O2",
                "S1"
            ],
            note: "I will not list out every cd item, you can use your brain. Click the biggest cd item every chest, the Rod of evil is strong enough to solo carry even when you have only support items for cd. One of the only items that makes o3 pickable (but g3 is just better in every way, try to delay o3 buy as much as you can anyway), and g2 pickable without Rabbitluck. G3 double dips on the Rod number, g2's Omegacharge works on both numbers, and g2 also increases every cd by 3."
        },
        similar: [
            {
                character: "Spellsword",
                note: "While you technically start off better than Spellsword (+10) with Rod, she has the ability to spam out her boosted special far far faster, and it doesn't really change her decisions unlike you. She has a ridiculous highroll in r3, but s3 and g3 are very good payoffs too. She also doesn't mind clicking random cd support items in general, since most of her damage tends to come from ability. Try your best to find a different item if there's a Spellsword in the lobby."
            }
        ],
        contest: [
            {
                character: "Wizard",
                note: "Starts off at -10, but Wizard tends to pick large cd items to cope for o1 anyway"
            },
            {
                character: "Assassin",
                note: "Starts off at -70, but has a huge highroll in e3 or e2 (and decent support in r4/e4/g2/g3/o1). Her ideal case without rabbitluck is stronger than yours because of how e3 works"
            },
            {
                character: "Dancer",
                note: "Starts off at -120, and often wants to click o3 which makes it far more negative, but has a big highroll in e3 and a decent one in r3/o1"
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
                note: "Has a decent Timespace at base, on a decently important ability. Has a very strong highroll in r1 + r2 (gems that are also great to buy individually anyway, and great with Timespace individually anyway), and a decent highroll in s2 (and o2 I guess, but o2's autoproc only uses half Timespace value and is just not a very easy to support gem). While she can't max it out further with cooldowns, Timespace will never fall off on her by lategame, unlike some of your gameplans with cdr and e3. \nIs basically the opposite of you, while it's not that good at base, it will probably end up being very strong by lategame on her, so do with that as you will"
            }
        ],
        contest: [
            {
                character: "Wizard",
                note: "Has a strong Timespace at base, and some very strong highrolls. While I would place Wiz in lower priority for a few Wizard related reasons, Wizard's s1 s2 Timespace is better than your s2 r3 Timespace for example, and has the strongest Timespace highrolls in the game. Timespace is also a huge mobility tool for Wizard at base (lets you hold Secondary instead of Primary), which is not to be underestimated if the Wizard is fairly new"
            },
            {
                character: "Sniper",
                note: "Has a fairly mediocre Timespace at base, but her s2 Timespace is a fair bit better than yours (and scales much much higher), and she has access to supercharging her s2's autoprocs with a bit of tech (with g4). Has access to r3/e4 to boost the number to no longer be mediocre too"
            },
        ],
        cope: [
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
        summary: "Darkglass singlehandedly makes Primary your main source of damage. Completely ridiculous increase, at +170, and unlike Timespace, can be supercharged or omegacharged. Darkglass's base damage scales with every % damage boost and buffs that apply to your Primary, like Giant Stone Club and Flow Str, so both e1 and e2's buffs will apply to your Darkglass Primary. Far less contested than Timespace, and you are one of the best users for it, so you can usually just blindly pick it and be right.",
        synergies: {
            items: [
                "S1",
                "R2",
                "R3",
                "O2",
                "E2",
                "E1",
                "G2",
                "Nova Crown",
                "Giant Stone Club",
                "Vega Spear",
                "Crane Katana",
                "Waterfall Polearm",
                "Flamedancer Dagger"
            ],
            note: "You usually no longer have to press Special as soon as you get a Darkglass Secondary gem. Every Primary % and buff apply on top of Darkglass's base number. Vega Spear, while a very strong synergy, needs support, either in the form of a % chance item (ideally Flamedancer Dagger, but anything is fine) or r2 > e1 > g2 ~ s2 in that order\n\nWhile not listed as an explicit synergy, Darkglass will override the 10 damage set by Ghost Spear, making the Ghostflame entirely free."
        },
        similar: [
            {
                character: "Bruiser",
                note: "Bruiser's best item, and going by just gem strength, she will tend to make consistently better use of this than you. That being said, one of her strongest single gem gain is E2, which is also a fairly painful gem to use, so if your Bruiser is unwilling to buy that, just take the damn Darkglass from them.\n\nThere's a few important items with Darkglass you use far far better than Bruiser (most notably Windbite Dagger and Vega Spear), but on the whole Bruiser tends to use the same items as you just as well. Just go by whoever has stronger Primary items on them when you see Darkglass"
            },
        ],
        contest: [
            {
                character: "Ancient",
                note: "Has the biggest numeric Darkglass gain, but Ancient wants to do other things usually that aren't Primary focused. She does have a very good highroll in s1 r3, but both those gems are also highrolls on you, gems you want to buy anyway, and you tend to do Primary related things far more than she does. You also scale far far higher than she does and have more support for Darkglass in general."
            },
            {
                character: "Dancer",
                note: "Has an okay Darkglass at base, a very big highroll in E3 and a decent highroll in G1. It's way worse than Timespace on her though, her best Primary gem doesn't do damage and the gain without E3 is not that insane while also forcing her to press a button more often with far worse range and far less mobility"
            }
        ]
    },

    haunted_gloves: {
        title: "Haunted Gloves",
        description: "Abilities and loot that hit for 100 damage or less now hit for 100 damage, regardless of other loot effects.",
        tier: "A",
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
        similar: [
            {
                character: "Dancer",
                note: "Doubles her Secondary and nearly doubles her Primary. Charge works on the 100, further boosting her Glove use, and never falls off as a result. The only reason this isn't straight up in give up tier is because Haunted Gloves makes a lot of loot way stronger that you want to be on you instead of Dancer"
            },
            {
                character: "Defender",
                note: "Doubles her Primary, and opens a strong highroll in s1 and o1. Decent with e1. Same reason as Dancer for why it's not higher."
            }
        ],
        cope: [
            {
                character: "Wizard",
                note: "Nothing at base but doubles s2 and makes s3 (an ability that is just better than your s3 in every way) deal 600 damage at base. Also boosts some of the loot she likes to pick"
            }
        ]
    },
    crown_of_love: {
        title: "Crown of Love",
        description: "Whenever you activate the longest cooldown among your abilities and loot, deal 400 damage in a large radius around you.",
        tier: "S",
        summary: "Goes on your Defensive at base, but very easy to make this a spammable item, either with Rabbitluck g4, or by putting it on your special with r3, o4, s4. One of the only items that makes o3 pickable if you already have o4/s4 to make your longest cd 12s (but still try to delay your o3 buy as much as you can, as something like o2/s1/e2 just do it better)",
        synergies: {
            items: [
                "Rabbitluck G4",
                "R3",
                "O4",
                "S4",
                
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
                character: "Ancient",
                note: "Goes on her Special which is not amazing immediately, but is better than you at base (roughly 10s over your 15s). Even apart from g2/r2 highrolls (or the funny but not real s3 line), she can spam out Specials by lategame most of the time. That being said it does need at least 2 gems to really pop off, while you need just 1 of like 3 (4 with Rabbitluck)"
            },

            {
                character: "Spellsword",
                note: "Should technically be at the cope section as it's literally 1.5 gem but I can't do this to her...\n\nSame as you at base, but her s4 puts it on her very spammable special, making it much stronger than any of your outs other than Rabbitluck g4. She also has an out on g2, but it's much slower than any of your outs."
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
            note: "ok I'm being funny about the Vega synergy, but I just had a run as of writing this, where Vega put Primary to exactly 10s into next item Blackhole into first shop r2 so I have to mention it. One of the only items that makes o3 pickable (but r3 is just better anyway, try to delay o3 buy as much as you can). O2 (and to a much lesser extent e2) synergises by resetting specials faster and lowering the cd of other 10s+ items (be careful about e2 putting 10s items below 10s too). Also, as all buffs work on loot, E2's Abyssal Flame will work on this."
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
                note: "Has higher usage at base, but requires much more micro than Pyromancer does, and Pyromancer will usually outscale Sniper's Blackhole usage"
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
                note: "Has good payoffs for cdr, and can choose to never break Corset if necessary with her invuln Special"
            },
            {
                character: "Ancient",
                note: "While cdr is very strong on her, and Corset is still very strong at base, losing her Defensive is a significant downside as she has multiple build paths that can make Corset entirely irrelevant. That being said, 3s Secondary is still ridiculous on her, negating the need for her to actually Defensive for damage."
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "Has very good copes in r1 e2 e1 o3, and has an option with r3 to never have to break Corset"
            },
            {
                character: "Wizard",
                note: "Has very good copes in g2, or r1/o3 gameplans. Also likes picking up cd items as part of her gameplan, however, you are usually priority for them. In fact if Wizard already has g2, you just give up cdr to them, 0s g2 is disgustingly broken."
            }
        ]
    },
    mermaid: {
        title: "Mermaid Scalemail",
        description: "All cooldowns are reduced by 2s. All loot and abilities with cooldowns start battles on a 8s cooldown.",
        tier: "S+",
        summary: "Highly contested item, however, if this is your first cdr and there isn't Rabbitluck in the team, you are the best user. Instantly puts primary at ogcd, e3 to 4s and works very nicely with the items you usually want to click",
        synergies: {
            items: [
                "E3",
                "R1",
                "O2",
                "E2",
                "Lion Charm",
                "Pidgeon Bow"
            ],
            note: "Any cdr puts your Primary to ogcd limit, and puts E3 and a lot of items into \"spammable inside Abyssal Flame\" range. I won't list every small cd item, but you want to be clicking these anyway, and Scalemail lets these pop off"
        },
        similar: [
            {
                character: "Ancient",
                note: "At base, you're the better user of first cdr, however, a low cd Defensive is disgustingly broken on her (with 2 highrolls of 2s E4 and 4s S4) because of how her kit tends to work"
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
                note: "Has very good copes in g2, or even r1/o3 gameplans. Also likes picking up cd items as part of her gameplan, however, you are usually priority on them. In fact if Wizard already has g2, you just give up cdr to them, 1s g2 is disgustingly broken. "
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
                note: "Most of her demand for cdr is on her Defensive, so the +2 is significant enough to make her no longer be a better user than you. It's still very strong on her though"
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "Has very good copes in r1 e2 e1 o3"
            },
            {
                character: "Wizard",
                note: "Has very good copes in g2, or even r1/o3 gameplans. Also likes picking up cd items as part of her gameplan, however, you are usually priority on them. In fact if Wizard already has g2, you just give up cdr to them, 0s g2 is disgustingly broken."
            }
        ]
    },
 

    divine_mirror: {
        title: "Divine Mirror",
        description: "Every 10 times you use an ability, deal 500 damage to all enemies.",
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
                note: "Starts off better than you at base, but doesn't scale much higher. Has s1 as her main out, but in that case you also have s1. She will however tend to already have multihit loot supporting items (like Shadow Bracelet or Bleed) more than you, so just use your brain"
            },
            {
                character: "Bruiser",
                note: "Similar to Spellsword but worse"
            },
            {
                character: "Shadow",
                note: "Similar to Spellsword but worse"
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
                character: "Dancer",
                note: "r1 + e2 + o3 is almost as good as Pyro's peak, while being a gameplan Dancer likes to commit to, especially with Pyromancer soaking up % in her lobby, and r1/o3 are gems Dancer likes to buy anyway. That being said, that's 3 whole gems unlike Wizard/Defender/Hammermaid being 2"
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
                note: "Is still the best character at base to click Mirror, but it should really go on you instead, as her typical gameplan played correctly make her average gcd way higher than you, and a good Grenadier player should be trying to build Special instead of ability use anyway in a lobby with Pyromancer"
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
                note: "While she can't spam out abilities as fast as you, and starts off worse than you at base, she has 12 seconds out of 20 of access to innate Rabbitluck with g4, which far outpaces non rl ability spam. s1 + s2 by itself is better than Pyro's peak, as long as the Wizard is content being stuck in 1 place while casting it, but even each gem individually is a fairly strong highroll with Gloves. The only reason you will take it from a Wizard is because you want all % items to be on you instead of on her"
            }
        ],
        contest: [
            {
                character: "Spellsword",
                note: "Starts off better than you at base, but doesn't scale much higher. Has s1 as her main out, but in that case you also have s1."
            },
            {
                character: "Bruiser",
                note: "Similar to Spellsword but worse"
            },
            {
                character: "Shadow",
                note: "Similar to Spellsword but worse"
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
                note: "Is still the best character at base to click Gloves, but it should really go on you instead"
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
                note: "While she can't spam out abilities as fast as you, she has 12 seconds out of 20 of access to innate Rabbitluck with g4, which far outpaces non rl ability spam. s1 + s2 by itself is better than Pyro's peak, as long as the Wizard is content being stuck in 1 place while casting it, but even each gem individually is a fairly strong highroll with Katana. Wizard s1 + s2 + g4 + Katana is one of the strongest highrolls in the game that's reasonably achievable. Don't even bother taking this from a Wizard who wants to cope for it, this is her birthright item."
            }
        ],

        contest: [
            {
                character: "Spellsword",
                note: "Starts off better than you at base, but doesn't scale much higher. Has s1 as her main out, but in that case you also have s1."
            },
            {
                character: "Grenadier",
                note: "Is still the best character at base to click Katana, but it should really go on you instead, as her best gems make her average gcd way higher than you"
            },
            {
                character: "Assassin",
                note: "o2 s2 have fallen from grace, but these are still fairly fast gems. Not faster than you though."
            },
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
                character: "Heavyblade",
                note: "Has a fair few low gcd gems"
            },
            {
                character: "Druid",
                note: "Has s1 I guess, but in this case you also have s1"
            },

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
            {
                character: "Spellsword",
                note: "Starts off better than you at base, but doesn't scale much higher. Has s1 as her main out, but in that case you also have s1."
            },
            {
                character: "Grenadier",
                note: "Is still the best character at base to click Sparrow Feather, but it should really go on you instead, as she tends to want to build more around her Special than ability use, and while your gameplan will lower your average gcd, Gren will want to go higher"
            }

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
                note: "Starts off better than you at base, but doesn't scale much higher. Has s1 as her main out, but in that case you also have s1. She will however tend to already have multihit loot supporting items (like Shadow Bracelet or Bleed) more than you, so just use your brain"
            },
            {
                character: "Bruiser",
                note: "Similar to Spellsword"
            },
            {
                character: "Assassin",
                note: "o2 s2 have fallen from grace, but these are still fairly fast gems. Not faster than you though."
            },
            {
                character: "Shadow",
                note: "Similar to Spellsword"
            },
            {
                character: "Grenadier",
                note: "Is still the best character at base to click Chakram, but it should really go on you instead, as her best gems make her average gcd way higher than you"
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
                character: "Heavyblade",
                note: "Has a fair few low gcd gems"
            },
            {
                character: "Druid",
                note: "Has s1 I guess, but in this case you also have s1"
            },
            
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
                note: "Spams her Special a lot at base without any downside, and one of her lategame plans can tend towards Special spam anyway. Has 2 gem highrolls and has close to top priority on Gemini, so this never really falls off on her."
            },
            {
                character: "Hammermaid",
                note: "Ignoring slowdown, has the fastest Special spam. Also has g3, and is almost always the Bonnet priority, don't have to say much here. If the Maid is competent or has r2/e4/Midsummer, is probably the best character to get this, otherwise it's Spellsword."
            },
            {
                character: "Sniper",
                note: "Similar to Spellsword, but to a lesser degree"
            },
            {
                character: "Defender",
                note: "Spams Special faster than you at base and can hit highrolls that make it much faster"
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
                note: "Spams her Special a lot at base without any downside, and one of her lategame plans can tend towards Special spam anyway. Has 2 gem highrolls, has close to top priority on Gemini, and even in something like r1 + r2 non Special spam things, it's still very positive on her, so this never falls off on her."
            },
            {
                character: "Hammermaid",
                note: "Ignoring slowdown, has the fastest Special spam. Also has g3, don't have to say much here. If the Maid is competent or has r2/e4/Midsummer, is probably the best character to get this, otherwise it's Spellsword."
            },
            {
                character: "Sniper",
                note: "Similar to Spellsword, but to a lesser degree"
            },
            {
                character: "Defender",
                note: "Spams Special faster than you at base and can hit highrolls that make it much faster"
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
                note: "Spams her Special a lot at base without any downside, and one of her lategame plans can tend towards Special spam anyway. Has 2 gem highrolls and has close to top priority on Gemini, so this never really falls off on her. I think Spellsword o2 is extremely overrated but since Cheats can in fact hit debuffs, it's still a real synergy"
            },
            {
                character: "Hammermaid",
                note: "Ignoring slowdown, has the fastest Special spam. Also has g3, don't have to say much here. If the Maid is competent or has r2/e4/Midsummer, is probably the best character to get this, otherwise it's Spellsword."
            },
            {
                character: "Sniper",
                note: "Similar to Spellsword, but also has an additional boost in the debuffs being much stronger on her due to o2 and s2."
            },
            {
                character: "Defender",
                note: "Spams Special faster than you at base and can hit highrolls that make it much faster"
            },
        ],
        similar: [
            
            {
                character: "Wizard",
                note: "Spams her Special a fair amount at base and has multiple strong highrolls to use Cheats very effectively (most importantly o4 which puts her at gcd limit for spamming Cheats). Even the classic g2 e3 is fairly fast at actually specialling and still very much likes the buffs, and that's usually the most irrelevance Cheats will fall into"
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
                note: "Really likes Haste, and Tome has pretty much perfect uptime on her, especially on the runs that need Tome the most, often on something like o4 e3. Funny thing about Haste Wizard is that it also functions as a pseudo Midsummer with s1 for her, but she likes the speed boost in general a lot"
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
                "Haunted Gloves",
                "Witch's Cloak",
                "Darkcloud Necklace",
                "Venom Hood",
                "E2",
                "E1"
            ],
            note: "Ghostflame is affected by global % damage increase and buffs, so both E2's Abyssal Flame and E1 work on it. Darkglass Spear, Haunted Gloves and Old Bonnet override the 10 damage."
        },
        summary: "Obvious usecase would be after Darkglass or Old Bonnet, where this is just free no downside +108~ dps. Otherwise this is ok maybe by like last chest if you have somehow managed to not find a single Primary item, or gem, or cdr in the whole game, since it does increase your Primary dps from 57~ to 111~. But I've seen way too many Pyromancers click this at random ass chest 1, current dps increase for completely shooting your Primary based path. don't do that.",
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

        summary: "i cannot believe i'm writing a separate note for this but don't take it unless no one has. I've had enough runs as Wizard or Defender with a Pyromancer begging me for Dress, when Pyromancer's slowdown is negligible compared to theirs. \n\nYour slow is negligible outside a spammable r1 (which is STILL better than the real slow characters), so it's way better to form good habits by just getting used to it\n\n Of course, if no one has clicked it and there's nothing to take, it's good, 1 max hp and the speed boost is pretty good too.",
    },

    timewarp_wand: {
        title: "Timewarp Wand",
        description: "Your Secondary has a 40% chance of giving you (5 seconds of) Haste",
        tier: "S",
        summary: "Highly contested item as Haste is loved by almost the entire cast. I list some characters I think are notable but really the answer is that anyone not called Bruiser and Druid love Haste. However, you are almost always the priority on Wand, between gcd reduction being extremely valuable on you, the % chance being valuable on you and making Sacred Bow easier to pick than just \"generic cooldown item\" and you having permanent uptime on this for the full run.\n\nTo be noted, while Timespace set Haste stacks with random gen item Haste (like Book of Cheats) and character ability Haste (like Defender o4), it does not stack with other Timespace set Hastes (like Timewarp Wand) and only refreshes the timer",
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
                note: "Really likes Haste, and Wand has decent uptime on her. Not as good of a user as Defender, Dancer and you, but likes it a lot nonetheless. She can also function as a % user, and usually gets first priority on buff items like Desert Earrings and Sacred Bow anyway. Funny thing about Haste Wizard is that it also functions as a pseudo Midsummer with s1 for her, but she likes the speed boost in general a lot"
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
                "S1",
                "G4",
                "G3"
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
                note: "People call me a coper for putting Wizard here, but it's because they straight up forget how the kit works. She starts with 30% on a spammable skill!!! And she has access to a 60% uptime innate Rabbitluck!!! All the snapshot buffs go on the charged Special (which is bigger than yours, on a character who wants to build a nuke Special), both on base kit and with g2. All three of her abilities's base numbers are bigger than yours, so buffs work nicer. Once again, the only reason you should be taking it, is because you want % based items to be on you and you tend to make better use of % items like Darkstorm than her."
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
                "Shrinemaiden's Kosode",
                "Obsidian Rod"
            ],
            note: "While there's more synergies, those are either obvious items like cdr or items you don't really want to pick up, so I didn't list them, you can use your brain."
        }
    },

    metronome: {
        title: "Metronome Boots",
        description: "Your GCDs become 1.1s. Also moderately increases movement speed.",
        tier: "this exists",
        summary: "gcd reduction is good, but the -0.3 on your Special and -0.1 on Secondary is not worth that much to you when Haste is so abundant in multiplayer, and you have only 1 gem and no must have items that increase your gcd. Will override Windbite and all Haste and other gcd reduction items like Flamewalker Boots, so you gain almost nothing to potentially lose your single strongest item. On the other hand, the characters who do pick Metronome absolutely love the item",
        synergies: {
            items: [
                "R2",
                "Pocketwatch",
                "Winter Hat",
                "Twinstar Earrings",
                "Tough Gauntlet",
                "Mountain Staff",
                "Ruins Sword"
            ],
            note: "I list Mountain Staff as a synergy, but you aren't really clicking Mountain Staff outside already having E3, in which case Boots is useless. Mountain Staff *after* Metronome is very strong though and then you just buy something other than E3. Metronome Boots overrides everything except Berserk and Quickdraw (and technically Shinsoku Katana but like... why are you clicking that)"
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
                "S4",
                "Usagi Kamen",
                "Mimick Rabbitfoot"
            ],
            note: "I'm not listing out more luck items, you can use your brain. (With rabbitluck or luck boosting items) R4 very strong, O4/S4 also decent. Same synergies as g4 apply"
        }
    },

    chrome_shield: {
        title: "Chrome Shield",
        description: "Using your Defensive will grant you (8 seconds of) Haste",
        tier: "S",
        summary: "Highly contested item as Haste is loved by almost the entire cast. You are always the priority if you have Rabbitluck G4, otherwise you might want to leave it for other Haste enjoyers. To be noted, while Timespace set Haste stacks with random gen item Haste (like Book of Cheats) and character ability Haste (like Defender o4), it does not stack with other Timespace set Hastes (like Timewarp Wand) and only refreshes the timer",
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
                note: "Really likes Haste, and will have nearly full uptime on this. Also has high priority on buff based items. Haste also acts as pseudo Midsummer on her s1"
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
                note: "While you love the \"-2cd on loot\" part of this text, Ancient loves the \"-2cd on Defensive\" part. Ancient mostly takes cdr just for her Defensive, and this directly affects that. A 2s E4 is just obscene on Ancient and a 4s S4 is pretty strong, however outside that, you will have the stronger effect. Try to give this up to Ancient if you can, her highrolls on this are ridiculous."
            }
        ]
    },

    lullaby_harp: {
        title: "Lullaby Harp",
        description: "Every 10s, resets Defensive cooldowns for you and all allies.",
        tier: "A- (o2 slop but good)",
        summary: "As an inherently selfish character, you probably don't want to waste an item slot on a support item, however, you are one of the best characters to pick this as you're usually equipped with all the lobby's cdr and have access to o2. Being able to see the timer tick in your hotbar to know when to throw out your Defensive for dps is another good bonus.\n\nThis is probably one of my most clicked items because of how strong rolling 10s Defensive is for surviving failed mechs, even before o2 and other cdr",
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
            note: "technically Firescale Corset is also a synergy but you can guess the obvious problem with that for yourself. Still strong for the *rest* of the team though. I'm also not going to list out every Defensive triggered item, but you can use your brain"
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
                "R1",
                "Vega Spear"

            ],
            note: "Actually fine once you have Vega Spear already, otherwise usually only pickable if you have g2/r2 or Rabbitluck, but also like, click literally anything else"
        },
    },

    greysteel_shield: {
        title: "Greysteel Shield",
        description: "Your Defensive has a 30% larger radius. Invulnerability effects last 1s longer.",
        tier: "this exists",
        summary: "why would you click this. i mean it's not negative but like... I guess r4 gets a bigger radius and you have more leniency on something like Cloud Guard wowie !!",
    },

    granite_greatsword: {
        title: "Granite Greatsword",
        description: "Every 16s, slices a large radius around you dealing 700 damage.",
        tier: "B (o2 slop but mid)",
        summary: "This thing has decent base dps but the range is fairly small and almost no one really loves clicking this. Good thing you have o2 and claim on cdr, Miner's Headlamp, the loot boosting items and Obsidian Rod",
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
        summary: "honestly this should go to the o2 slop tier, 40% global buff for 1/3rd uptime is a lot of damage, but I usually click this for the iframe (and the random Obsidian Rod highroll). To be noted, Dragonskin does not persist in Spell Manifest's Mirror sections and Merran's Time Slow sections",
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
        summary: "honestly this should probably go to the o2 slop tier, low cd defensive reset and iframe proc is decent damage, but you primarily click this for the iframe",
        synergies: {
            items: [
                "O2",
                "R4",
                "O4",
                "S4",
                "Obsidian Rod"
            ],
            note: "I don't want to list them separately as synergies but cdr with Timemage will put this at a 5s iframe on demand even without the Defensive reset. Greaves' own iframe is also 1 whole second, that's the same as your base iframe. There's a slight delay between standing still and Greaves' own iframe proccing."
        }
    },

    volcano_spear: {
        title: "Volcano Spear",
        description: "Your Primary applies Burn",
        tier: "A",
        summary: "Decent at base at around 47 dps, but you are building around making your Primary big after all, so it gets much stronger later. Unfortunately because of how debuff reapplication works in this game, on most computers even at 30fps, if you hold down Primary, whether it will cleanly reapply is inconsistent. Just delay the Primary a tiny bit if you want 100% Burn uptime",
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
                "Artist Smock"
            ],
            note: "the other Primary buffs and % boosts are also synergies but they're not as good as these so I'm too lazy to list them. Youkai Bracelet also a synergy but like, you don't get to click it that often because half the cast wants it more, +80 is good though. \n\nAlso too lazy to list debuff synergy items like Beret or other buffs, but Burn only cares about how much damage you dealt with your Primary and then adds on debuffs like Bleed or Curse, Witch's Cloak, Venom Hood and Youkai Bracelet's debuff boosts. Nothing else affects Burn."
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
                note: "I'm probably the only Wizard player who would put this as high as here, but the character starts off at a much higher base Primary (210!!) than you, Sniper and Hammermaid and has multiple build paths that boost her Primary way higher. Her e2 charges her already big ass Primary, her r1 is massive, her g1 gives her Flow Str, and all that is ignoring that she comes with innate damage buffs, one as large as 60% global. It's also very easy for her to line up snapshot buffs due to how her kit works. Her Primary gcd being 1.5 also makes it line up very nicely"
            },
            {
                character: "Hammermaid",
                note: "Also wants to build around making her Primary big and starts off at a higher base Primary than you. She however isn't as item hungry as you and can afford to give it up"
            }
        ],
        cope: [
            {
                character: "Defender",
                note: "Has a huge Primary in R1 (+ R4), in which case you might want to give it up to her"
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
                "Artist Smock"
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
                "Timemage Cap",
                "Old Bonnet",
                "Kunoichi Hood",
                "Witch's Cloak",
                "Venom Hood",
                "Youkai Bracelet",
                "Artist Smock"

            ],
            note: "The usual item synergies apply like Pidgeon Bow, I just don't want to list them because there's too many. The Burn is affected by how much damage the projectile deals, which means for example, Bonnet will apply a 250 Burn. \n\nAlso too lazy to list debuff synergy items like Beret or other buffs, but Burn only cares about how much damage you dealt with the projectile and then adds on Curse's 10% boost (?? idk don't ask me why only Curse) Witch's Cloak, Venom Hood and Youkai Bracelet's debuff boosts. Nothing else affects Burn "
        },
    },

    phoenix_charm: {
        title: "Phoenix Charm",
        description: "If you perish in battle, restore to full HP instead. Only works once.",
        tier: "unrankable (qol and other misc)",
        synergies: {
            items: [
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Counts as a disabled item for Apple Plate/Fanciful Book"
        },
        summary: "not much to say about this that isn't self explanatory, you can play well and have others make mistakes and wipe. I like having 1 safety item if the lobby is fairly inexperienced, no point in having the team's dps if I just die early. Also is an insurance in Spell Manifest, you only need 3 hp to survive even if every Mirror is done wrong, and Charm gives you more than enough. One of the strongest survival items in the game maybe.",
    },

    demon_horns: {
        title: "Demon Horns",
        description: "All your abilities and loot deal 30% more damage. If you use your Defensive, this effect ends until the end of battle.",
        tier: "A-",
        synergies: {
            items: [
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Counts as a disabled item for Apple Plate/Fanciful Book"
        },
        summary: "Unlike Firescale Corset this is pretty bad if you can't actually keep it active for the full fight. 30% global damage is worth a fair bit but your Defensive gems are fairly strong. Might want to ignore it altogether if you're coping for Rabbitluck + G4.",
    },

    flamewalker_boots: {
        title: "Flamewalker Boots",
        description: "All GCDs are shortened by 0.2 seconds and your movement speed is increased significantly. \n\nIf you use your Defensive, this effect ends until the end of battle.",
        tier: "this exists",
        synergies: {
            items: [
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Counts as a disabled item for Apple Plate/Fanciful Book. Every secondary gem likes the gcd reduction but 0.2 is not that significant for a somewhat large downside"
        },
        summary: "Unlike Firescale Corset this is pretty bad if you can't actually keep it active for the full fight, and isn't even that good if you do",
    },

    diamond_shield: {
        title: "Diamond Shield",
        description: "When a % chance succeeds, place down a small field for 2 seconds that erases projectiles. \n\nWhile standing in the field, allies don't take damage. \n\nThis effect has a cooldown of 10 seconds, and can't be reset by ability or loot effects.",
        tier: "this exists",
        synergies: {
            items: [
                "O2",
                "Storm Petticoat",
                "Butterfly Hairpin",
                "Maid Outfit",
                "Caver's Cloak",
                "Polar Coat"
            ],
            note: "not listing every % item as a synergy or things like obsidian hairpin that you don't want to click anyway"
        },
        summary: "This thing is not easy to time at all without you sacrificing a lot of dps and then can just miss even if you do. Normally all iframe items would go to the qol tier, but this isn't even good for that as you can pretty much never reliably time it. Does act as an extra invulnerability proc wow",
    },

    peridot_rapier: {
        title: "Peridot Rapier",
        description: "Increases Secondary damage by 20%. Every 8s, using your Secondary will grant you brief (0.8 seconds) invulnerability and erase projectiles in a large radius around you.",
        tier: "unrankable (qol and other misc)",
        synergies: {
            items: [
                "O2",
                "Storm Petticoat",
                "Butterfly Hairpin",
                "Maid Outfit",
                "Caver's Cloak",
                "Polar Coat"
            ],
            note: "yes technically Timespace is a synergy but idc you are not clicking this for the 20%. o2 puts this to around 5s~ cd"
        },
        summary: "20% pretty meh for dps, and the iframe is on an uncomfortable button since you want to keep spamming Secondary,  but the timer is so short you can just briefly stop pressing Secondary if the mech looks suspicious",
    },

    garnet_staff: {
        title: "Garnet Staff",
        description: "Increases Special damage by 20%. Your Special will erase projectiles in a radius around you and grant brief (0.8s) invulnerability.",
        tier: "unrankable (qol and other misc)",
        items: [
                "Spiked Shield",
                "Storm Petticoat",
                "Butterfly Hairpin",
                "Maid Outfit",
                "Caver's Cloak",
                "Polar Coat"
            ],

        summary: "20% pretty meh for dps, but the iframe is on a fairly good button. You can just stop pressing Special for a bit and instantly get an extra iframe. o2+s3 is kind of cute to proc this often for \"when you gain invuln\" effects, o2+e3 is pretty fast too. I refuse to name o3 as a synergy though",
    },

    emerald_chestplate: {
        title: "Emerald Chestplate",
        description: "The counter on this item will decrease instead of you taking damage. The counter starts at 3 on pickup.",
        tier: "unrankable (qol and other misc)",
        synergies: {
            items: [
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Counts as a disabled item for Apple Plate/Fanciful Book"
        },
        summary: "not much to say about this that isn't self explanatory, you can play well and have others make mistakes and wipe. I like having 1 safety item if the lobby is fairly inexperienced, no point in having the team's dps if I just die early. Also is an insurance in Spell Manifest, you only need 3 hp to survive even if every Mirror is done wrong, and Chestplate gives you more than enough. Worse than Phoenix Charm and far more of a hassle to keep alive but you know.",
    },

    sapphire_violin: {
        title: "Sapphire Violin",
        description: "Every 18s, grants Elegy to all allies. Breaks if you take damage 2 times. Starts battle on cooldown.",
        tier: "unrankable (qol and other misc)",
        synergies: {
            items: [
                "O2",
                "Lonesome Pendant",
                "Obsidian Rod",
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Counts as a disabled item for Apple Plate/Fanciful Book. Counts for Obsidian Rod even when disabled"
        },
        summary: "can you keep this alive?",
    },

    ruby_circlet: {
        title: "Ruby Circlet",
        description: "Your Special deals 80% more damage. Breaks if you take damage once.",
        tier: "unrankable (qol and other misc)",
        synergies: {
            items: [
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Counts as a disabled item for Apple Plate/Fanciful Book."
        },
        summary: "can you keep this alive?",
    },

    amethyst_bracelet: {
        title: "Amethyst Bracelet",
        description: "Deal 30% more damage. Breaks if you take damage 3 times.",
        tier: "unrankable (qol and other misc)",
        synergies: {
            items: [
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Counts as a disabled item for Apple Plate/Fanciful Book."
        },
        summary: "can you keep this alive?",
    },

    topaz_charm: {
        title: "Topaz Charm",
        description: "Gain 8 extra Gold at the end of each fight. Breaks if you take damage 3 times.",
        tier: "unrankable (qol and other misc)",
        synergies: {
            items: [
                "Queen's Crown",
                "Royal Staff",
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Counts as a disabled item for Apple Plate/Fanciful Book."
        },
        summary: "can you keep this alive? It's alright for a chest 1 click, being able to buy 2 gems is a good power boost. That being said, you don't have that much strength off of just your gems since you are so loot dependent for your strength, and you should be trying to click even a semi decent item over a bit of extra gold",
    },

    brightstorm_spear: {
        title: "Brightstorm Spear",
        description: "Has a 30% chance of dealing 100 damage to all enemies when your Primary does damage.",
        tier: "A-",
        summary: "Bad Wakizashi in almost every way on you as none of your Primary gems allow you to multihit. Still alright but it does mean it's way more contested than Wakizashi is. The only real reason you would want to click this over like, Defender is that you want all % procs that will be relevant to you throughout the game, to go on you instead of another character",
        synergies: {
            items: [
                "O2",
                "E2",
                "E1",
                "Old Bonnet",
                "Kunoichi Hood",
                "Shadow Bracelet",
                "Darkcloud Necklace",
                "Usagi Kamen",
                "Colorful Earrings"
            ],
            note: "I'm not going to list every % proc item, but another cute thing about having an external % proc is that you can now easily buy E3 without having to worry about cutting off your innate %. To be noted, this procs on hit and not on use, so if somehow you have a 0 damage primary, it will not work"
        },
        give: [
            {
                character: "Defender",
                note: "Doesn't care about the % part, but she's the best Brightstorm user in the game, and this item alone would make her the priority for all % items in the lobby. So you're probably sad after giving this up to her."
            },
            {
                character: "Assassin",
                note: "Likes having % items on her for similar reasons as you and most of her gcd tends to go on Primary. She used to have your niche of being able to take every item and then dealing the entire team's dps, but you just do it better now."
            },
            {
                character: "Dancer",
                note: "Likes having % items on her for similar reasons as you and does have a funny highroll in e1 and a less funny one in s1. This item alone would make her priority for all % items in the lobby, so you're sad after she gets this."
            },
            {
                character: "Shadow",
                note: "Doesn't usually care about the % part, but she uses it better than you at base, and has 1 very strong highroll for Brightstorm and 2 decent ones for it. With Brightstorm alone, she's the priority for % items now."
            },

        ],

        similar: [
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

    darkstorm_knife: {
        title: "Darkstorm Knife",
        description: "Has a 30% chance of dealing 100 damage to all enemies when your Secondary does damage.",
        tier: "A",
        summary: "Your gameplan revolves around you being able to spam Secondary as much as possible. More importantly, you want all % procs that will be relevant to you throughout the game, to go on you instead of another character. Just better Assassin's Knife in almost every way. Even if there's a situationally better Darkstorm character like Spellsword/Sniper/Dancer S2 without you also having S2, you want to try to get it anyway since you want to be building towards %. That being said, most of the time this is just on you.",
        synergies: {
            items: [
                "S2",
                "E3",
                "E1",
                "Old Bonnet",
                "Kunoichi Hood",
                "Shadow Bracelet",
                "Darkcloud Necklace",
                "Usagi Kamen",
                "Colorful Earrings"
            ],
            note: "I'm not going to list every % proc item, but another cute thing about having an external % proc is that you can now easily buy E3 without having to worry about cutting off your innate %. E3 also leaves a lot more gcd time on Secondary so win win. To be noted, this procs on hit and not on use, so if somehow you have a 0 damage primary, it will not work"
        },
        contest: [
            {
                character: "Dancer",
                note: "Likes having % items on her for similar reasons as you, but does it way worse than you as her Secondary's gcd is far more contested than yours. That being said you should just take this from Dancer unless there's already an s2 and you didn't s2 as well, and then be sad because every % item is now Dancer's"
            },
        ],
        cope: [
            {
                character: "Sniper",
                note: "A well supported s2 can outpace your own, but it does need to be well supported in the first place as she doesn't have much of a future in % based gameplans"
            },
            {
                character: "Wizard",
                note: "Has a decent highroll out in either s2 or g4"
            },
            {
                character: "Spellsword",
                note: "If she bought s2 and you didn't, you might want to give this up to her. O2 is not strong enough of a cope for Darkstorm to go on her"
            }
        ],
    },

    crown_of_storms: {
        title: "Crown of Storms",
        description: "When a % chance succeeds, deal 200 damage to all enemies.",
        tier: "S",
        summary: "One of the best items that proc on %. I'm not going to list every character, but pretty much everyone has some access to % in their gems more or less, even if it's something as bad as Defender g3, and everyone can soak up % items to some extent. You just want that to be you. To be noted, this hits all enemies screenwide, so it's stronger than usual into Subterra Sanctum or Churchmouse Street",
        synergies: {
            items: [
                "S2",
                "O2",
                "G2",
                "S1",
                "G4",
                "G3",
                "Old Bonnet",
                "Kunoichi Hood",
                "Darkcloud Necklace"
            ],
            note: "While I do say it makes you not insta click e3 on sight, you might want to still do this, but it does come with the risk of you never seeing another % item or gem again, and then you've broken a very strong item. It's not that huge of an antisynergy, the chance you never see another % item is pretty low, but it is something to keep in mind. \n\nConversely, you might not have to be forced to buy something wretched like g2 just to activate Crown, where g2 is a pretty good activator, but the gem really goes against what you usually want to be doing. G1 is technically an activator, but going from 50% to 60% is just not worth it, compared to being able to roll 50% twice for S1\n\n I'm too lazy to list off every % proc but I believe in you to figure them out."
        },
        contest: [
            {
                character: "Dancer",
                note: "Also starts with % at base, has multiple gems with more % on them and Crown will usually never fall off on her. The reason I think you should still take Crown is that it's better for 1 character to soak up all the % based items, and you want this to be you instead of Dancer"
            },
            {
                character: "Wizard",
                note: "People call me a coper for putting Wizard here, but it's because they straight up forget how the kit works. She starts with 30% on a spammable skill!!! She has an upgrade that puts it to a 0.5s gcd!!! And she has access to a 60% uptime innate Rabbitluck!!! Once again, the reason you should be taking it, is because you want % based items to be on you."
            }
        ],
    },

    lightning_bow: {
        title: "Lightning Bow",
        description: "Every 12s, fires a projectile at your targeted enemy that deals 300 damage. Cooldown instantly resets when a % chance succeeds.",
        tier: "S",
        summary: "One of the best items that proc on %. I'm not going to list every character, but pretty much everyone has some access to % in their gems more or less, even if it's something as bad as Defender g3, and everyone can soak up % items to some extent. You just want that to be you. While this on the surface looks like a better version of Crown, not only is it not AoE, it gets nerfed with Old Bonnet. Unlike any other % triggered item, it also has a rate limit of 1 second because of being a cooldown item. Essentially, you're just hardcapped to 300dps without Hood/Necklace even if you proc %s faster than that, which is pretty frequent even without Rabbitluck.",
        synergies: {
            items: [
                "S2",
                "O2",
                "G2",
                "S1",
                "G4",
                "G3",
                "Kunoichi Hood",
                "Darkcloud Necklace"
            ],
            note: "While I do say it makes you not insta click e3 on sight, you might want to still do this, but it does come with the risk of you never seeing another % item or gem again, and then you've weakened a strong item. It's not that huge of an antisynergy, the chance you never see another % item is pretty low, but it is something to keep in mind. \n\nConversely, you might not have to be forced to buy something wretched like g2 just to activate Bow, where g2 is a good activator, but the gem really goes against what you usually want to be doing. G1 is technically an activator, but going from 50% to 60% is just not worth it, compared to being able to roll 50% twice for S1"
        },
        contest: [
            {
                character: "Dancer",
                note: "Also starts with % at base, has multiple gems with more % on them and Crown will usually never fall off on her. The reason I think you should still take Crown is that it's better for 1 character to soak up all the % based items, and you want this to be you instead of Dancer"
            },
            {
                character: "Wizard",
                note: "People call me a coper for putting Wizard here, but it's because they straight up forget how the kit works. She starts with 30% on a spammable skill!!! She has an upgrade that puts it to a 0.5s gcd!!! And she has access to a 60% uptime innate Rabbitluck!!! Once again, the reason you should be taking it, is because you want % based items to be on you."
            }
        ],
    },
    
    darkcloud_necklace: {
        title: "Darkcloud Necklace",
        description: "Damage from loot is increased 50%.",
        tier: "A",
        summary: "self explanatory not much to say here. Don't take it over a real item if you don't already have a very strong item, but it's worth coping with if there's nothing else",
    },

    storm_petticoat: {
        title: "Storm Petticoat",
        description: "Do 250 damage to all enemies when you gain invulnerability.",
        tier: "Rabbitluck cope",
        summary: "Defensive spam, not much to say here. S+ and you just click this over everyone else including Shadow and Heavyblade if you have G4 with Rabbitluck. \n\n",
        synergies: {
            items: [
                "Rabbitluck G4",
                "O2",
                "E4",
                "G4",
                "Kunoichi Hood",
                "Peridot Rapier",
                "Cloud Guard",
                "Garnet Staff",
                "Stuffed Rabbit",
                "Iron Greaves",
                "Stormdance Gown"
            ],
            note: "While not as strong as Rabbitluck G4, even regular G4/E4 with your bread and butter S1/O2/E3 is still extremely fast at proccing this. A reminder that G4 depends on how fast you proc your other abilities, so of course the usual synergies that apply to making you a fast spammer, apply to Reaper Cloak.\n\n Technically Gemini Necklace is a synergy but... you're not clicking that item most of the time. All the usual loot synergies apply etc"
        },
        give: [
            {
                character: "Shadow",
                note: "Has access to a lot of invuln"
            },

            {
                character: "Heavyblade",
                note: "Same as Shadow"
            },

        ]
    },

    holy_greatsword: {
        title: "Holy Greatsword",
        description: "Every 10s, grants you Smite and then slices the air around you, dealing 200 damage to nearby enemies.",
        tier: "A- (o2 slop but good)",
        summary: "This thing has dogshit base dps, the range is fairly small and almost no one really loves clicking this, but it *is* permanent 10% damage increase. Good thing you have o2 and claim on cdr, Miner's Headlamp, the loot boosting items and Obsidian Rod.",
        synergies: {
            items: [
                "O2",
                "Old Bonnet",
                "Shrinemaiden's Kosode",
                "Sacred Bow",
                "Desert Earrings",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "Headlamp is not usually that insane on you, but items like this make it pretty good. o2 Headlamp alone halves Greatsword's cd. Another major reason you might click this is to see Obsidian Rod and have it instantly +100. I'm too lazy to list all of them, but usual item synergies and cdr apply"
        },
    },

    sacred_bow: {
        title: "Sacred Bow",
        description: "Every 10s, fires a projectile at your targeted enemy that deals 250 damage. Cooldown instantly resets when you gain a buff.",
        tier: "A",
        summary: "This thing has dogshit base dps, but you have o2 and claim on cdr, Miner's Headlamp, the loot boosting items and Obsidian Rod. You want this item to be on you mostly because it lets you click all the random buff items (including allowing you to take Book of Cheats from a class that better uses it than you)",
        synergies: {
            items: [
                "E2",
                "O2",
                "Book of Cheats",
                "Timewarp Wand",
                "Butterfly Hairpin",
                "Usagi Kamen",
                "Desert Earrings",
                "Pyrite Earrings",
                "Obsidian Rod"

            ],
            note: "I'm too lazy to list all of them because it would probably fill the screen, but usual item synergies, every buff item in the game and cdr all apply as synergies. Half the reason I want to click something like Timewarp is because I don't want a useless character like Bruiser to get her hands on an item as strong as Sacred Bow just because she starts with innate buff. While she has more gem scaling than you, she can click not even close to as many of the buff items that you can, so any excuse you can use to get it out of her hands is good."
        },

        give: [
            {
                character: "Wizard",
                note: "Has buffs at base, and all the snapshot buffs can be used much nicer on her than you as all her abilities' base numbers are bigger than yours. Is also fairly loot dependent"
            },

            {
                character: "Assassin",
                note: "While this class is also pretty bad, she starts with higher innate access to buffs than Bruiser, is not Bruiser useless and can click buff items fairly well too. She used to be like you, click every item and deal the party's dps, and while you just do it better now, she still has very good item flexibility"
            },

        ],
        contest: [
            {
                character: "Shadow",
                note: "She has 1 gem that gives herself Haste, 1 gem that gives a team buff every 4ish seconds and 1 gem that sometimes gives buffs in a radius around her. On the other hand, she doesn't really care about loot damage, and 2/3 of those gems are teamwide anyway"
            }
        ]
    },

    desert_earring: {
        title: "Desert Earrings",
        description: "Every time you gain a buff, gain another random buff for 5s.",
        tier: "A",
        summary: "While this is completely useless on you at base, it's not that hard to get some synergy off for it. Hell, having a Dancer in the lobby is already a synergy. Buffs are multiplicative with % boost, so having 13890123 buffs is pretty good I think.",
        synergies: {
            items: [
                "E2",
                "Book of Cheats",
                "Timewarp Wand",
                "Butterfly Hairpin",
                "Usagi Kamen",
                "Sacred Bow",
                "Shrinemaiden's Kosode",
                "Redwhite Ribbon"
            ],
            note: "I'm too lazy to list all of them because it would probably fill the screen, but every buff item in the game all apply as synergies. Half the reason I want to click something like Timewarp is because I don't want a useless character like Bruiser to get her hands on an item as strong as Desert Earrings just because she starts with innate buff. While she has more gem scaling than you, she can click not even close to as many of the buff items that you can, so any excuse you can use to get it out of her hands is good."
        },

        give: [
            {
                character: "Wizard",
                note: "Has buffs at base, and all the snapshot buffs can be used much nicer on her than you as all her abilities' base numbers are bigger than yours. Is also fairly loot dependent"
            },

            {
                character: "Assassin",
                note: "While this class is also pretty bad, she starts with higher innate access to buffs than Bruiser, is not Bruiser useless and can click buff items fairly well too. She used to be like you, click every item and deal the party's dps, and while you just do it better now, she still has very good item flexibility"
            },
        ],
        similar: [
            {
                character: "Shadow",
                note: "She has 1 gem that gives herself Haste, 1 gem that gives a team buff every 4ish seconds and 1 gem that sometimes gives buffs in a radius around her. On the other hand, her damage is usually much lower than yours, she uses snapshot buffs poorly due to Shackles, and 2/3 of those gems are teamwide anyway"
            }
        ]
    },

    ornamental_bell: {
        title: "Ornamental Bell",
        description: "Every 15s, grants Smite to all allies.",
        tier: "someone should take these (support)",
        summary: "Not much to say here, you are an inherently selfish character so you're probably not the one picking this leftover scrap up. But if you have nothing to click, don't leave this on the ground, teamwide Smite is strong.",
        synergies: {
            items: [
                "O2",
                "Sacred Bow",
                "Desert Earrings",
                "Shrinemaiden's Kosode",
                "Obsidian Rod"
            ],
            note: "While there's more synergies, those are items you don't really want to pick up, so I didn't list them, you can use your brain."
        }
    },


    purification_rod: {
        title: "Purification Rod",
        description: "Every 18s, using your Primary will give you (5 seconds of) Elegy",
        tier: "B (o2 slop but mid)",
        summary: "Elegy is good, but the cd is so long that almost no one really loves clicking this. Good thing you have o2 and claim on cdr, Miner's Headlamp, the loot boosting items and Obsidian Rod",
        synergies: {
            items: [
                "O2",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Sacred Bow",
                "Desert Earrings",
                "Shrinemaiden's Kosode",
                "Obsidian Rod"

            ],
            note: "Headlamp is not usually that insane on you, but items like Rod make it insane. o2 Headlamp alone puts this at around 9s~ cd, giving you nearly perma Elegy. Another major reason you might click this is to see Obsidian Rod and have it instantly +180."
        },
    },

    shrinemaiden_kosode: {
        title: "Shrinemaiden's Kosode",
        description: "",
        tier: "A-",
        summary: "While this is completely useless on you at base, it's not that hard to get some synergy off for it. Hell, having a Dancer in the lobby is already a synergy. 25% global pretty good",
        synergies: {
            items: [
                "E2",
                "Book of Cheats",
                "Timewarp Wand",
                "Butterfly Hairpin",
                "Usagi Kamen",
                "Sacred Bow",
                "Shrinemaiden's Kosode",
                "Redwhite Ribbon"
            ],
            note: "I'm too lazy to list all of them because it would probably fill the screen, but every buff item in the game all apply as synergies. Half the reason I want to click something like Timewarp is because I don't want a useless character like Bruiser to get her hands on an item as strong as Kosode just because she starts with innate buff. While she has more gem scaling than you, she can click not even close to as many of the buff items that you can, so any excuse you can use to get it out of her hands is good."
        },

        give: [
            {
                character: "Wizard",
                note: "Has full uptime on this from literally base, not much more to say. Of course she doesn't literally always have full uptime due to leylines being that small, but her important dps will always get this at least"
            },

            {
                character: "Assassin",
                note: "Not that insane innately, but she does have e1/e3/g2 and it does ensure her biggest ability always has a 25% boost on it. Like you, she can also just click most buff items happily enough"
            },

        ],
        contest: [
            {
                character: "Shadow",
                note: "She has 1 gem that gives herself Haste, 1 gem that gives a team buff every 4ish seconds and 1 gem that sometimes gives buffs in a radius around her. On the other hand, her damage is usually lower than yours, and 2/3 of those gems are teamwide anyway"
            }
        ]
    },

    golden_chime: {
        title: "Golden Chime",
        description: "Every 2 times you use your Defensive, gain (8 seconds of) Elegy.",
        tier: "Rabbitluck cope",
        summary: "Defensive spam, not much to say here. S and you just click this over everyone else if you have G4 with Rabbitluck and no other buffs to dilute Elegy with.",
        synergies: {
            items: [
                "Rabbitluck G4",
                "O2",
                "E4",
                "G4",
                "Sacred Bow",
                "Desert Earrings",
                "Shrinemaiden's Kosode",
                
            ],
            note: "E4+O2 also strong enough to maintain perma Elegy with this. While not as strong as Rabbitluck G4, even regular G4/E4 with your bread and butter S1/O2/E3 is still extremely fast at proccing this. A reminder that G4 depends on how fast you proc your other abilities, so of course the usual synergies that apply to making you a fast spammer, apply to Reaper Cloak.\n\n Technically Gemini Necklace is a synergy but... you're not clicking that item most of the time."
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

    glittering_trumpet: {
        title: "Glittering Trumpet",
        description: "Every 20s, grant Rabbitluck to all allies. Cooldown cannot be reset by ability or loot effects.",
        tier: "S+",
        summary: "As an inherently selfish character, you don't usually like clicking most support items, however Trumpet specifically is different. Thrown on you, it's also a dps item, as you are equipped with the whole lobby's cdr and have access to o2 and can do something between halve the cd to make it permanent rl if it is on you. Just click this unless there's a VERY strong item next to it (likely as it only shows up in Garnet and Normal chests). You might want to give it up to Hammermaid/Wizard if they promise to buy o1 on sight, as their cdr tends to be faster than yours, and you want to click a non support item in the first place. Trumpet holder also becomes priority on Redwhite Ribbon.",
        synergies: {
            items: [
                "O2",
                "G4",
                "Caver's Cloak",
                "Redwhite Ribbon",
                "Lonesome Pendant",
                "Mermaid Scalemail",
                "Quartz Shield",
                "Pajama Hat",
            ],
            note: "G4 + Caver's Cloak alone is permanent rl after the first time, o2 + Windbite is nearly permanent rl. While Corset is technically a synergy, your strongest rl gem is G4 so you know. Not going to list every luck item and every buff item and every crit item and every rabbitluck cope item in the game because it would fill the screen but Rabbitluck is Rabbitluck you can guess it for yourself. Lonesome Pendant won't stack with other cdr, it sets it to 12s and leaves it there."
        },
    },

    royal_staff: {
        title: "Royal Staff",
        description: "Your Special deals extra damage based on how much gold you have (1% for every 1 gold).",
        tier: "B",
        summary: "just give this up to someone else bro",
        synergies: {
            items: [
                "O2",
                "G2",
                "Obsidian Rod",
                "Rabbitluck G4"
            ],
        },
    },

    ballroom_gown: {
        title: "Ballroom Gown",
        description: "Makes you slightly luckier (10% additive luck) and slightly increases your movement speed.",
        tier: "this exists",
        summary: "don't waste your precious 6 item slots on just 10% luck. I guess you click this when you have nothing else to click",
        synergies: {
            note: "like yeah any luck based item is a synergy but it's 10% man. one gem it *is* actually strong with is G4."
        },
    },

    mimick_rabbitfoot: {
        title: "Mimick Rabbitfoot",
        description: "Makes you significantly luckier (15% additive luck). Not a real rabbit's foot.",
        tier: "B",
        summary: "15% luck is better than Ballroom Gown, but not by that much. It still runs into the whole problem of Pyromancer needs real items for her damage",
        synergies: {
            items: [
                "S1",
                "S2",
                "G2",
                "G4"
            ],
            note: "every luck based item is a synergy, but among gems, g2 and g4 are particularly stronger than usual with 15% boost"
        },
    },

    queen_crown: {
        title: "Queen's Crown",
        description: "When you have at least 20 gold, become slightly luckier (10% additive luck).\nWhen you have at least 50 gold, become dramatically luckier (30% additive luck)",
        tier: "A-",
        summary: "30% is a lot idk. More importantly, with 30% luck you will have to be abysmally unlucky to lose an item gamble again which is the most important reason you want to take luck items of course. Whatever you roll gets a whole +30 boost on it so if you still lose, well.",
        synergies: {
            items: [
                "S1",
                "S2",
                "G2",
                "G4"
            ],
            note: "every luck based item is a synergy i don't feel like typing allat"
        },
    },

    silver_coin: {
        title: "Silver Coin",
        description: "On pickup, gain 30 gold.",
        tier: "unrankable (qol and other misc)",
        synergies: {
            items: [
                "Queen's Crown",
                "Royal Staff",
                "Rainbow Cape"
            ],
            note: "Does not count as a disabled item for Apple Plate/Fanciful Book. Which does mean it counts for Rainbow Cape"
        },
        summary: "It's alright for a chest 1 click, being able to buy 3 gems is a good power boost. That being said, you don't have that much strength off of just your gems since you are so loot dependent for your strength, and you should be trying to click even a semi decent item over a bit of extra gold",
    },

    butterfly_ocarina: {
        title: "Butterfly Ocarina",
        description: "On pickup, heal all allies for 1. Heals all allies for 1 HP every 2 fights.",
        tier: "unrankable (qol and other misc)",
        summary: "if you're new just click this. It's so much hp over the course of a run. You are far more useful to your team as a passive healer than having slightly more damage because you're dead",
    },

    fairy_spear: {
        title: "Fairy Spear",
        description: "Your Primary has a 30% larger radius and deals 40% more damage, but stops movement when used.",
        tier: "niche",
        synergies: {
            items: [
                "Midsummer Dress"
            ]
        },
        summary: "just don't click this without Dress, the brain damage is not worth it. Counts as stop moving on use, so don't press it during keep movings",
    },

    moss_shield: {
        title: "Moss Shield",
        description: "Every 12s, using your Defensive will reset its cooldown instantly.",
        tier: "unrankable (qol and other misc)",
        summary: "To be fair, this is also a dps item on you with o2 + any of the damage defensives, but you are usually just taking this for the safety. This with o2 and e4 can hitless extremely dangerous failed mechs like Farrah's 4 numbers or Asha's second p2 mech. While still decent protection at base, just due to o2 or e4 existing, it's a pretty strong safety item",
        synergies: {
            items: [
                "O2",
                "E4",
                "O4",
                "R4",
                "Pajama Hat",
            ],
            note: "Will restore both of E4's charges"
        }
    },

    floral_bow: {
        title: "Floral Bow",
        description: "Every 6s, fires a projectile at your targeted enemy that deals 250 damage. Only activates while standing still.",
        tier: "A- (o2 slop but good)",
        summary: "A bit cancer as it requires you to stand still for it to actually work, but if you do, the base dps is alright. Also works nicely with things you want to click anyway like Lion Charm or cdr. Cdr doubly good as it puts it into E2 spammable range",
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
            note: "some of these are common to most items but like i wanted to say that this thing has like a million synergies. Unlike every other cd item that deals damage, Floral Bow has an internal cd of 0.6~ seconds, giving it a 416~ dps at base if you get it to 0s"
        },
    },

    blue_rose: {
        title: "Blue Rose",
        description: "Your max HP is increased by 1. Has a 50% chance of healing you for 1 and granting you 100 XP at the end of each fight.",
        tier: "unrankable (qol and other misc)",
        summary: "around 16%~ expected global damage and the bonus free heals are nice. Generic +1 max hp item not much to say about it. Just way worse than Darkcrystal Rose but +1 hp is +1 hp",

    },

    sunflower_crown: {
        title: "Sunflower Crown",
        description: "Your max HP is increased by 1. You become able to graze slightly into a projectile without taking damage. Slightly increases movement speed.",
        tier: "unrankable (qol and other misc)",
        summary: "Once upon a time you used to be able to escape enrage using this, and stay between lasers that were too tight at base hitbox size, but now no idea what difference this makes. It's still +1 max hp +1 movement speed though if you want that",
    },

    grasswoven_bracelet: {
        title: "Grasswoven Bracelet",
        description: "Your max HP is increased by 1. All abilities and loot's hitboxes are 30% larger. Slightly increases movement speed.",
        tier: "unrankable (qol and other misc)",
        summary: "Besides the +1 movement speed +1 max hp, this is fairly nice qol for you, since a lot of your loot have tiny ass range, s3 has a small range, and even at base, your Secondary can now hit eg Meg and Varo at the same time on \"change target\" which it usually can't",
    },

    snakefang_dagger: {
        title: "Snakefang Dagger",
        description: "Your Secondary applies (40) Poison (for 5s)",
        tier: "this exists",
        summary: "40 dps, synergises with items that work off of multihit as it gives you 1 hit every second for free, not much else to say.",
        synergies: {
            items: [
                "E1",
                "E2",
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace"

            ],
            note: "Poison application is snapshotted, which means the initial number depends on what buffs (like E2's Abyssal Flame) and global % up (like E1's passive boost) you had when it was applied. It also scales off of the amount of Bleed the enemy has. Too lazy to add multihit based synergies or debuff based synergies but you can figure"
        },
    },

    ivy_staff: {
        title: "Ivy Staff",
        description: "Your Primary applies (40) Poison (for 5s)",
        tier: "this exists",
        summary: "40(-ish, base 33) dps, synergises with items that work off of multihit as it gives you 1 hit every second for free, not much else to say.",
        synergies: {
            items: [
                "E1",
                "E2",
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace"

            ],
            note: "Poison application is snapshotted, which means the initial number depends on what buffs (like E2's Abyssal Flame) and global % up (like E1's passive boost) you had when it was applied. It also scales off of the amount of Bleed the enemy has. Too lazy to add multihit based synergies or debuff based synergies but you can figure"
        },
    },

    deathcap_tome: {
        title: "Deathcap Tome",
        description: "Your Special applies (50) Poison (for 5s)",
        tier: "this exists",
        summary: "50(-ish) dps, synergises with items that work off of multihit as it gives you 1 hit every second for free, not much else to say.",
        synergies: {
            items: [
                "E1",
                "E2",
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace"

            ],
            note: "Poison application is snapshotted, which means the initial number depends on what buffs (like E2's Abyssal Flame) and global % up (like E1's passive boost) you had when it was applied. It also scales off of the amount of Bleed the enemy has. Too lazy to add multihit based synergies or debuff based synergies but you can figure"
        },
    },

    chemist_coat: {
        title: "Chemist's Coat",
        description: "Your Defensive applies (50) Poison (for 8s). Slightly increases movement speed.",
        tier: "this exists",
        summary: "26 base dps, higher with O2 or other ways to reduce Defensive cdr, synergises with items that work off of multihit as it gives you 1 hit every second for free, not much else to say.",
        synergies: {
            items: [
                "E1",
                "E2",
                "O2",
                "S4",
                "E4",
                "G4",
                "O4",
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace"

            ],
            note: "Poison application is snapshotted, which means the initial number depends on what buffs (like E2's Abyssal Flame) and global % up (like E1's passive boost) you had when it was applied. It also scales off of the amount of Bleed the enemy has. Too lazy to add multihit based synergies or debuff based synergies but you can figure"
        },
    },

    spiderbite_bow: {
        title: "Spiderbite Bow",
        description: "Every 10s, fires a projectile at your targeted enemy that deals 50 damage and applies (50) Poison (for 5s).",
        tier: "A- (o2 slop but good)",
        summary: "A worse version of Pidgeon Bow, with technically higher base dps. Similar to that, works nicely with things you want to click anyway like Lion Charm or cdr.",
        synergies: {
            items: [
                "E2",
                "O2",
                "Timemage Cap",
                "Old Bonnet",
                "Kunoichi Hood",
                "Witch's Cloak",
                "Venom Hood",
                "Youkai Bracelet",
                "Artist Smock"

            ],
            note: "The usual item synergies apply like Pidgeon Bow, I just don't want to list them because there's too many. \n\nPoison application is snapshotted, which means the initial number depends on what buffs (like E2's Abyssal Flame) and global % up (like E1's passive boost) you had when it was applied. It also scales off of the amount of Bleed the enemy has. Too lazy to add multihit based synergies or debuff based synergies but you can figure"
        },
    },

    compound_gloves: {
        title: "Compound Gloves",
        description: "When you deal damage, has a 20% chance to apply (50) Decay",
        tier: "A-",
        summary: "Generic 100dps damage item, with a cute % attached to it, not much more to say about it. 100 is a lot on a very easy to trigger condition so most of the cast likes it",
        synergies: {
            items: [
                "E3",
                "E2",
                "O2",
                "Witch's Cloak",
                "Venom Hood",
                "Darkcloud Necklace",
                "Redblack Ribbon",
                "Artist Smock",
                "Usagi Kamen",
                "Colorful Earrings"
            ],
            note: "I'm not going to list every % proc item or every debuff synergy, but another cute thing about having an external % proc is that you can now easily buy E3 without having to worry about cutting off your innate %. E3 also doubly acts as a synergy as it leaves way more gcd time to go on Secondary (now the only ability that uses all your gcd time).\n\nTo be noted, this procs on use and not on hit, so if you have a 0 damage Secondary, it will still work"
        },
        give: [
            {
                character: "Sniper",
                note: "While she does not care much about the % part, she has 2 core gems that require debuff support, and is high priority for debuff support items like Witch's Cloak and Artist Smock"
            },

            {
                character: "Grenadier",
                note: "While she does not care much about the % part, she is high priority for debuff support items like Crowfeather Hairpin and Venom Hood"
            },
        ],
    },

    venom_hood: {
        title: "Venom Hood",
        description: "Your abilities do 15 more damage. Debuffs you place deal 50 more damage.",
        tier: "this exists",
        summary: "You don't care about debuff items and have 0 scaling off of them so probably just give it up to whoever wants it. That being said, after you have Venom Hood, you are first priority on all Bleed and any debuff you can use in general",
        synergies: {
            note: "Too lazy to list out literally every debuff item in the game, but yes it works on all of them (except Curse of course). Your Bleed does get +50, your Freeze does go to 100 -> 200 -> 300, doubling the dps etc"
        },
    },

    poisonfrog_charm: {
        title: "Poisonfrog Charm",
        description: "At the start of each fight, inflict all enemies with (50) Poison for 99 seconds.",
        tier: "this exists",
        summary: "50 dps(ish) I guess.",
        synergies: {
            items: [
                "E1",
                "Venom Hood",
                "Darkcloud Necklace",
                "Witch's Cloak",
                "Apple Plate",
                "Fanciful Book"
            ],
            note: "Poisonfrog Charm counts as a \"disabled\" item for the purposes of Fanciful Book and Apple Plate. Poison will unfortunately only apply once and disable, so it's useless in Mell and Tassha"
        },
    },

    seashell_shield: {
        title: "Seashell Shield",
        description: "Your Defensive has a random cooldown between 1s and 15s every time you use it.",
        tier: "unrankable (qol and other misc)",
        summary: "Rerolls E4 on both uses. Technically a dps item too, but you are only really clicking this for gambling on a lower cd Defensive when you need protection",
    },

    necronomicon: {
        title: "Necronomicon",
        description: "Every 8s, using your Special will reset its cooldown instantly and gains Charge.",
        tier: "B",
        summary: "Half the cast really wants this way more than you. I'm not even going to bother with listing characters who you give this up to, because it's pretty much everyone. Obsidian Rod is one of the only times you might want to end up contesting for it and even then maybe just leave it to someone else. Better than most Special resets as it actually charges your Special",
        synergies: {
            items: [
                "O2",
                "Pajama Hat",
                "Firescale Corset",
                "Timemage Cap"
            ],
            note: "Does charge E3, though it won't reset E3"
        }
    },

    tidal_greatsword: {
        title: "Tidal Greatsword",
        description: "Each cooldown, slices a large radius around you dealing 450 damage. Cooldown is equal to the longest cooldown among your other loot and abilities.",
        tier: "B (o2 slop but mid)",
        summary: "This thing has dogshit base dps (30dps with longest cooldown being 15s), the range is fairly small and almost no one really loves clicking this. Good thing you have o2 and claim on cdr, Miner's Headlamp, the loot boosting items and Obsidian Rod",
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
            note: "One of the main reasons you click this is to see Obsidian Rod and have it instantly double your longest cd item."
        },
    },


    hydrous_blob: {
        title: "Hydrous Blob",
        description: "Every 8s, using your Secondary will fire an eldritch beast towards your target, dealing 300 damage. Starts battles on cooldown.",
        tier: "A- (o2 slop but good)",
        summary: "A worse version of Pidgeon Bow, with technically higher base dps. Similar to that, works nicely with things you want to click anyway like Lion Charm or cdr.",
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
            note: "some of these are common to most items but like i wanted to say that this thing has like a million synergies just like Pidgeon Bow"
        },
    },

    abyss_artifact: {
        title: "Abyss Artifact",
        description: "Every 30s, using your Defensive will grant you Super (for 8 seconds). Starts on a 15s cooldown.",
        tier: "unrankable (qol and other misc)",
        summary: "honestly this should go to the o2 slop tier, 30% global buff for 8 whole seconds isn't bad at all, but you primarily click this for being able to skip a whole mech if there's very bad corpses.",
        synergies: {
            items: [
                "O2",
                "Caver's Cloak",
                "Battlemaiden Armor",
                "Miner's Headlamp",
                "Obsidian Rod"
            ],
            note: "Headlamp is not usually that insane on you, but items like Abyss Artifact make it insane. o2 Headlamp alone puts Artifact at around 13s~ cd. Another major reason you might click this is to see Obsidian Rod and have it instantly +300."
        }
    },

    lost_pendant: {
        title: "Lost Pendant",
        description: "When a % chance succeeds, apply Decay to all enemies for 10 seconds.",
        tier: "A-",
        summary: "Generic 100(-ish)dps damage item, not much more to say about it. Can give it up to someone else if they want it",
        synergies: {
            items: [
                "S1",
                "S2",
                "E2",
                "O2",
                "G3",
                "Witch's Cloak",
                "Venom Hood",
                "Darkcloud Necklace",
                "Artist Smock",
            ],
            note: "I'm not going to list every % item or every debuff synergy item, you can figure it out"
        },
    },

    sawtooth_cleaver: {
        title: "Sawtooth Cleaver",
        description: "Increases your Primary's damage by 30%, but decreases its radius by 20%.",
        tier: "B",
        summary: "Mostly free 30% on the ability you care about most, you can still hit both Meg and Varo with this while holding Change Target, but like, 30% is just not that high impact for a whole ass item slot. Doesn't work with Old Bonnet, works with Darkglass Spear. All % damage boosts are additive and all buffs are multiplicative with that, so for example if you had this, Giant Stone Club, Flow Str and Smite, your Primary would gain a total of (30% + 70%) * (70% + 10%)",
        
    },

    raven_dagger: {
        title: "Raven's Dagger",
        description: "Increases your Secondary's damage by 50%, but decreases its radius by 40%.",
        tier: "B",
        summary: "Free 50%, your Secondary can already only hit 1 target pretty much always, but your Secondary's damage is just not that high in the first place. Doesn't work with Haunted Gloves, works with Timespace Dagger. All % damage boosts are additive and all buffs are multiplicative with that, so for example if you had this, Ruins Sword, Flow Dex and Smite, your Secondary would gain a total of (50% + 100%) * (70% + 10%)"
    },

    killing_note: {
        title: "Killing Note",
        description: "Increases your Special's damage by 30%, but decreases its radius by 20%.",
        tier: "B",
        summary: "Mostly free 30% on the ability you care about most, you can still hit most enemies that you normally can but you need to be tighter about your centering. But like, 30% is just not that high impact for a whole ass item slot. Doesn't work with Old Bonnet, works with Obsidian Rod. All % damage boosts are additive and all buffs are multiplicative with that, so for example if you had this, Mountain Staff, Flow Int and Smite, your Special would gain a total of (30% + 250%) * (70% + 10%)"
    },

    blacksteel_buckler: {
        title: "Blacksteel Buckler",
        description: "Your Defensive's range decreases by 30%, but now has a 2s shorter cooldown and grants Counter",
        tier: "Rabbitluck cope",
        summary: "Counter doesn't work on items that trigger on Defensive press (assuming only 1 Defensive press that is), but does work on everything before it is consumed by an attack. This means with Buckler if you have, for example, Gemini Necklace and R4, the first instance will deal 450 damage, but the ones after will be 675, or if you have Gemini Necklace and Jester Hat, the first instance will be 200, but the rest will be 300. If you have Crown of Love R3 G4, during Rabbitluck, Crown of Love will hit for 600 and then R3 will hit for 787 and only then consume the Counter.\n\n Anyway, this usually lands on your charged Primary, and while I list this as Rabbitluck cope, the main place I click this is in less experienced lobbies for -2 on my Defensive\n\n\n I only list 3 characters, but you don't care that much about this item so if someone wants it, probably give it up",
        give: [
            {
                character: "Ancient",
                note: "Really likes -2 on her Defensive due to how her kit works, and can use the Counter part very well too, usually lining up very nicely with her rotation. 2s E4 or 4s S4 are insane highrolls on her"
            },

            {
                character: "Assassin",
                note: "Likes -2 on her Defensive, and the Counter usually goes on her decently sized Special"
            },

            {
                character: "Wizard",
                note: "Doesn't care about the -2 but can easily use the Counter very well"
            }

        ]
    },

    nightguard_gloves: {
        title: "Nightguard Gloves",
        description: "Whichever ability has the highest base damage value deals 20% more damage.",
        tier: "this exists",
        summary: "not much to say this is just ok, 30% (more if you get super/omegacharges instead) on your Special wow I guess.",
    },

    sniper_eyeglass: {
        title: "Sniper's Eyeglasses",
        description: "You deal 30% more damage when you are separated from your target by at least 3 rabbitleaps.",
        tier: "B",
        summary: "This is actually fairly easy to proc since all your abilities have huge range, and the only reason it's not higher than this is because a lot of important loot is usually closer than 3 Rabbitleaps. That being said, you have surprisingly high uptime on this (full uptime on most bosses' p2 at least). At some aoe fights you can even press Change Target to intentionally trigger Eyeglasses while being close to a different target",
    },
    
    darkmage_charm: {
        title: "Darkmage Charm",
        description: "When you've been standing still for 1s, your Special deals 40% more damage",
        tier: "B",
        summary: "Free 40% but have fun microing this. Unless you will be Specialling till lategame (for example with Obsidian Rod, or with Rabbitluck), this is usually just not worth an item slot, especially when a different character would love 40% boost.",
        synergies: {
            items: [
                "O2",
                "G2",
                "Obsidian Rod",
                "Rabbitluck G4"
            ],
        },
    },

    firststrike_bracelet: {
        title: "Firststrike Bracelet",
        description: "Every 15s, gain Blackstrike when you use your Secondary..",
        tier: "this exists",
        summary: "Cute with o2 e3, but like just leave it to other classes, who want access to Blackstrike infinitely more than you do. This is very highly contested, and pretty mediocre on you so just give it up.",
        synergies: {
            items: [
                "O2",
                "E3",
                "Meteor Staff",
                "Mountain Staff",
                "Obsidian Rod"

            ],
            note: "Can also land on Primary instead, too lazy to list every Primary boost item I believe in you to figure them out. Like Counter, this applies to everything while it's active, not just attacks, it only gets consumed by an attack"
        },
    },

    pocketwatch: {
        title: "Pocketwatch",
        description: "Abilities with a GCD less than or equal to 1.1s deal 30% more damage.",
        tier: "B",
        summary: "Immediately works on your Primary, but also your best Special will work on it too. Haste will put your Secondary in range, but not (non E3) Special, you need one more gcd reduction source to put Special into range.",
        synergies: {
            items: [
                "O2",
                "E2",
                "E3",
                "Timewarp Wand",
                "Hexed Blindfold",
                "Flamewalker Boots",
                "Metronome Boots",
                "Robe of Dark"

            ],
            note: "Too lazy to list every Haste source but yes every Haste source.\n\nTo be noted, while Timespace set Haste stacks with random gen item Haste (like Book of Cheats) and character ability Haste (like Defender o4), it does not stack with other Timespace set Hastes (like Timewarp Wand) and only refreshes the timer.\n\nWith Windbite Dagger, the total damage is +30%-60% = net -30% damage of base"
        },
        
    },

    nova_crown: {
        title: "Nova Crown",
        description: "Your Special's cooldown becomes 30s. Every 8s, this loot item resets your Special and Charge it.",
        tier: "B",
        summary: "WILL set your E3 to 30s without being able to reset it. Be warned.\n\nYou usually are clicking this to cope for the huge ass Darkglass Spear, Timespace Dagger or even like Obsidian Rod, and it's decent at base, but yes, it shuts off your best Special gem in exchange. A lot of characters would kill for a charged Special reset so you're usually giving this up anyway. That being said, if you do already have Darkglass Spear or Timespace Dagger, this is S+ tier and you are instantly first priority on this, no matter if there's a random Druid E3 or something.",
        synergies: {
            items: [
                "O2",
                "E2",
                "Darkglass Spear",
                "Timespace Dagger",
                "Obsidian Rod"

            ],
            note: "Will not even charge E3 unlike Necronomicon, let alone reset it. Any other Special gem is good with this of course, Special is almost always worth playing charged"
        },
    },

    twinstar_earrings: {
        title: "Twinstar Earrings",
        description: "Your Primary and Secondary now have a 2s GCD, and deal 70% more damage.",
        tier: "Rabbitluck cope",
        summary: "Without Rabbitluck you can still take this if you have R2 or any cdr or either Timespace Dagger or Darkglass Spear or any Quickdraw source. Otherwise putting a 2s GCD on your Secondary is too punishing even for the free 70% on Primary. Completely free 70% with either Windbite Dagger or Metronome Boots though, they both override it. Haste does not override it, but Quickdraw and Berserk (you get access to Berserk from Shadow E3) does",
        synergies: {
            items: [
                "R2",
                "E2",
                "Rabbitluck G4",
                "Darkglass Spear",
                "Timespace Dagger",
                "Windbite Dagger",
                "Metronome Boots",
                "Performer's Shoes",
                "Rosered Leotard"
            ],
            note: "Sacredstone Charm puts this damage to +50%+70% = net 120% of base, Windbite Dagger puts it to -60%+70% = net +10 of base. Both O1 and R1 both good after you already have R2, any way to boost Primary's base damage is good with this obviously"
        },
    },

    kyou_no_omikuji: {
        title: "Kyou No Omikuji",
        description: "All damage you deal increases by 20%. % chance triggers no longer happen.",
        tier: "niche",
        summary: "Actually not as bad of a Pyromancer item as you might think. Your best Special gem automatically shuts off your main innate source of %s and most of your damage usually comes from loot anyway. The damage increase is too low for me to recommend you to click this raw since it does shut off a strong gameplan of yours, and a fair amount of damage dealing loot still depends on %s, but it's not the literal worst item in the world. The real reason you will almost never click this is that there aren't really better % users than you, so you will tend to pool all the % based items",
        synergies: {
            items: [
                "E1",
                "E3",
                "Youkai Bracelet",
            ],
            note: ""
        },
    },

    youkai_bracelet: {
        title: "Youkai Bracelet",
        description: "All abilities, loot, and damaging debuffs deal 40 more damage. If a % chance succeeds, this effect ends until the end of battle.",
        tier: "S",
        summary: "Actually goated on Pyromancer surprisingly. You don't take that much damage boosts so this is pretty undiluted flat +40, and you click a LOT of the small damage loot. Positive at base, just don't press your Special. The obvious problem with this is that you lose access to all the % based items which tend to be very strong, but the damage increase from other sources (mostly loot) usually make it very worth it. Maybe give this up if you're the only % user in the lobby, but it's a very strong item",
        synergies: {
            items: [
                "E1",
                "E3",
                "Kyou No Omikuji",
                "Bloodflower Brooch",
                "Sparrow Feather",
                "Spinning Chakram"
            ],
            note: "every loot, every debuff including Bleed and Burn will work on this, too lazy to list them all, but these are the important ones"
        },

        give: [
            {
                character: "Grenadier",
                note: "Not only does she love the flat 40 on her abilities themselves, she has debuffs built in and tends to pick up debuffs and debuff based synergies as a result"
            },
            {
                character: "Sniper",
                note: "Similar to Grenadier except she innately starts off with a debuff. Slightly worse as she does lose one of her strongest gems while Grenadier loses nothing important, and Grenadier uses the Youkai items far far better than Sniper"
            },
            {
                character: "Spellsword",
                note: "40 flat is insane on her and she uses all the items that you're coping for with Youkai well, while also liking Bleed a fair bit more than you"
            }
            
        ],

        similar: [
            {
                character: "Shadow",
                note: "Likes the +40 flat a lot, likes Bleed a lot more than you and uses all the Youkai items well. She does lose one of her strongest gems in G1, but if you can give up Youkai to her, try to do so as her item pool is fairly limited in general, and this is one of her strongest"
            },

        ],

        contest: [
            {
                character: "Druid",
                note: "Likes the +40 flat, but not more than you. Because of S4, she wants to pick up random debuffs anyway. Doesn't use Youkai items very well and buying G4 will break this very strong item, so you might want to take this from her anyway to prevent your Druids from doing dumb things like skip G4 because they have Youkai. Also has e2."
            }
        ]

    },

    oni_staff: {
        title: "Oni Staff",
        description: "Your Special deals 30% more damage. When a % chance succeeds, your Special goes on an 8s cooldown",
        tier: "niche",
        summary: "E3",
    },

    kappa_shield: {
        title: "Kappa Shield",
        description: "Your Defensive has a 3s shorter cooldown, but can no longer be reset by ability or loot effects.",
        tier: "niche",
        summary: "Without Rabbitluck possibility (or a Lullaby Harp or something) this will not be negative ever, but it just doesn't have enough of an impact to be worth shutting off g4 at all. If there's nothing and it is final chest while you have a non g4 Defensive, take it I guess",
    },

    red_tanzaku: {
        title: "Red Tanzaku",
        description: "Miracles occasionally happen.",
        tier: "this exists",
        summary: "Has a bunch of effects I'm too lazy to list out, but can proc only one of them per fight. Is affected by Luck (any Luck item is enough to max all of the effects, and Kyou no Omikuji will disable it entirely). If you die with this with the Rabbitluck buff, you will come back to life and heal your entire team (including yourself) for 1 hp",
    },

    vega_spear: {
        title: "Vega Spear",
        description: "Your Primary deals 70% more damage, but gains a 7s cooldown. When a % chance succeeds, its cooldown resets.",
        tier: "S",
        summary: "70%. And the % part is not even a downside because of how you tend to build. This slightly shuts you out of cdr based things but makes your % stuff much stronger. While I list priorities, you are top priority if there is already Rabbitluck.",
        synergies: {
            items: [
                "Darkglass Spear",
                "R2",
                "G2",
                "S2",
                "G3",
                "R1"
            ],
            note: "Too lazy to list every % item and every Primary buff item, I trust you to figure them out. Being a buff, E2's Abyssal Flame will stack multiplicatively with Vega Spear, while E1 being a % increase, will stack additively"
        },
        give: [
            {
                character: "Sniper",
                note: "This guy has access to Primary burn, and innate Supercharge (and Omegacharge). She also innately bypasses the Vega downside entirely and tends to want to build around her Primary so Vega never really falls off on her. Has a very strong highroll in E1 + G3"
            },
        ],
        similar: [
            {
                character: "Hammermaid",
                note: "Also no real downside on her because of how her character works. You will tend to have a stronger highroll with Vega, but Maid uses this incredibly well and doesn't have as large of an item pool, so you might want to give this up to her and take a slightly worse item. Unlike you, both she and Sniper don't actually need % items after Vega either, most of which are fairly contested."
            },
        ],
    },

    altair_dagger: {
        title: "Altair Dagger",
        description: "Whenever you use your Secondary, has a 70% chance to additionally slice to your left and right, dealing 80 damage. Damage and radius increase by 30% for every time in a row this effect succeeds, up to 9 times.",
        tier: "S",
        summary: "Your gameplan revolves around you being able to spam Secondary as much as possible. More importantly, you want all % procs that will be relevant to you throughout the game, to go on you instead of another character. A much better version of Assassin's Knife, also works the good way with Old Bonnet (the damage increase actually scales on top of Bonnet/Haunted Gloves)",
        synergies: {
            items: [
                "E3",
                "Windbite Dagger",
                "Haunted Gloves",
                "Kunoichi Hood",
                "Old Bonnet",
                "Darkcloud Necklace",
                "Usagi Kamen",
                "Colorful Earrings"
            ],
            note: "I'm not going to list every % proc item, but another cute thing about having an external % proc is that you can now easily buy E3 without having to worry about cutting off your innate %. E3 also doubly acts as a synergy as it leaves way more gcd time to go on Secondary (now the only ability that uses all your gcd time).\n\nTo be noted, this procs on use and not on hit, so if you have a 0 damage Secondary, it will still work"
        },
        contest: [
            {
                character: "Dancer",
                note: "Likes having % items on her for similar reasons as you, but does it way worse than you as her Secondary's gcd is far more contested than yours. Becomes the priority on % items after this."
            },
        ],
        cope: [
            {
                character: "Wizard",
                note: "Has a very strong highroll out in either s2 or g4, and her s2+g4 outpaces any usage you could have of this, let alone her s1+s2+g4. Becomes the priority on % items after this"
            },
            {
                character: "Defender",
                note: "Has a decent highroll out in s2, and if she gets this, she's now the priority on all % items"
            }
        ],
    },

    phantom_dagger: {
        title: "Phantom Dagger",
        description: "Your Secondary now only deals 10 damage, and applies (325) Ghostflame",
        tier: "B",
        synergies: {
            items: [
                "Haunted Gloves",
                "Timespace Dagger",
                "Witch's Cloak",
                "Darkcloud Necklace",
                "Venom Hood",
                "E2",
                "E1"
            ],
            note: "Ghostflame is affected by global % damage increase and buffs, so both E2's Abyssal Flame and E1 work on it. Timespace Dagger and Haunted Gloves override the 10 damage."
        },
        summary: "Obvious usecase would be after Timespace or Haunted Gloves, where this is just free no downside +108~ dps. It's still decent otherwise, around a +48~ dps gain on a skill that will never get better scaling outside the 2 exceptions that both override the 10 damage",
    },

    cursed_candlestaff: {
        title: "Cursed Candlestaff",
        description: "Your Special now only deals 10 damage, and applies (400) Ghostflame",
        tier: "niche",
        synergies: {
            items: [
                "Old Bonnet",
                "Haunted Gloves",
                "Obsidian Rod",
                "Witch's Cloak",
                "Darkcloud Necklace",
                "Venom Hood",
                "E2",
                "E1"
            ],
            note: "Ghostflame is affected by global % damage increase and buffs, so both E2's Abyssal Flame and E1 work on it. Obsidian Rod, Haunted Gloves and Old Bonnet override the 10 damage."
        },
        summary: "Obvious usecase would be after Obsidian Rod or Old Bonnet, where this is just free no downside +160~ dps. Otherwise this is like, okay, but shuts off O2+E3 things or anything with cdr in general. Not that unpickable but like do you really have nothing else to pick? No qol item? No team support item?",
    },

    maid_outfit: {
        title: "Maid Outfit",
        description: "Afflicts surrounding enemies with (325) Ghostflame when you gain invulnerability. Slightly increases movement speed.",
        tier: "A- (o2 slop but good)",
        synergies: {
            items: [
                "Witch's Cloak",
                "Darkcloud Necklace",
                "Venom Hood",
                "Peridot Rapier",
                "Cloud Guard",
                "Garnet Staff",
                "Stuffed Rabbit",
                "Iron Greaves",
                "Stormdance Gown",
                "E2",
                "E1",
                "O2",
                "E4",
                "G4"
            ],
            note: "Ghostflame is affected by global % damage increase and buffs, so both E2's Abyssal Flame and E1 work on it. Usual debuff synergies apply, you can figure them out"
        },
        summary: "43 dps at base if you use your iframe off cd, caps at a bit less than 130 if you can invuln every 5s, not much more to say about it",
    },

    calling_bell: {
        title: "Calling Bell",
        description: "Every 12s, afflicts surrounding enemies with (325) Ghostflame.",
        tier: "A- (o2 slop but good)",
        synergies: {
            items: [
                "Witch's Cloak",
                "Darkcloud Necklace",
                "Venom Hood",
                "Lion Charm",   
                "Firescale Corset",        
                "E2",
                "E1",
                "O2",
                "E4",
                "G4"
            ],
            note: "Ghostflame is affected by global % damage increase and buffs, so both E2's Abyssal Flame and E1 work on it. Usual debuff synergies apply, you can figure them out. Every cdr applies etc."
        },
        summary: "54~ dps at base if it always lands, pretty good.",
    },

    grandmaster_spear: {
        title: "Grandmaster Spear",
        description: "Your Primary's damage increases by 40%. Your Special's cooldown increases by 4s.",
        tier: "A",
        summary: "Completely free 40% boost at base on your important ability, but the +4 does matter on your best Special gem (E3).",
    },

    teacher_knife: {
        title: "Teacher Knife",
        description: "Your Secondary's damage increases by 40%. 2s of cooldown is added to your Primary.",
        tier: "niche",
        summary: "Not that niche, this is free after e1, or Vega Spear or something like that, or the downside is not that relevant if most of your damage is from your Timespace Dagger Secondary. But it does make your cdr based gameplans harder, and is irrelevant with 2 gems that negate the downside. I mainly throw it in the niche tier because while the downside is fairly easy to bypass, the upside is not that good, not without a fairly big Secondary in the first place. All % damage boosts are additive and all buffs are multiplicative with that, so for example if you had this, Ruins Sword, Flow Dex and Smite, your Secondary would gain a total of (40% + 100%) * (70% + 10%)",
    },

    tactician_rod: {
        title: "Tactician Rod",
        description: "Your Secondary's damage increases by 40%. 2s of cooldown is added to your Primary.",
        tier: "niche",
        summary: "Don't click this without 2s cdr or unless you have permanent Rabbitluck or something. O2 doesn't work on this don't try it.",
    },

    spiked_shield: {
        title: "Spiked Shield",
        description: "When an ability or loot effect erases projectiles in a radius around you, deal 300 damage to that radius as well.",
        tier: "Rabbitluck cope",
        summary: "Defensive spam, not much to say here. S+ and you just click this over everyone else if you have G4 with Rabbitluck. Cute with S3 as well. Another cute interaction is when Stoneskin wears off, it procs this, including Stoneskin on other people if you activated Boulder Shield on them. Garnet Staff + S3 will proc this twice.",
        synergies: {
            items: [
                "Rabbitluck G4",
                "S3",
                "O2",
                "E4",
                "G4",
                "Garnet Staff",
                "Kunoichi Hood",
                "Darkcloud Necklace",
                "Boulder Shield"
            ],
            note: "While not as strong as Rabbitluck G4, even regular G4/E4 with your bread and butter S1/O2/E3 is still extremely fast at proccing this. A reminder that G4 depends on how fast you proc your other abilities, so of course the usual synergies that apply to making you a fast spammer, apply to Spiked Shield.\n\n Technically Gemini Necklace is a synergy but... you're not clicking that item most of the time. All the usual loot synergies apply etc\n\nO2/S3 is also extremely fast at proccing this, but you do have to be at range."
        },
        give: [
            {
                character: "Defender",
                note: "Her Special innately clears bullets, this item is her birthright. It is however yours if there's already Rabbitluck G4"
            },
            {
                character: "Ancient",
                note: "Not only does she have her gameplan revolve around a low cd Defensive, she has a highroll in e4 to clear projectiles on every Special use"
            }


        ]
    },

    battlemaiden_armor: {
        title: "Battlemaiden Armor",
        description: "Using your Defensive will reset loot and ability cooldowns with less than 8s left on their timer.",
        tier: "Rabbitluck cope",
        summary: "Just leave this thing to other classes, a lot of them use it very well. It's good if you already have a lot of low cd loot, and game winning with Lullaby Harp (in which case you do instantly click it), but otherwise amounts to 1 Primary reset every now and then.\n\nTo be noted, you press Defensive when your item says 7s on the counter, not 8s",
        synergies: {
            items: [
                "Rabbitluck G4",
                "O2",
                "E2",
                "E3",
                "E4",
                "G4",
                "Lullaby Harp",
                "Mermaid Scalemail",
                "Pajama Hat",

            ],
            note: "All the small cd loot items and most of the cdr apply too, but I'm too lazy to list them, you can figure them out. If you do get Battlemaiden Armor and Lullaby Harp together, all the usual Defensive spam items also fall under synergies"
        },
    },

    gladiator_helmet: {
        title: "Gladiator Helmet",
        description: "Abilities and loot that have cooldowns deal 20% more damage.",
        tier: "B",
        summary: "You pick up a lot of cd items and few debuff items so this is close to 20% global damage increase but also, 20% is just not that much lol. It's okay I guess",
    },

    bluebolt_staff: {
        title: "Bluebolt Staff",
        description: "Your Primary applies (20) Spark (for 5 seconds).",
        tier: "this exists",
        summary: "20 dps (unless aoe), synergises with items that work off of multihit as it gives you 1 hit every second for free, not much else to say. Completely awful item in single target and not that good in aoe but oh well at least it contributes a lot to multihits in Sanctum",
        synergies: {
            items: [
                "E1",
                "E2",
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace"

            ],
            note: "Spark application is snapshotted, which means the initial number depends on what buffs (like E2's Abyssal Flame) and global % up (like E1's passive boost) you had when it was applied. It also scales off of the amount of Bleed the enemy has. Too lazy to add multihit based synergies or debuff based synergies but you can figure"
        },
    },

    lapis_sword: {
        title: "Lapis Sword",
        description: "Your Secondary applies (20) Spark (for 5 seconds).",
        tier: "this exists",
        summary: "20 dps (unless aoe), synergises with items that work off of multihit as it gives you 1 hit every second for free, not much else to say. Completely awful item in single target and not that good in aoe but oh well at least it contributes a lot to multihits in Sanctum",
        synergies: {
            items: [
                "E1",
                "E2",
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace"

            ],
            note: "Spark application is snapshotted, which means the initial number depends on what buffs (like E2's Abyssal Flame) and global % up (like E1's passive boost) you had when it was applied. It also scales off of the amount of Bleed the enemy has. Too lazy to add multihit based synergies or debuff based synergies but you can figure"
        },
    },

    shockwave_tome: {
        title: "Shockwave Tome",
        description: "Your Special applies (30) Spark (for 5 seconds).",
        tier: "this exists",
        summary: "30 dps (unless aoe), synergises with items that work off of multihit as it gives you 1 hit every second for free, not much else to say. Completely awful item in single target and not that good in aoe but oh well at least it contributes a lot to multihits in Sanctum",
        synergies: {
            items: [
                "E1",
                "E2",
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace"

            ],
            note: "Spark application is snapshotted, which means the initial number depends on what buffs (like E2's Abyssal Flame) and global % up (like E1's passive boost) you had when it was applied. It also scales off of the amount of Bleed the enemy has. Too lazy to add multihit based synergies or debuff based synergies but you can figure"
        },
    },
    
    battery_shield: {
        title: "Battery Shield",
        description: "Every 30 times you or debuffs you apply deal damage to an enemy, your Defensive's cooldown resets.",
        tier: "unrankable (qol and other misc)",
        items: [
                "S2",
                "S3"
            ],

        summary: "I'm not listing every Defensive spam or multihit items but yes those are synergies. There's usually better users for it than you since you don't tend to play around multihitting, but it's still fairly good for safety",
    },

    raiju_crown: {
        title: "Raiju Crown",
        description: "Every 20 times you or debuffs you apply deal damage to an enemy, apply (40) Spark (for 5 seconds) to all enemies.",
        tier: "B",
        summary: "40 dps (unless aoe), synergises with items that work off of multihit as it gives you 1 hit every second for free, not much else to say. Counts towards itself and it's alright in single target, and pretty good in Sanctum",
        synergies: {
            items: [
                "E1",
                "E2",
                "Venom Hood",
                "Witch's Cloak",
                "Darkcloud Necklace"

            ],
            note: "Spark application is snapshotted, which means the initial number depends on what buffs (like E2's Abyssal Flame) and global % up (like E1's passive boost) you had when it was applied. It also scales off of the amount of Bleed the enemy has. Too lazy to add multihit based synergies or debuff based synergies but you can figure"
        },
    },

    staticshock_earring: {
        title: "Staticshock Earrings",
        description: "Every 10 times you or debuffs you apply deal damage to an enemy, deal 200 damage to all enemies.",
        tier: "A",
        summary: "multihit payoff, not much more to say. This is a fairly contested item so try to find something else to click if there's someone who wants this. Less efficient but easier to trigger (and not as important to snapshot) version of Blackbolt Ribbon. Like all damage dealing loot, this will work with Counter, Smite, Blackstrike, Vanish/Ghost, Super, Abyssal Flame, Warcry and Shadowcry, so if you can, try to time your Blackbolt proc while buffed.",
        synergies: {
            items: [
                "S1",
                "E1",
                "E2",
                "O2",
                "S2",
                "S3",
                "S4"
            ],
            note: "O2 being a synergy as it lets you proc all your loot and your Primary faster. E2 for the same reason + Abyssal Flame working on it. E1 and S4's damage increase applies to Earrings too (as long as Ghost is active when Earring procs for S4). S1 being a synergy as it procs faster than base Primary even with cdr, and also (if bought) proccing S3 faster. Every damage dealing debuff is a synergy, all the small loot are synergies, cdr is a synergy etc I'm too lazy to list all of those though, you get the idea"
        },

    },

    blackbolt_ribbon: {
        title: "Blackbolt Ribbon",
        description: "Every 50 times you or debuffs you apply deal damage to an enemy, deal 1200 damage to all enemies.",
        tier: "A",
        summary: "multihit payoff, not much more to say. This is a fairly contested item so try to find something else to click if there's someone who wants this. Is a more efficient (and easier to snapshot) but harder to trigger version of Staticshock Earrings. Like all damage dealing loot, this will work with Counter, Smite, Blackstrike, Vanish/Ghost, Super, Abyssal Flame, Warcry and Shadowcry, so if you can, try to time your Blackbolt trigger while buffed by these.",
        synergies: {
            items: [
                "E1",
                "E2",
                "O2",
                "S2",
                "S3",
                "S4"
            ],
            note: "O2 being a synergy as it lets you proc all your loot and your Primary faster. E2 for the same reason + Abyssal Flame working on it. E1 and S4's damage increase applies to Earrings too (as long as Ghost is active when Earring procs for S4). S1 being a synergy as it procs faster than base Primary even with cdr, and also (if bought) proccing S3 faster. Every damage dealing debuff is a synergy, all the small loot are synergies, cdr is a synergy etc I'm too lazy to list all of those though, you get the idea"
        },

    },

    stormdance_gown: {
        title: "Stormdance Gown",
        description: "Every 40 times you or debuffs you apply deal damage to an enemy, gain invulnerability for 5s.",
        tier: "unrankable (qol and other misc)",
        summary: "Somewhat hard to trigger at base, but it's fairly controllable and 5 seconds of invulnerability is really long and can skip failed mechs of difficult corpses better than your base iframe. It's also not too hard (especially after something like Windbite E1, which by itself is 6 hits a second) to just hit the 40 counter faster than 5 seconds so you're permanently invulnerable",
        synergies:{
        items: [
                "S1",
                "S2",
                "S3",
                "O2",
                "E2",
                "Windbite Dagger",
                "Storm Petticoat",
                "Butterfly Hairpin",
                "Maid Outfit",
                "Caver's Cloak",
                "Polar Coat"
            ],
            note: "O2/E2 being a synergy as it lets you proc all your loot and your Primary faster.  S1 being a synergy as it procs faster than base Primary even with cdr, and also (if bought) proccing S3 faster. Windbite E1 being the fastest possible you can proc your Primary + Secondary also another synergy. Every damage dealing debuff is a synergy, all the small loot are synergies, cdr is a synergy etc I'm too lazy to list all of those though, you get the idea"
        },
        
    },

    

    crane_katana: {
        title: "Crane Katana",
        description: "Gain Flow-Str (for 5 seconds) every time you move 15 rabbitleaps.",
        tier: "A",
        summary: "If you're constantly moving, this is almost permanent uptime, with E1 it's just permanent uptime on your best ability",
        synergies:{
        items: [
                "E2",
                "O2",
                "Darkglass Spear",
                "Old Bonnet"
            ],
            note: "movement speed up is a synergy of course, and so is every Primary gem, but don't buy like, E1 over thinking about your shop more just because of this.\n\nAll % damage boosts are additive and all buffs are multiplicative with that, so for example if you had this, Giant Stone Club, and Smite, your Primary would gain a total of (70%) * (70% + 10%)"
        },

    },

    tornado_staff: {
        title: "Tornado Staff",
        description: "Gain Flow-Int (for 5 seconds) every time you move 15 rabbitleaps.",
        tier: "B",
        summary: "If you're constantly moving, this is almost permanent uptime, with E1 it's just permanent uptime",
        synergies:{
        items: [
                "E2",
                "O2",
                "Obsidian Rod",
            ],
            note: "movement speed up is a synergy of course, and so is every Special gem, but don't buy like, E1 over thinking about your shop more just because of this.\n\nAll % damage boosts are additive and all buffs are multiplicative with that, so for example if you had this, Mountain Staff, and Smite, your Special would gain a total of (70%) * (200% + 10%)"
        },

    },

    falconfeather_dagger: {
        title: "Falconfeather Dagger",
        description: "Gain Flow-Dex (for 5 seconds) every time you move 15 rabbitleaps.",
        tier: "B",
        summary: "If you're constantly moving, this is almost permanent uptime, with E1 it's just permanent uptime",
        synergies:{
        items: [
                "E2",
                "O2",
                "S2",
                "Timespace Dagger",
                "Haunted Gloves"
            ],
            note: "movement speed up is a synergy of course, and so is s2, but don't buy like, E1 over thinking about your shop more just because of this.\n\nAll % damage boosts are additive and all buffs are multiplicative with that, so for example if you had this, Ruins Sword, and Smite, your Secondary would gain a total of (70%) * (100% + 10%)"
        },

    },

    cloud_guard: {
        title: "Cloud Guard",
        description: "Gain invulnerability for 1 second every time you move 10 rabbitleaps.",
        tier: "unrankable (qol and other misc)",
        summary: "Fairly easy to trigger condition on a character as fast as Pyromancer, and a 1 second invulnerability at that, this thing might as well give you more than a whole extra Defensive if used well. One of the best safety items on Pyromancer that doesn't even require you to forgo your dps like something like Garnet Staff or Peridot Rapier might and doesn't have a delay like Iron Greaves, just move",
        synergies:{
        items: [
                "E1",
                "E2",
                "Storm Petticoat",
                "Butterfly Hairpin",
                "Maid Outfit",
                "Caver's Cloak",
                "Polar Coat"
            ],
            note: "of course if you don't care about safety at all, it also gives a very fast invulnerability proc for all the invuln items"
        },
    },

    talon_charm: {
        title: "Talon Charm",
        description: "Deals 150 damage to all enemies every time you move 5 rabbitleaps.",
        tier: "A",
        summary: "If you're constantly moving, this is roughly 70-80 dps, with E1 it's roughly 110 dps. And it's aoe. Ridiculous dps for a completely free condition.",
        synergies:{
        items: [
                "E1",
                "Old Bonnet",
                "Darkcloud Necklace",
                "Kunoichi Hood"
            ],
            note: "movement speed up is a synergy of course, but don't buy like, E1 over thinking about your shop more just because of this."
        },
    },

    hermes_bow: {
        title: "Hermes Bow",
        description: "Every 10s, fires a projectile at your targeted enemy that deals 250 damage. Cooldown resets every time you move 10 rabbitleaps.",
        tier: "A",
        summary: "If you're constantly moving, this is roughly 60-70 dps, with E1 it's roughly 90-95 dps. Worse than Talon Charm in raw dps, but it is a fast Lion Charm proc and has every cd item related synergy",
        synergies:{
        items: [
                "E1",
                "Darkcloud Necklace",
                "Kunoichi Hood",
                "Gladiator Helmet",
                "Lion Charm",
                "Timemage Cap"
            ],
            note: "movement speed up is a synergy of course, but don't buy like, E1 over thinking about your shop more just because of this"
        },
    },

    tiny_wings: {
        title: "Tiny Wings",
        description: "Dramatically (+5) increases movement speed.",
        tier: "unrankable (qol and other misc)",
        summary: "+5 movement speed idk what else I can say about this",
    },

    feathered_overcoat: {
        title: "Feathered Overcoat",
        description: "Dramatically (+5) increases movement speed.",
        tier: "unrankable (qol and other misc)",
        summary: "This kind of just sucks, you don't need the speed boost and your Defensive isn't irrelevant for dps. Spell Manifest and Merran's no invuln sections also just strip you of this",
    },

    sandpriestess: {
        title: "Sandpriestess Spear",
        description: "Your Primary has a 40% chance to grant you Flash-Dex.",
        tier: "A-",
        summary: "While you usually don't care as much about the Flash Dex itself, this will usually land on your Secondary without effort, and you want to pool all % on yourself",
        synergies: {
            items: [
                "E3",
                "S2",
                "Usagi Kamen",
                "Colorful Earrings",
                "Sacred Bow",
                "Desert Earrings",
                "Timespace Dagger"
            ],
            note: "I'm not going to list every % proc item, but another cute thing about having an external % proc is that you can now easily buy E3 without having to worry about cutting off your innate %. E3 also doubly acts as a synergy because even if you put in 0 effort, at least every second Flash Dex is forced to land on Secondary at base"
        },
        give: [
            {
                character: "Druid",
                note: "Druid has a huge ass Secondary that works very well with snapshots like Flash Dex, and never really falls off. Very easy to micro this too."
            },
            {
                character: "Ancient",
                note: "Also strong on her with a good payoff in r2, but a bit harder to micro. Can take this from Ancient if they don't want to micro this, or they already have something like a 1s Defensive that leaves no gcd time for Primary"
            },
            {
                character: "Sniper",
                note: "Strong on her, but a bit annoying to micro. Still lines up with Sniper's natural rotation"
            },

        ],
        contest: [
            {
                character: "Dancer",
                note: "Likes having % items on her for similar reasons as you, usually lines up with her rotation and has a nice highroll in r2. This item is just better on her, and the only reason you would be taking this from her is because you want % items to be on you instead of Dancer"
            },
            {
                character: "Defender",
                note: "Has the funny r2 highroll or the g1 o2 r3 highroll, but also lines up well with her rotation. This item is just better on her, and the only reason you would be taking this from her is because you want % items to be on you instead of Defender"
            }
        ],
        cope: [
            {
                character: "Wizard",
                note: "S1 + S2 + Timespace Dagger NOWAYING. To be fair, S2 and Timespace alone would make Wizard a better pick for this item by far than you, but how is Wizard getting Timespace Dagger in a lobby with you in it"
            }
        ]
    },

    flamedancer: {
        title: "Flamedancer Dagger",
        description: "Your Secondary has a 40% chance to grant you Flash-Str.",
        tier: "S",
        summary: "Very free Flash-Str AND a % chance on the same item holy moly. This item with Vega Spear was one of my rare 10k at Witch. Kind of annoying to micro at base (you stop holding buttons till your Primary is off cd, so you can Flash Str your Primary, wow very difficult micro I know) but just a very high dps ceiling item while also being strong at base.\n\nRun winning synergy with Vega Spear, but also insane with something like Darkglass or Stone Club too. Just a crazy ass item.",
        synergies: {
            items: [
                "E3",
                "R2",
                "O2",
                "R2",
                "R1",
                "Vega Spear",
                "Darkglass Spear",
                "Giant Stone Club",
                "Usagi Kamen",
                "Colorful Earrings",
                "Sacred Bow",
                "Desert Earrings",
                
            ],
            note: "I'm not going to list every % proc item, but another cute thing about having an external % proc is that you can now easily buy E3 without having to worry about cutting off your innate %. E3 also doubly acts as a synergy because now you can throw all your gcd into Secondary only.\n\nAll Primary cdr applies to make Flash Str line up naturally without you having to delay your Secondary/Special.\n\nAll Primary boosts apply for obvious reasons. While G2 is a good synergy with this, it is significantly more annoying to micro than R2 or O2"
        },
        similar: [
            {
                character: "Sniper",
                note: "Lines up well with her rotation and she tends to build around a big Primary anyway, with highrolls on r1 e1"
            },
            {
                character: "Heavyblade",
                note: "Same as Sniper, except her gameplan tends to be even more Primary heavy and Flamedancer gets a lot more procs on her than Sniper. That being said, the rotation on this is a bit more awkward, so if your Heavyblade doesn't seem like someone who would micro Flamedancer you should just take it"
            },
            
        ],
        cope: [
            {
                character: "Defender",
                note: "Has a good highroll in r1/o1(and e1 but who even buys that) + r4"
            },
            {
                character: "Wizard",
                note: "Starts off with a bigger base Primary than you and has a funny highroll in r1 e2, and her r1 e2 Vega Spear highroll is stronger than yours. The rotation on her with Flamedancer is fairly unnatural though"
            },
            {
                character: "Dancer",
                note: "Likes having % items on her for similar reasons as you, usually lines up with her rotation, but Primary is a button she doesn't like clicking as much or building towards in general, and her only big Primary will never work with Flamedancer"
            },
        ]
    },

    whiteflame: {
        title: "Whiteflame Staff",
        description: "Every 2 times you use your Special, gain Flash-Str",
        tier: "A",
        summary: "More annoying to micro than Flamedancer but Flash-Str is Flash-Str. All the priority chart only account for if both a) you are willing to micro this, and b) that player is willing to micro it. If you're reading this, you probably are not microing this and should just give it up to someone who will",
        give: [
            {
                character: "Sniper",
                note: "Lines up well with her rotation and she tends to build around a big Primary anyway, with highrolls on r1 e1"
            },
            {
                character: "Heavyblade",
                note: "Lines up perfectly with her rotation"
            },
            
        ],
        similar: [
            {
                character: "Defender",
                note: "Has a strong highroll in r1/o1(and e1 but who even buys that) + r4 (+s3), and I think if you are unwilling to micro Whiteflame, you should just give it up to Defender because the rotation is very easy on her"
            },
        ],
        cope: [
            {
                character: "Wizard",
                note: "Starts off with a bigger base Primary than you and has a funny highroll in r1 e2 o3, Whiteflame is usually utilised better by her, but Primary isn't usually a path the average Wizard player tends to go down, while also having a somewhat unnatural rotation, so it will usually be wasted by her by end game. That being said, if a Wizard is clicking this in the first place, they either know exactly what they're doing and will micro it much better than you, or they are completely clueless about the character"
            },

        ]
    },



    

    











    

    
    



    
    

    
    



    
    


    






    





    


    



    








    






    













    






























};