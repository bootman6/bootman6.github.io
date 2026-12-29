import argparse
import itertools
import json
import os
import random
import time
from dataclasses import dataclass, replace
from multiprocessing import Pool

RUNS = 3000                       # n of fights
FIGHT_SECONDS = 300               # 5 minutes per fight

BASE_CRIT_CHANCE = 0.30
CRIT_BONUS = 0.75

MAX_ACTIONS_PER_FIGHT = 200000    # safety measure
RANDOM_SEED = 12345

GEMS = ["none", "ruby", "sapphire", "emerald", "garnet", "opal"]
ABILITIES = ["primary", "secondary", "special", "defensive"]
ROTATIONS = ["real", "hold4"]

# if 2 things are ready at the exact same moment, the one first in the list goes first
# hold4 is holding 4 > 3 > 2 > 1, real is the 3 > 1 > 4 > 2 one
ACTION_ORDER = {
	"real": ["special_ogcd", "primary", "defensive", "gcd"],
	"hold4": ["defensive", "special_ogcd", "gcd", "primary"],
}

SITE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTPUT_PATH = os.path.join(SITE_DIR, "js", "gem_data.js")

# every single random gimmick a pyro ability can have, and my god pyro has so
# much random bullshit
@dataclass
class Ability:
	damage: float = 0
	hits: int = 1
	cooldown: float = 0
	gcd: float = 0
	ogcd_timer: float = 0
	max_uses: int = 1
	is_ogcd: bool = False

	proc_chance: float = 0
	proc_resets_special: bool = False
	charge_multiplier: float = 0
	bonus_crit_chance: float = 0
	damage_boost: float = 1.0
	fires_with_secondary: bool = False

	extra_hits_chance: float = 0    # this one is for s2
	extra_hits: int = 3
	resets_primary_on_use: bool = False
	charge_on_use: float = 0
	garnet_reset_chance: float = 0
	grants_abyssal: bool = False
	cuts_other_cooldowns: bool = False

	can_be_reset: bool = True
	bonus_hit_chance: float = 0     # this one is for g3

	resets_primary: bool = False
	resets_special: bool = False
	grants_ghost: bool = False
	reset_on_attack_chance: float = 0


BASE_ABILITIES = {
	"primary": Ability (
		damage = 140,
		cooldown = 3,
		ogcd_timer = 1.0,
		proc_chance = 0.5,
		proc_resets_special = True,
		charge_multiplier = 1.5
		),
	"secondary": Ability (
		damage = 50,
		hits = 2,
		gcd = 1.2
		),
	"special": Ability (
		damage = 260,
		cooldown = 12,
		gcd = 1.4
		),
	"defensive": Ability (
		cooldown = 15,
		ogcd_timer = 0.7,
		resets_primary = True,
		charge_multiplier = 1.5
		),
}

GEM_CHANGES = {
	"primary": {
		"ruby": dict (
			damage = 260
			),
		"sapphire": dict (
			damage = 100,
			max_uses = 2,
			ogcd_timer = 0.7
			),
		"emerald": dict (
			damage = 100,
			cooldown = 0,
			ogcd_timer = 0,
			proc_chance = 0,
			proc_resets_special = False,
			charge_multiplier = 0,
			fires_with_secondary = True,
			damage_boost = 1.20
			),
		"garnet": dict (
			proc_chance = 0.60,
			bonus_crit_chance = 0.05
			),


		# this is 6s in game but o1 always lands while s3 is already back off cd, which means
		# the reset + charge literally never happens in game unless def is pressed. at 6s the sim 
		# only did that like half the time, at 6.2 it works like in game.
		#
		# the waddler clanker said it's because abilities are forced to have 0.15
		# between any ability use and have a 0.6s reset threshold, but for some reason
		# implementing this breaks other things that i cba to fuck with right now

		"opal": dict (
			damage = 250,
			cooldown = 6.2,
			proc_chance = 1.0,
			charge_multiplier = 2.0
			),
	},
	"secondary": {
		"ruby": dict (
			damage = 0,
			gcd = 1.6,
			resets_primary_on_use = True,
			charge_on_use = 2.0
			),
		"sapphire": dict (
			extra_hits_chance = 0.40
			),
		"emerald": dict (
			grants_abyssal = True
			),
		"garnet": dict (
			damage = 0,
			garnet_reset_chance = 0.25
			),
		"opal": dict (
			cuts_other_cooldowns = True
			),
	},
	"special": {
		"ruby": dict (
			damage = 350,
			cooldown = 20
			),
		"sapphire": dict (
			damage = 90,
			hits = 4,
			cooldown = 5
			),
		"emerald": dict (
			damage = 500,
			cooldown = 6,
			gcd = 0,
			ogcd_timer = 1.0,
			is_ogcd = True,
			can_be_reset = False
			),
		"garnet": dict (
			damage = 250,
			bonus_hit_chance = 0.50
			),
		"opal": dict (
			max_uses = 2
			),
	},
	"defensive": {
		"ruby": dict (
			damage = 450
			),
		"sapphire": dict (
			cooldown = 12,
			grants_ghost = True
			),
		"emerald": dict (
			max_uses = 2,
			ogcd_timer = 1.0
			),
		"garnet": dict (
			reset_on_attack_chance = 0.10
			),
		"opal": dict (
			cooldown = 12,
			resets_special = True,
			charge_multiplier = 2.0
			),
	},
}


@dataclass
class Loadout:
	primary: Ability
	secondary: Ability
	special: Ability
	defensive: Ability


def build_loadout(gems):
	abilities = {}
	for slot in ABILITIES:
		abilities[slot] = replace(BASE_ABILITIES[slot], **GEM_CHANGES[slot].get(gems[slot], {}))
	loadout = Loadout(**abilities)

	# g1 makes g2's reset 35% and g3's bonus hit 60%
	if gems["primary"] == "garnet" and gems["secondary"] == "garnet":
		loadout.secondary.garnet_reset_chance = 0.35
	if gems["primary"] == "garnet" and gems["special"] == "garnet":
		loadout.special.bonus_hit_chance = 0.60

	# g2 adds 3s to every other cooldown
	if gems["secondary"] == "garnet":
		for ability in (loadout.primary, loadout.special, loadout.defensive):
			ability.cooldown += 3
	return loadout

def crit_multiplier(loadout):
	crit_chance = BASE_CRIT_CHANCE + loadout.primary.bonus_crit_chance
	return 1 + crit_chance * CRIT_BONUS


@dataclass
class Stats:
	final_damage: float = 0.0
	casts: int = 0

# this section handles ability cooldowns/uses/resets
class Cooldown:
	def __init__(self, ability):
		self.ability = ability
		self.uses_left = ability.max_uses # relevant for s1/o3/e4
		self.recharge_times = []		  # the time at which it can be used again
		self.locked_until = 0             # ogcd timer


	# reset, from prim or g2 or o4 or whatever
	def refill(self):
		self.uses_left = self.ability.max_uses
		self.recharge_times = []

	# hands back every use for an ability whose cooldown has gotten over
	def collect_recharged(self, now):
		while self.recharge_times and self.recharge_times[0] <= now and self.uses_left < self.ability.max_uses:
			self.recharge_times.pop(0)
			self.uses_left += 1

	# returns earliest time this ability can be used (can be in the past)
	def ready_at(self):
		if self.uses_left > 0:
			return self.locked_until
		next_recharge = min(self.recharge_times) if self.recharge_times else float("inf")
		return max(next_recharge, self.locked_until)

# you'll NEVER guess what this section is for !!
class Fight:

	def __init__(self, loadout, random, rotation, stats):
		self.loadout = loadout
		self.random = random
		self.action_order = ACTION_ORDER[rotation]
		self.stats = stats

		# all 3 cd abilities
		self.pools = {
			"primary": Cooldown(loadout.primary),
			"special": Cooldown(loadout.special),
			"defensive": Cooldown(loadout.defensive),
		}
		self.primary_charges = []
		self.special_charges = []
		self.clock = 0
		self.gcd_free_at = 0
		self.abyssal_until = -1
		self.ghost_active = False
		self.secondary_casts = 0

	def damage_multiplier(self, now):
		multiplier = self.loadout.primary.damage_boost
		# e2 just in case you think abyssal could mean literally anything else wow
		if self.abyssal_until > now:
			multiplier *= 1.20

		# s4's ghost, gets used up by the next special or secondary hit
		# but not primary importantly, stupid ass note but my dumbass actually
		# forgot for like an hour of this on why on earth the damage was being diff
		# in game and in sim because i literally forgot prim didn't break ghost
		if self.ghost_active:
			multiplier *= 1.60
		return multiplier

	# consume the current charge on that ability
	def take_charge(self, charges):
		if charges:
			return charges.pop(0)
		return 1

	# only one charge can be held at a time, a bigger one replaces a smaller one
	def give_charge(self, charges, multiplier):
		if charges:
			charges[0] = max(charges[0], multiplier)
		else:
			charges.append(multiplier)

	def deal_damage(self, base_damage, now, stats, charge_multiplier=1):
		if base_damage <= 0:
			return
		damage = base_damage * self.damage_multiplier(now) * charge_multiplier
		stats.final_damage += damage

	def spend_use(self, pool, now):
		cooldown = pool.ability.cooldown

		# e2's buff takes 2s off every NEW cooldown
		if self.abyssal_until > now:
			cooldown = cooldown - 2
		pool.uses_left -= 1
		pool.recharge_times.append(now + cooldown)

	def start_cooldown(self, pool, now):
		pool.locked_until = now + pool.ability.ogcd_timer
		self.spend_use(pool, now)

	def reset_special(self):
		if self.loadout.special.can_be_reset:
			self.pools["special"].refill()

	# for g4 of course, roll the 10%
	def maybe_reset_defensive(self):
		chance = self.loadout.defensive.reset_on_attack_chance
		if chance and self.random() < chance:
			self.pools["defensive"].refill()

	def use_primary(self, now):
		primary, special = self.loadout.primary, self.loadout.special
		charge = self.take_charge(self.primary_charges)
		self.deal_damage(primary.damage, now, self.stats["primary"], charge)
		self.stats["primary"].casts += 1

		# primary can never charge a special that isn't on cd, same for g2 or anything that charges
		# except o4. the reset itself still happens, it just gets wasted if it wasn't on cd
		if primary.proc_chance and self.random() < primary.proc_chance:
			self.pools["special"].collect_recharged(now)
			special_on_cooldown = self.pools["special"].uses_left < special.max_uses
			if primary.proc_resets_special and special.can_be_reset:
				self.pools["special"].refill()
			if primary.charge_multiplier and special.can_be_reset and special_on_cooldown:
				self.give_charge(self.special_charges, primary.charge_multiplier)
		self.maybe_reset_defensive()
		self.start_cooldown(self.pools["primary"], now)

	def use_special_as_ogcd(self, now):
		special = self.loadout.special
		charge = self.take_charge(self.special_charges)
		for _ in range(special.hits):
			self.deal_damage(special.damage, now, self.stats["special"], charge)
		self.stats["special"].casts += 1
		self.maybe_reset_defensive()
		self.start_cooldown(self.pools["special"], now)

	def use_special_on_gcd(self, now):
		special = self.loadout.special
		was_charged = bool(self.special_charges)
		charge = self.take_charge(self.special_charges)
		for _ in range(special.hits):
			self.deal_damage(special.damage, now, self.stats["special"], charge)
		
		# g3 only rolls the bonus hit if the special was charged, and the charge boosts that hit too
		if special.bonus_hit_chance and was_charged and self.random() < special.bonus_hit_chance:
			self.deal_damage(250, now, self.stats["special"], charge)
		self.ghost_active = False
		self.stats["special"].casts += 1
		self.start_cooldown(self.pools["special"], now)
		self.gcd_free_at = now + special.gcd
		self.maybe_reset_defensive()

	def use_defensive(self, now):
		defensive = self.loadout.defensive
		self.deal_damage(defensive.damage, now, self.stats["defensive"])
		if defensive.resets_primary:
			self.pools["primary"].refill()
		if defensive.resets_special:
			self.reset_special()
		if defensive.grants_ghost:
			self.ghost_active = True
		
		# o4 is the exception, it charges spec prim even if it's not on cd
		if defensive.charge_multiplier:
			self.give_charge(self.primary_charges, defensive.charge_multiplier)
			if defensive.resets_special:
				self.give_charge(self.special_charges, defensive.charge_multiplier)
		self.start_cooldown(self.pools["defensive"], now)

	def use_secondary(self, now):
		primary, secondary, special = self.loadout.primary, self.loadout.secondary, self.loadout.special

		if secondary.resets_primary_on_use:
			self.pools["primary"].refill()
			self.give_charge(self.primary_charges, secondary.charge_on_use)

		# e1 goes after r2, so the supercharge already applies on the same cast
		if primary.fires_with_secondary:
			charge = self.take_charge(self.primary_charges)
			self.deal_damage(primary.damage, now, self.stats["primary"], charge)
			self.stats["primary"].casts += 1

		# g2 rolls two separate 25%s every cast, one for primary and one for special
		# the special one resets it if it's on cd (the same special then does 3x too)
		# e1 can't be reset so it never gets the 3x from g2
		if secondary.garnet_reset_chance:
			if self.random() < secondary.garnet_reset_chance:
				self.pools["primary"].collect_recharged(now)
				primary_on_cooldown = self.pools["primary"].uses_left < primary.max_uses
				self.pools["primary"].refill()
				if not primary.fires_with_secondary and primary_on_cooldown:
					self.give_charge(self.primary_charges, 3.0)
			if self.random() < secondary.garnet_reset_chance:
				self.pools["special"].collect_recharged(now)
				special_on_cooldown = self.pools["special"].uses_left < special.max_uses
				self.reset_special()
				# the omegacharge also overrides a charge that's already waiting
				if special.can_be_reset and (special_on_cooldown or self.special_charges):
					self.give_charge(self.special_charges, 3.0)

		if secondary.damage > 0:
			hits = secondary.hits
			if secondary.extra_hits_chance and self.random() < secondary.extra_hits_chance:
				hits += secondary.extra_hits
			for _ in range(hits):
				self.deal_damage(secondary.damage, now, self.stats["secondary"])
			self.ghost_active = False

		# e2 wowie
		if secondary.grants_abyssal:
			self.secondary_casts += 1
			if self.secondary_casts % 7 == 0:
				self.abyssal_until = now + 5

		# o2 takes 1s off every cooldown that's already running, nothing to cut if it isn't on cd
		if secondary.cuts_other_cooldowns:
			for pool in self.pools.values():
				pool.recharge_times = [time - 1 for time in pool.recharge_times]

		self.stats["secondary"].casts += 1
		self.gcd_free_at = now + secondary.gcd
		self.maybe_reset_defensive()

	# special is a gcd (unless e3), if it's up it goes before the secondary
	def use_gcd_slot(self, now):
		if not self.loadout.special.is_ogcd:
			self.pools["special"].collect_recharged(now)
			if self.pools["special"].uses_left > 0:
				self.use_special_on_gcd(now)
				return
		self.use_secondary(now)

	def ready_actions(self):
		ready = []
		# e1 fires with every secondary so it doesn't get a button of its own
		if not self.loadout.primary.fires_with_secondary:
			ready.append((max(self.clock, self.pools["primary"].ready_at()), "primary"))
		ready.append((max(self.clock, self.pools["defensive"].ready_at()), "defensive"))
		if self.loadout.special.is_ogcd:
			ready.append((max(self.clock, self.pools["special"].ready_at()), "special_ogcd"))
		ready.append((max(self.clock, self.gcd_free_at), "gcd"))

		return [(time, self.action_order.index(name), name) for time, name in ready if time <= FIGHT_SECONDS]

	def run(self):
		for _ in range(MAX_ACTIONS_PER_FIGHT):
			actions = self.ready_actions()
			if not actions:
				return
			now, _priority, name = min(actions, key=lambda action: (action[0], action[1]))
			self.clock = now

			if name == "primary":
				self.pools["primary"].collect_recharged(now)
				self.use_primary(now)
			elif name == "defensive":
				self.pools["defensive"].collect_recharged(now)
				self.use_defensive(now)
			elif name == "special_ogcd":
				self.pools["special"].collect_recharged(now)
				self.use_special_as_ogcd(now)
			else:
				self.use_gcd_slot(now)

		raise RuntimeError("fight never finished, an action is probably taking no time")


# i was going to do this with maths but i got lazy so: 
# quick lucky unlucky roll, run one fight where every roll fails 
# and one where every roll lands
NEVER_SUCCEEDS = lambda: 0.999999999
ALWAYS_SUCCEEDS = lambda: 0.0


def fixed_luck_dps(loadout, rotation, random_number):
	stats = {slot: Stats() for slot in ABILITIES}
	Fight(loadout, random_number, rotation, stats).run()
	return sum(stats[slot].final_damage for slot in ABILITIES) / FIGHT_SECONDS


def simulate_loadout(gems, rotation):
	loadout = build_loadout(gems)
	random_number = random.Random(RANDOM_SEED).random
	stats = {slot: Stats() for slot in ABILITIES}

	for _ in range(RUNS):
		Fight(loadout, random_number, rotation, stats).run()

	crit = crit_multiplier(loadout)

	def dps(slot):
		return stats[slot].final_damage / RUNS / FIGHT_SECONDS

	all_fail_dps = fixed_luck_dps(loadout, rotation, NEVER_SUCCEEDS)
	all_succeed_dps = fixed_luck_dps(loadout, rotation, ALWAYS_SUCCEEDS)
	average_dps = sum(dps(slot) for slot in ABILITIES)
	special_casts = stats["special"].casts
	return {
		"critMult": crit,
		"primary": dps("primary"),
		"secondary": dps("secondary"),
		"special": dps("special"),
		"defensive": dps("defensive"),
		"total": average_dps,
		"worst": min(all_fail_dps, all_succeed_dps, average_dps),
		"best": max(all_fail_dps, all_succeed_dps, average_dps),
		"specPerMin": (special_casts / RUNS) / FIGHT_SECONDS * 60,
		"primPerMin": (stats["primary"].casts / RUNS) / FIGHT_SECONDS * 60,
		"specInterval": FIGHT_SECONDS / (special_casts / RUNS) if special_casts else 0,
	}


ROW_FIELDS = ["total", "primary", "secondary", "special", "defensive",
			  "critMult", "specInterval", "specPerMin", "primPerMin", "worst", "best"]


# clean up data in gem_data.js
def tidy_numbers(value):
	if isinstance(value, float):
		return int(value) if value.is_integer() else value
	if isinstance(value, dict):
		return {key: tidy_numbers(item) for key, item in value.items()}
	if isinstance(value, list):
		return [tidy_numbers(item) for item in value]
	return value

# 1 specific gem combo + rotation at a time
def simulate_job(job):
	rotation, gem_choices = job
	gems = dict(zip(ABILITIES, gem_choices))
	key = "|".join(gem_choices)
	return rotation, key, simulate_loadout(gems, rotation)


def main():
	parser = argparse.ArgumentParser()
	parser.add_argument("-j", "--jobs", type=int, default=os.cpu_count() or 1)
	args = parser.parse_args()

	# this makes the to do list for how many left, 
	# actually whatever i believe in future boot to read and understand these bro
	jobs = [(rotation, choices) for rotation in ROTATIONS for choices in itertools.product(GEMS, repeat=4)]
	print("simulating %d loadouts on %d processes ..." % (len(jobs), args.jobs), flush=True)

	loadouts = {rotation: {} for rotation in ROTATIONS}
	started = time.time()

	with Pool(args.jobs) as pool:
		for done, (rotation, key, result) in enumerate(pool.imap_unordered(simulate_job, jobs, chunksize=4), 1):
			loadouts[rotation][key] = [round(result[field], 4) for field in ROW_FIELDS]

			if done % 100 == 0 or done == len(jobs):
				elapsed = time.time() - started
				print("  %d/%d  (%.0fs, ~%.0fs left)" % (done, len(jobs), elapsed, elapsed / done * (len(jobs) - done)), flush=True)

	data = {
		"meta": {
			"fields": ROW_FIELDS,
		},
		"loadouts": loadouts,
	}
	with open(OUTPUT_PATH, "w", encoding="utf-8") as out:
		out.write("const GEM_DATA = " + json.dumps(tidy_numbers(data), separators=(",", ":"), ensure_ascii=False) + ";\n")
	print("wrote %s" % OUTPUT_PATH)


if __name__ == "__main__":
	main()
