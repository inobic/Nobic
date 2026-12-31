import type { HeroLaneBuild, HeroPatchUpdate } from './types';

export const MLBB_PATCH_VERSION = 'Patch 2.2.38 / Adv. 2.2.44';

export const MLBB_BATTLEFIELD_HIGHLIGHTS: { title: string; detail: string }[] = [
  {
    title: 'EXP Lane XP Boost',
    detail:
      'EXP Lane minions grant extra XP between minutes 2–5 so sustain side laners keep pace with Junglers and hit power spikes earlier.',
  },
  {
    title: 'Jungler Economy Shift',
    detail:
      'Baseline jungle XP is reduced while Retribution scales per full minute played—keep each hero\'s default recommended Jungle core for Turtle and Lord contests.',
  },
  {
    title: 'Late-Game Skill Scaling',
    detail:
      'EXP and core fighters trade lower early base damage for harder skill scaling, rewarding Damage + Defense sustain builds in EXP lane.',
  },
];

export interface DualLaneHeroConfig {
  primary: HeroLaneBuild;
  alt: HeroLaneBuild;
}

// Helper constructors keep every item name strictly aligned with /public/assets/icons/*.webp
const expSustain = (
  spell: string,
  items: [string, string, string, string, string, string],
  tip: string
): HeroLaneBuild => ({ lane: 'EXP Lane', category: 'side', style: 'sustain', spell, items, tip });

const goldSide = (
  spell: string,
  items: [string, string, string, string, string, string],
  tip: string
): HeroLaneBuild => ({ lane: 'Gold Lane', category: 'side', spell, items, tip });

const midSide = (
  spell: string,
  items: [string, string, string, string, string, string],
  tip: string
): HeroLaneBuild => ({ lane: 'Mid Lane', category: 'side', spell, items, tip });

const jungleHybrid = (
  items: [string, string, string, string, string, string],
  tip: string
): HeroLaneBuild => ({
  lane: 'Jungle',
  category: 'jungle',
  style: 'damage',
  spell: 'Retribution',
  items,
  tip,
});

/**
 * Hero-specific real MLBB builds for ALL 59 dual-lane flex heroes:
 * - EXP Lane ("Sustain build") = Damage + Defense bruiser build
 * - Jungle   ("Damage build")  = Default recommended latest-patch MLBB Jungle build (+ Retribution)
 * - Gold / Mid / Roam          = Standard default role builds (unchanged)
 */
export const DUAL_LANE_BUILDS: Record<number, DualLaneHeroConfig> = {
  // 2 Balmond — Spin sustain bruiser
  2: {
    primary: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Cursed Helmet', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Core jungle Balmond: War Axe gives fast clear and true damage while Cursed Helmet + Oracle keep you alive spinning inside Lord pits.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Cursed Helmet', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Balmond: War Axe + Cursed Helmet shred waves and fighters while Oracle + Dominance Ice sustain long trades.'
    ),
  },
  // 3 Saber — Lock-down burst assassin with survival exit
  3: {
    primary: jungleHybrid(
      ['Tough Boots', 'Blade of the Heptaseas', 'Hunter Strike', 'Malefic Roar', 'Rose Gold Meteor', 'Immortality'],
      'Burst carries with S1 + Ultimate while Rose Gold Meteor shield and Immortality let you survive counter-engages after assassinating.'
    ),
    alt: expSustain(
      'Execute',
      ['Tough Boots', 'Thunder Belt', 'War Axe', 'Dominance Ice', 'Queen\'s Wings', 'Immortality'],
      'Durable anti-dive EXP bruiser: poke waves safely, stack defense, and lock down enemy assassins jumping your backline.'
    ),
  },
  // 4 Alice (Buffed) — Blood Ancestry drain mage-tank
  4: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'Clock of Destiny', 'Dominance Ice', 'Oracle', 'Winter Crown', 'Immortality'],
      'Post-buff EXP raid-boss: stack hybrid defense early and drain entire teams with Vengeance + Blood Ancestry.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Clock of Destiny', 'Concentrated Energy', 'Glowing Wand', 'Oracle', 'Winter Crown'],
      'Damage + Sustain jungle Alice: blue buff fuels nonstop Ultimate healing while Concentrated Energy + Glowing Wand burn enemies down.'
    ),
  },
  // 7 Alucard — Lifesteal fighter-assassin
  7: {
    primary: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Endless Battle', 'Rose Gold Meteor', 'Queen\'s Wings', 'Immortality'],
      'Real Alucard jungle core: high damage + true damage from Endless Battle paired with Rose Gold shield and Queen\'s Wings lifesteal to survive dives.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Oracle', 'Dominance Ice', 'Brute Force Breastplate', 'Immortality'],
      'Heavy EXP frontline sustain: soak early trades with Vengeance and heal back up through amplified War Axe + Oracle trades.'
    ),
  },
  // 8 Karina — True-damage assassin with real fight durability
  8: {
    primary: jungleHybrid(
      ['Tough Boots', 'Starlium Scythe', 'Concentrated Energy', 'Holy Crystal', 'Athena\'s Shield', 'Immortality'],
      'Balanced carry Karina: Starlium + Holy Crystal secure Ultimate resets while Concentrated Energy and Athena\'s Shield stop burst shutdowns.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'Starlium Scythe', 'Thunder Belt', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Karina: Starlium Scythe adds real burst threat while defense items soak combos with Vengeance.'
    ),
  },
  // 9 Akai — Tank-jungler with objective damage
  9: {
    primary: jungleHybrid(
      ['Tough Boots', 'Cursed Helmet', 'War Axe', 'Dominance Ice', 'Athena\'s Shield', 'Immortality'],
      'Cursed Helmet + War Axe speed up Turtle/camp clears while keeping Akai tanky enough to pin enemies against walls safely.'
    ),
    alt: expSustain(
      'Flicker',
      ['Tough Boots', 'Cursed Helmet', 'Thunder Belt', 'Dominance Ice', 'Athena\'s Shield', 'Immortality'],
      'Damage + Defense EXP Akai: Cursed Helmet + Thunder Belt give solid wave/trade damage while staying tanky for pins.'
    ),
  },
  // 11 Bane — Cannon/Shark burst + Ale heal
  11: {
    primary: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Endless Battle', 'Hunter Strike', 'Oracle', 'Immortality'],
      'Classic hybrid Bane jungle: Endless Battle + Hunter Strike shred camps and towers while Oracle multiplies Ale healing in fights.'
    ),
    alt: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Dominance Ice', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Durable EXP lane Bane: out-sustain pokes with boosted Ale heals and zone waves with Sharks.'
    ),
  },
  // 16 Zilong — Split-push & ambush fighter
  16: {
    primary: expSustain(
      'Sprint',
      ['Tough Boots', 'War Axe', 'Corrosion Scythe', 'Queen\'s Wings', 'Dominance Ice', 'Immortality'],
      'Sustain EXP Zilong survives ganks and lane duels while still threatening turrets and backline flanks.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Windtalker', 'Berserker\'s Fury', 'Haas\'s Claws', 'Rose Gold Meteor', 'Immortality'],
      'Crit-DPS jungle Zilong with Haas\'s Claws lifesteal + Rose Gold Meteor shield so you win scrappy mid-game fights without melting.'
    ),
  },
  // 22 Freya (Adjusted) — Valkyrie sustained DPS bruiser
  22: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Dominance Ice', 'Immortality'],
      'Post-adjust EXP sustain build offsets weaker early passive heal until her buffed 75% Ultimate attack scaling kicks in.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Endless Battle', 'Berserker\'s Fury', 'Rose Gold Meteor', 'Immortality'],
      'Real Freya jungle core: huge shield + buffed Ult crits paired with War Axe sustain and Rose Gold survival.'
    ),
  },
  // 26 Chou — Kick initiator & assassin bruiser
  26: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'Blade of the Heptaseas', 'Thunder Belt', 'Dominance Ice', 'Athena\'s Shield', 'Immortality'],
      'Damage + Defense EXP Chou: Heptaseas keeps kicks threatening against carries while Thunder Belt + defense survive dives.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Blade of the Heptaseas', 'Hunter Strike', 'Malefic Roar', 'Rose Gold Meteor', 'Immortality'],
      'Balanced jungle Chou: burst carries with Jeet Kune Do combos while Rose Gold + Immortality let you escape after kicking.'
    ),
  },
  // 27 Sun — Clone DPS & lifesteal pusher
  27: {
    primary: expSustain(
      'Petrify',
      ['Tough Boots', 'Corrosion Scythe', 'War Axe', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Durable EXP split-push build lets clones tank AoE pokes while you out-sustain duels and take turrets.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Corrosion Scythe', 'Demon Hunter Sword', 'Golden Staff', 'Rose Gold Meteor', 'Immortality'],
      'Objective-shredding jungle Sun: DHS + Golden Staff melt Lord fast while Rose Gold shield and Immortality save you from burst.'
    ),
  },
  // 28 Alpha — True-damage spell-vamp king
  28: {
    primary: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Queen\'s Wings', 'Oracle', 'Immortality'],
      'Signature Alpha jungle build: War Axe + Hunter Strike shred buffs fast while Queen\'s Wings + Oracle make his S2 heal massive.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Brute Force Breastplate', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Frontline EXP Alpha: clip wave minions + enemy laner together to stay unkillable through heavy teamfights.'
    ),
  },
  // 29 Ruby (Buffed) — Scythe spell-vamp bruiser
  29: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Dominance Ice', 'Immortality'],
      'Post-buff EXP sustain queen: lower cooldowns keep passive lifesteal dashes rolling through entire 5v5 fights.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Endless Battle', 'Oracle', 'Immortality'],
      'Damage + Sustain jungle Ruby: leverages buffed late-game scythe scaling with Hunter Strike + Endless Battle while Oracle keeps fights alive.'
    ),
  },
  // 33 Cyclops — Blue-buff spell-vamp mage
  33: {
    primary: midSide(
      'Sprint',
      ['Arcane Boots', 'Enchanted Talisman', 'Glowing Wand', 'Concentrated Energy', 'Divine Glaive', 'Winter Crown'],
      'Mid Lane DPS mage: rapid S2 spam with anti-heal burn, Concentrated Energy spell vamp, and Winter Crown survival.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Concentrated Energy', 'Glowing Wand', 'Brute Force Breastplate', 'Divine Glaive', 'Winter Crown'],
      'Real jungle Cyclops: blue buff handles mana so Concentrated Energy + Brute Force + Winter Crown let you brawl inside close range.'
    ),
  },
  // 35 Hilda — Regen ambush bruiser
  35: {
    primary: expSustain(
      'Sprint',
      ['Tough Boots', 'Hunter Strike', 'Thunder Belt', 'Oracle', 'Dominance Ice', 'Immortality'],
      'Damage + Defense EXP Hilda: Hunter Strike punishes squishy laners while Thunder Belt + Oracle bush regen sustain trades.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Blade of the Heptaseas', 'Hunter Strike', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Bruiser-burst jungle Hilda: strong early pick damage with Heptaseas + Hunter Strike, backed by Oracle bush healing and armor.'
    ),
  },
  // 37 Lapu-Lapu — Heavy-sword teamfight diver
  37: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Dominance Ice', 'Immortality'],
      'Core EXP frontline diver: soak CC with Bravest Fighter damage reduction and out-sustain backline focus.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Brute Force Breastplate', 'Oracle', 'Immortality'],
      'Real jungle Lapu-Lapu: Hunter Strike burst + War Axe scaling for fast dives, paired with Brute Force + Oracle survival.'
    ),
  },
  // 39 Roger — Hybrid wolf duelist
  39: {
    primary: jungleHybrid(
      ['Tough Boots', 'Windtalker', 'Endless Battle', 'War Axe', 'Rose Gold Meteor', 'Immortality'],
      'Classic pro Roger jungle: fast wolf-form burst and true damage with Tough Boots, Rose Gold shield, and Immortality to finish fights.'
    ),
    alt: goldSide(
      'Purify',
      ['Swift Boots', 'Corrosion Scythe', 'Endless Battle', 'Haas\'s Claws', 'Malefic Roar', 'Rose Gold Meteor'],
      'Safer Gold Lane duelist setup using shield and lifesteal to trade evenly with marksmen.'
    ),
  },
  // 41 Gatotkaca — Rage counter-tank
  41: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'Thunder Belt', 'Concentrated Energy', 'Dominance Ice', 'Blade Armor', 'Athena\'s Shield'],
      'EXP counter-tank: Vengeance turns enemy basic attacks into massive healing while Thunder Belt stacks nonstop.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Concentrated Energy', 'Glowing Wand', 'Thunder Belt', 'Oracle', 'Immortality'],
      'Balanced jungle Gatot: burn camps and grouped targets quickly with magic damage + sustain without getting popped on landing.'
    ),
  },
  // 42 Harley — Hit-and-run jungle mage
  42: {
    primary: jungleHybrid(
      ['Arcane Boots', 'Genius Wand', 'Concentrated Energy', 'Holy Crystal', 'Divine Glaive', 'Winter Crown'],
      'Classic Harley jungle burst with Concentrated Energy spell vamp and Winter Crown to survive retargets while Deadly Magic pops.'
    ),
    alt: midSide(
      'Flicker',
      ['Arcane Boots', 'Glowing Wand', 'Genius Wand', 'Concentrated Energy', 'Divine Glaive', 'Winter Crown'],
      'Mid Lane poke & sustain setup with anti-heal burn and stronger extended-fight survivability.'
    ),
  },
  // 45 Argus (Buffed) — Eternal Evil duelist
  45: {
    primary: expSustain(
      'Inspire',
      ['Tough Boots', 'Corrosion Scythe', 'Golden Staff', 'Queen\'s Wings', 'Rose Gold Meteor', 'Immortality'],
      'Post-buff EXP duelist setup gives safe trading durability before Eternal Evil locks down fights.'
    ),
    alt: jungleHybrid(
      ['Swift Boots', 'Corrosion Scythe', 'Demon Hunter Sword', 'Malefic Roar', 'Rose Gold Meteor', 'Immortality'],
      'Buffed Argus jungle: shred objectives with Skill 2 & Ultimate attack scaling, backed by Rose Gold + Immortality safety.'
    ),
  },
  // 51 Helcurt — Stealth ambush jungler
  51: {
    primary: jungleHybrid(
      ['Rapid Boots', 'Blade of the Heptaseas', 'Hunter Strike', 'Malefic Roar', 'Rose Gold Meteor', 'Immortality'],
      'Strike under Dark Night Falls with Heptaseas burst while Rose Gold shield and Immortality save you when enemies turn back.'
    ),
    alt: expSustain(
      'Sprint',
      ['Tough Boots', 'Thunder Belt', 'War Axe', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Side-lane bush stalker setup: trade safely with passive regen and apply constant split-push map pressure.'
    ),
  },
  // 54 Jawhead — Throw-and-burst bruiser
  54: {
    primary: jungleHybrid(
      ['Tough Boots', 'Hunter Strike', 'Blade of the Heptaseas', 'Brute Force Breastplate', 'Athena\'s Shield', 'Immortality'],
      'Real Jawhead jungle: enough burst to delete isolated targets off Ejector while staying durable enough to frontline Turtle fights.'
    ),
    alt: expSustain(
      'Flicker',
      ['Tough Boots', 'Hunter Strike', 'Thunder Belt', 'Dominance Ice', 'Athena\'s Shield', 'Immortality'],
      'Damage + Defense EXP Jawhead: Hunter Strike keeps throws lethal while defense items keep you frontlining.'
    ),
  },
  // 56 Gusion — Magic dagger assassin
  56: {
    primary: jungleHybrid(
      ['Arcane Boots', 'Genius Wand', 'Concentrated Energy', 'Holy Crystal', 'Divine Glaive', 'Winter Crown'],
      'Real sustain-burst Gusion: Concentrated Energy spell vamp heals mid-combo and Winter Crown lets you escape after diving.'
    ),
    alt: midSide(
      'Execute',
      ['Arcane Boots', 'Genius Wand', 'Glowing Wand', 'Concentrated Energy', 'Divine Glaive', 'Winter Crown'],
      'Mid Lane anti-heal burst setup with fast wave clear and reliable survival against dives.'
    ),
  },
  // 58 Martis — CC-immune chain fighter
  58: {
    primary: jungleHybrid(
      ['Tough Boots', 'Hunter Strike', 'War Axe', 'Brute Force Breastplate', 'Queen\'s Wings', 'Immortality'],
      'Real Martis jungle core: Hunter Strike + War Axe give reset execute damage while Brute Force + Queen\'s Wings keep Mortal Coil unstoppable.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Dominance Ice', 'Oracle', 'Antique Cuirass', 'Immortality'],
      'Durable EXP lane Martis: zone dives with CC immunity and stay alive in frontline brawls.'
    ),
  },
  // 64 Aldous (Buffed) — Late-game scaling stacker
  64: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'Endless Battle', 'Thunder Belt', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Aldous: Endless Battle true damage boosts Soul Steal punches while defense keeps you stacking safely.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Endless Battle', 'Thunder Belt', 'Malefic Roar', 'Brute Force Breastplate', 'Immortality'],
      'Classic hybrid Aldous jungle: true damage + penetration to one-punch carries while Thunder Belt + Brute Force tank return fire.'
    ),
  },
  // 67 Leomord — Mounted teamfight finisher
  67: {
    primary: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Queen\'s Wings', 'Rose Gold Meteor', 'Immortality'],
      'Authentic Barbiel jungle build: sustained War Axe damage + Queen\'s Wings/Rose Gold shields let you mow down whole teams safely.'
    ),
    alt: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Brute Force Breastplate', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Durable EXP bruiser: farm safely to level 4, then soak frontline damage while displacing enemies on Barbiel.'
    ),
  },
  // 68 Lunox — Light/Dark stance mage
  68: {
    primary: midSide(
      'Flicker',
      ['Arcane Boots', 'Lightning Truncheon', 'Glowing Wand', 'Concentrated Energy', 'Divine Glaive', 'Winter Crown'],
      'Safe Mid Lane mage setup with anti-heal burn, Concentrated Energy spell vamp, and Brilliance + Winter Crown safety.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Concentrated Energy', 'Genius Wand', 'Holy Crystal', 'Divine Glaive', 'Winter Crown'],
      'Balanced jungle Lunox: melt Turtle and Lord fast with Chaos Assault while Tough Boots + spell vamp + Winter Crown prevent shutdowns.'
    ),
  },
  // 72 Thamuz (Buffed) — Inferno sustain bruiser
  72: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'Corrosion Scythe', 'Dominance Ice', 'Oracle', 'Guardian Helmet', 'Immortality'],
      'Post-patch EXP raid-boss: pair Cauterant Inferno healing with Oracle + Vengeance to dominate extended brawls.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Corrosion Scythe', 'War Axe', 'Golden Staff', 'Oracle', 'Immortality'],
      'Real Thamuz jungle: fast buff/Turtle melts with Corrosion + Golden Staff + War Axe while Oracle keeps his Ultimate healing absurd.'
    ),
  },
  // 73 Harith — Shield-dash magic carry
  73: {
    primary: goldSide(
      'Purify',
      ['Tough Boots', 'Feather of Heaven', 'Concentrated Energy', 'Starlium Scythe', 'Holy Crystal', 'Rose Gold Meteor'],
      'Shield-and-sustain Gold Lane carry: dash non-stop inside Zaman Force while staying protected with Purify.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Feather of Heaven', 'Concentrated Energy', 'Starlium Scythe', 'Brute Force Breastplate', 'Winter Crown'],
      'Real jungle Harith: blue buff fuels endless dashes while Concentrated Energy + Brute Force + Winter Crown let you dive safely.'
    ),
  },
  // 74 Minsitthar — Anti-dash arena fighter
  74: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'Corrosion Scythe', 'Thunder Belt', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Minsitthar: Corrosion Scythe keeps Ultimate arena deadly while defense items tank divers.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Corrosion Scythe', 'Golden Staff', 'Queen\'s Wings', 'Dominance Ice', 'Immortality'],
      'Balanced jungle Minsi: shred stuck targets and objectives with on-hit DPS while surviving counter-burst inside your arena.'
    ),
  },
  // 77 Badang — Wall-stun combo bruiser
  77: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'Demon Hunter Sword', 'Thunder Belt', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Badang: DHS gives real wall-stun threat while Thunder Belt + defense survive fights.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Corrosion Scythe', 'Demon Hunter Sword', 'Golden Staff', 'Rose Gold Meteor', 'Immortality'],
      'Real combo jungle Badang: massive stun-DPS against objectives and carries with Rose Gold + Immortality safety.'
    ),
  },
  // 79 Granger — Mid-range bullet finisher
  79: {
    primary: goldSide(
      'Flicker',
      ['Tough Boots', 'Hunter Strike', 'Sky Piercer', 'Endless Battle', 'Malefic Roar', 'Rose Gold Meteor'],
      'Safe Gold Lane finisher: stack Rhapsody energy efficiently and stay shielded against diving assassins.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Hunter Strike', 'Sky Piercer', 'Endless Battle', 'Brute Force Breastplate', 'Immortality'],
      'Balanced pro jungle Granger: fast sixth-bullet clears and lethal picks backed by Brute Force mobility/defense and Immortality.'
    ),
  },
  // 80 Guinevere — Magic jump-in bruiser
  80: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'Concentrated Energy', 'Dominance Ice', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Bruiser EXP setup lets Guinevere trade evenly, heal via passive/Concentrated Energy, and initiate safely.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Concentrated Energy', 'Genius Wand', 'Holy Crystal', 'Brute Force Breastplate', 'Winter Crown'],
      'Real jungle Guinevere: burst knock-up combos with spell vamp healing and Brute Force/Winter Crown to survive dives.'
    ),
  },
  // 81 Esmeralda — Shield-steal bruiser
  81: {
    primary: expSustain(
      'Purify',
      ['Tough Boots', 'Enchanted Talisman', 'Thunder Belt', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Classic EXP shield-stealer: tank entire teams while draining shields and dodging CC with Purify.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Starlium Scythe', 'Concentrated Energy', 'Feather of Heaven', 'Oracle', 'Brute Force Breastplate'],
      'Damage + Sustain jungle Esmeralda: faster camp DPS via Starlium/Feather while Oracle + Brute Force preserve her tankiness.'
    ),
  },
  // 82 Terizla (Buffed) — Heavy-hammer sustain anchor
  82: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Dominance Ice', 'Oracle', 'Antique Cuirass', 'Immortality'],
      'Post-patch EXP anchor: abuse low-HP damage reduction passive and Flicker + Penalty Zone lockdowns.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Queen\'s Wings', 'Oracle', 'Immortality'],
      'Balanced jungle Terizla: War Axe + Hunter Strike boost Execution Strike clear/damage while Queen\'s Wings + Oracle sustain teamfights.'
    ),
  },
  // 83 X.Borg (Buffed) — Firaga Armor true-damage zoner
  83: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Ice Queen Wand', 'Brute Force Breastplate', 'Oracle', 'Immortality'],
      'Post-patch EXP sustain core: slow enemies relentlessly with Ice Queen Wand while keeping Firaga Armor healthy.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Ice Queen Wand', 'Queen\'s Wings', 'Athena\'s Shield', 'Immortality'],
      'Classic pro jungle X.Borg: steady War Axe + burn DPS for Turtle/Lord with strong armor survivability to survive Last Insanity dives.'
    ),
  },
  // 85 Dyrroth — Armor-shred duel fighter
  85: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Dominance Ice', 'Immortality'],
      'Durable EXP bully: strip enemy armor while heavy spell vamp and Vengeance let you survive group ganks.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Hunter Strike', 'War Axe', 'Sea Halberd', 'Rose Gold Meteor', 'Immortality'],
      'Real jungle Dyrroth: shred tanks and objectives rapidly while War Axe healing + Rose Gold shield keep you fighting.'
    ),
  },
  // 87 Baxia (Buffed) — Anti-heal rolling tank-jungler
  87: {
    primary: jungleHybrid(
      ['Tough Boots', 'Cursed Helmet', 'Glowing Wand', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Post-buff jungle Baxia: boosted S2 clear + Glowing Wand burn deal solid fight damage while tank items let you tower-dive.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'Glowing Wand', 'Thunder Belt', 'Dominance Ice', 'Athena\'s Shield', 'Immortality'],
      'Damage + Defense EXP Baxia: Glowing Wand burn pressures tanks while anti-heal defense soaks frontline focus.'
    ),
  },
  // 88 Masha (Nerfed) — Objective & pick fighter
  88: {
    primary: expSustain(
      'Sprint',
      ['Tough Boots', 'Corrosion Scythe', 'Thunder Belt', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Masha: Corrosion keeps split-push pressure real while defense offsets removed HP-bar cooldown resets.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Corrosion Scythe', 'Sea Halberd', 'Hunter Strike', 'Rose Gold Meteor', 'Immortality'],
      'Balanced jungle Masha: shred objectives and flank carries quickly while Rose Gold + Immortality cover lost cooldown resets.'
    ),
  },
  // 90 Silvanna — Magic-drain lock fighter
  90: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'Concentrated Energy', 'Dominance Ice', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Sustain EXP duelist: survive inside Imperial Justice while draining HP through Spiral Strangling.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Concentrated Energy', 'Feather of Heaven', 'Genius Wand', 'Oracle', 'Winter Crown'],
      'Balanced jungle Silvanna: fast clear + Ult pick damage backed by Concentrated Energy + Oracle shield/heal and Winter Crown.'
    ),
  },
  // 94 Popol and Kupa — Vision & push marksman
  94: {
    primary: goldSide(
      'Flicker',
      ['Swift Boots', 'Windtalker', 'Haas\'s Claws', 'Malefic Gun', 'Rose Gold Meteor', 'Immortality'],
      'Safe Gold Lane push setup with lifesteal sustain and traps guarding river ganks.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Blade of Despair', 'Windtalker', 'Haas\'s Claws', 'Rose Gold Meteor', 'Immortality'],
      'Balanced jungle Popol: let Kupa tank buffs while Haas\'s Claws + Rose Gold + Immortality keep you upright in objective fights.'
    ),
  },
  // 95 Yu Zhong — Black Dragon sustain diver
  95: {
    primary: expSustain(
      'Petrify',
      ['Tough Boots', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Dominance Ice', 'Immortality'],
      'Premier EXP sustain dragon: Sha Residue healing multiplied by Oracle and Queen\'s Wings wins 1v3 dives.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Queen\'s Wings', 'Oracle', 'Immortality'],
      'Real jungle Yu Zhong: Hunter Strike burst lets dragon dives kill backlines while War Axe + Queen\'s Wings + Oracle sustain the brawl.'
    ),
  },
  // 97 Benedetta — Dash parry fighter-assassin
  97: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Durable EXP split-pusher: sustain wave pressure and parry heavy CC with An Eye for an Eye.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Blade of the Heptaseas', 'Hunter Strike', 'War Axe', 'Rose Gold Meteor', 'Immortality'],
      'Classic hybrid Benedetta jungle: lethal dash-ult burst backed by War Axe sustain, Rose Gold shield, and Immortality.'
    ),
  },
  // 98 Khaleed — Sand-surge sustain fighter
  98: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Thunder Belt', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Khaleed: War Axe keeps sand slams painful while Oracle + defense heal between trades.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Blade of the Heptaseas', 'Hunter Strike', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Balanced jungle Khaleed: strong early pick burst with Heptaseas + Hunter Strike, backed by Oracle healing and Brute Force armor.'
    ),
  },
  // 99 Barats (Adjusted/Nerfed) — Big Guy tank-bruiser jungler
  99: {
    primary: jungleHybrid(
      ['Tough Boots', 'Thunder Belt', 'War Axe', 'Guardian Helmet', 'Oracle', 'Immortality'],
      'Authentic Barats jungle: War Axe keeps stacks deadly against objectives while Thunder Belt + Guardian Helmet + Oracle make him unkillable.'
    ),
    alt: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Thunder Belt', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Barats: War Axe keeps stacked stomps hurting while Thunder Belt + Oracle tank dives.'
    ),
  },
  // 103 Paquito (Nerfed) — Champ Stance combo bruiser
  103: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Post-nerf EXP sustain build: spam Champ Stance shields amplified by Oracle to dominate sustained lane duels.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Hunter Strike', 'War Axe', 'Malefic Roar', 'Brute Force Breastplate', 'Immortality'],
      'Real jungle Paquito: crisp combo burst with Hunter Strike + Malefic Roar plus War Axe + Brute Force durability to survive resets.'
    ),
  },
  // 104 Gloo — Sticky magic tank
  104: {
    primary: expSustain(
      'Sprint',
      ['Tough Boots', 'Glowing Wand', 'Cursed Helmet', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Gloo: Glowing Wand + Cursed Helmet burn backlines while Oracle keeps Split, Split thriving.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Cursed Helmet', 'Glowing Wand', 'Ice Queen Wand', 'Oracle', 'Immortality'],
      'Balanced jungle Gloo: burn camps and slow targets with DoT items while Oracle + Immortality keep you thriving in dives.'
    ),
  },
  // 106 Phoveus — Anti-dash juggernaut
  106: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'Thunder Belt', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Immortality'],
      'Anti-dash EXP juggernaut: spam Ultimate slams while healing endlessly through Vengeance and Oracle.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Queen\'s Wings', 'Oracle', 'Immortality'],
      'Real jungle Phoveus: chase mobile junglers aggressively with War Axe + Hunter Strike damage backed by Queen\'s Wings + Oracle sustain.'
    ),
  },
  // 107 Natan (Buffed) — Magic DPS marksman
  107: {
    primary: goldSide(
      'Inspire',
      ['Swift Boots', 'Feather of Heaven', 'Golden Staff', 'Rose Gold Meteor', 'Concentrated Energy', 'Divine Glaive'],
      'Post-buff Gold Lane DPS carry with safe lifesteal sustain and shield protection against assassins.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Feather of Heaven', 'Starlium Scythe', 'Concentrated Energy', 'Holy Crystal', 'Rose Gold Meteor'],
      'Balanced jungle Natan: shreds Lord and turrets rapidly while Concentrated Energy + Rose Gold Meteor prevent burst deaths.'
    ),
  },
  // 108 Aulus — Late-game axe hyper
  108: {
    primary: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Corrosion Scythe', 'Malefic Roar', 'Brute Force Breastplate', 'Immortality'],
      'Real jungle Aulus: rush level 12 axe cleaves with War Axe + Corrosion DPS while Brute Force + Immortality keep you swinging.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Dominance Ice', 'Immortality'],
      'Safe EXP scaling bruiser: sustain early trades safely until level 12 turns you into a raid boss.'
    ),
  },
  // 111 Edith — Tank-marksman converter
  111: {
    primary: expSustain(
      'Flicker',
      ['Tough Boots', 'Feather of Heaven', 'Thunder Belt', 'Dominance Ice', 'Athena\'s Shield', 'Immortality'],
      'Damage + Defense EXP Edith: Feather of Heaven speeds Ultimate Wrath DPS while stacked defense powers passive conversion.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'Thunder Belt', 'Feather of Heaven', 'Starlium Scythe', 'Concentrated Energy', 'Immortality'],
      'Balanced jungle Edith: fast camp clear and Phylax lifesteal DPS while still converting Thunder Belt tank stats.'
    ),
  },
  // 113 Yin — Domain kidnap bruiser
  113: {
    primary: jungleHybrid(
      ['Tough Boots', 'Blade of the Heptaseas', 'Hunter Strike', 'War Axe', 'Brute Force Breastplate', 'Immortality'],
      'Real Yin jungle: lethal burst inside My Turn domain plus War Axe + Brute Force + Immortality so you survive when exiting the duel.'
    ),
    alt: expSustain(
      'Petrify',
      ['Tough Boots', 'War Axe', 'Queen\'s Wings', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Bruiser EXP setup lets you absorb lane pressure and safely kidnap enemy junglers off objective pits.'
    ),
  },
  // 116 Julian — Level-3 spell-vamp burst fighter
  116: {
    primary: jungleHybrid(
      ['Tough Boots', 'Feather of Heaven', 'Concentrated Energy', 'Genius Wand', 'Rose Gold Meteor', 'Winter Crown'],
      'Signature pro Julian jungle: high Enhanced skill burst paired with Concentrated Energy spell vamp, Rose Gold shield, and Winter Crown.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'Concentrated Energy', 'Feather of Heaven', 'Oracle', 'Brute Force Breastplate', 'Immortality'],
      'Sustain EXP fighter: amplify Enhanced S2 healing and survive extended brawls cleanly.'
    ),
  },
  // 117 Fredrinn — Gray-HP combo tank-jungler
  117: {
    primary: jungleHybrid(
      ['Tough Boots', 'Thunder Belt', 'War Axe', 'Cursed Helmet', 'Oracle', 'Immortality'],
      'Authentic pro Fredrinn jungle: War Axe + Cursed Helmet speed clears and boost Appraiser\'s Wrath while Thunder Belt + Oracle tank everything.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Thunder Belt', 'Dominance Ice', 'Oracle', 'Immortality'],
      'Damage + Defense EXP Fredrinn: War Axe boosts Appraiser\'s Wrath trades while Thunder Belt + Oracle hold lanes.'
    ),
  },
  // 118 Joy — Rhythm-dash sustain mage
  118: {
    primary: jungleHybrid(
      ['Tough Boots', 'Concentrated Energy', 'Genius Wand', 'Holy Crystal', 'Brute Force Breastplate', 'Winter Crown'],
      'Real pro Joy jungle: huge Electrophile burst backed by Concentrated Energy spell vamp, Brute Force armor, and Winter Crown safety.'
    ),
    alt: expSustain(
      'Vengeance',
      ['Tough Boots', 'Concentrated Energy', 'Brute Force Breastplate', 'Oracle', 'Glowing Wand', 'Winter Crown'],
      'Durable EXP bruiser: dash off minions to build beats safely and survive heavy CC focus.'
    ),
  },
  // 120 Arlott — Dash-reset sustain bruiser
  120: {
    primary: expSustain(
      'Petrify',
      ['Tough Boots', 'Thunder Belt', 'War Axe', 'Oracle', 'Dominance Ice', 'Immortality'],
      'Endless dash sustain EXP build: pair Vengeance/Petrify marks with Oracle healing to dominate lane fights.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Queen\'s Wings', 'Oracle', 'Immortality'],
      'Real jungle Arlott: fast dash-reset bursts with War Axe + Hunter Strike while Queen\'s Wings + Oracle sustain teamfights.'
    ),
  },
  // 123 Cici — Yo-Yo kite bruiser
  123: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Brute Force Breastplate', 'Oracle', 'Dominance Ice', 'Immortality'],
      'Kite-and-sustain EXP queen: shred tanky fighters safely while surviving dives with Vengeance.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Brute Force Breastplate', 'Queen\'s Wings', 'Immortality'],
      'Real jungle Cici: faster Turtle/tank shred with War Axe + Hunter Strike backed by Brute Force + Queen\'s Wings survival.'
    ),
  },
  // 126 Suyou — Mortal/Immortal dual-form jungler
  126: {
    primary: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Queen\'s Wings', 'Malefic Roar', 'Immortality'],
      'Real pro Suyou jungle: tap Mortal form for Retribution steals and burst, backed by War Axe + Queen\'s Wings + Immortality for long fights.'
    ),
    alt: expSustain(
      'Flicker',
      ['Tough Boots', 'War Axe', 'Brute Force Breastplate', 'Queen\'s Wings', 'Oracle', 'Immortality'],
      'Hold Immortal form in EXP lane to maximize damage reduction and sustain heavy bruiser trades.'
    ),
  },
  // 127 Lukas (Buffed) — Sacred Beast bruiser
  127: {
    primary: expSustain(
      'Vengeance',
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Queen\'s Wings', 'Oracle', 'Immortality'],
      'Post-buff EXP Sustain build (Damage + Defense): War Axe + Hunter Strike keep Sacred Beast dangerous while Queen\'s Wings + Oracle soak dives.'
    ),
    alt: jungleHybrid(
      ['Tough Boots', 'War Axe', 'Hunter Strike', 'Sea Halberd', 'Rose Gold Meteor', 'Immortality'],
      'Default recommended patch Lukas Jungle build: fast camp tempo and skirmish damage backed by Rose Gold + Immortality.'
    ),
  },
};

/**
 * Pure Junglers (non-flex) tuned with authentic Damage + Sustain survival items
 * so no Jungler in the entire roster relies on pure glass-cannon builds.
 */
export const SOLO_JUNGLER_OVERRIDES: Record<number, HeroLaneBuild> = {
  // 17 Fanny
  17: jungleHybrid(
    ['Tough Boots', 'Hunter Strike', 'War Axe', 'Malefic Roar', 'Antique Cuirass', 'Immortality'],
    'Real pro Fanny core: high energy-regen burst paired with War Axe spell vamp, Antique Cuirass anti-burst, and Immortality.'
  ),
  // 21 Hayabusa
  21: jungleHybrid(
    ['Tough Boots', 'Hunter Strike', 'Sky Piercer', 'Malefic Roar', 'Rose Gold Meteor', 'Immortality'],
    'Shadow burst core with Rose Gold shield and Immortality so you can survive retargets after Shadow Kill ends.'
  ),
  // 30 Yi Sun-shin
  30: jungleHybrid(
    ['Tough Boots', 'War Axe', 'Endless Battle', 'Blade of Despair', 'Rose Gold Meteor', 'Immortality'],
    'Weapon Mastery swap burst backed by War Axe sustain, Endless Battle lifesteal, Rose Gold shield, and Immortality.'
  ),
  // 47 Lancelot (Buffed)
  47: jungleHybrid(
    ['Tough Boots', 'War Axe', 'Hunter Strike', 'Endless Battle', 'Rose Gold Meteor', 'Immortality'],
    'Post-buff Lancelot core: War Axe + Endless Battle spell vamp/true damage keep dashes thriving through teamfights, backed by Rose Gold + Immortality.'
  ),
  // 69 Hanzo
  69: jungleHybrid(
    ['Swift Boots', 'Corrosion Scythe', 'Demon Hunter Sword', 'Golden Staff', 'Rose Gold Meteor', 'Immortality'],
    'Shred enemies safely in ghost form with DHS/Golden Staff while Rose Gold shield and Immortality protect against body dives.'
  ),
  // 84 Ling
  84: jungleHybrid(
    ['Tough Boots', 'Berserker\'s Fury', 'Endless Battle', 'Haas\'s Claws', 'Rose Gold Meteor', 'Immortality'],
    'Classic crit Ling core with Haas\'s Claws lifesteal, Rose Gold shield, and Immortality so dives don\'t end on a single stun.'
  ),
  // 109 Aamon
  109: jungleHybrid(
    ['Arcane Boots', 'Feather of Heaven', 'Concentrated Energy', 'Genius Wand', 'Divine Glaive', 'Winter Crown'],
    'Shard ambush burst paired with Concentrated Energy spell vamp and Winter Crown to survive counter-focus.'
  ),
  // 122 Nolan (Nerfed)
  122: jungleHybrid(
    ['Tough Boots', 'Hunter Strike', 'Blade of the Heptaseas', 'Malefic Roar', 'Rose Gold Meteor', 'Immortality'],
    'Post-nerf Nolan: reliable rift burst with Rose Gold Meteor + Immortality keeping him alive in skirmishes.'
  ),
};

export const HERO_PATCH_UPDATES: HeroPatchUpdate[] = [
  // Buffs
  {
    heroId: 45,
    type: 'buff',
    patch: '2.2.38',
    headline: 'Higher physical attack scaling',
    details: 'Skill 2 and Ultimate physical attack scaling increased. Build updated with balanced survival.',
  },
  {
    heroId: 29,
    type: 'buff',
    patch: '2.2.38',
    headline: 'Stronger scaling & lower cooldowns',
    details: 'Early scythe dialed slightly down for harder max-level scaling and shorter core/Ultimate cooldowns.',
  },
  {
    heroId: 47,
    type: 'buff',
    patch: '2.2.38',
    headline: 'Faster Skill 1 & Ultimate pacing',
    details: 'Passive tweaks optimize skill and basic attack synergy for smoother dash resets with War Axe sustain.',
  },
  {
    heroId: 87,
    type: 'buff',
    patch: 'Adv. 2.2.44',
    headline: 'Faster early jungle clear',
    details: 'Skill 2 base damage increased from 120–220 to 140–240 for quicker camp clears and skirmishes.',
  },
  {
    heroId: 62,
    type: 'buff',
    patch: 'Adv. 2.2.44',
    headline: 'Shorter pick-off cooldowns',
    details: 'Skill 2 cooldown optimized to 14–11s and Ultimate cooldown reduced from 70–60s to 60–50s.',
  },
  {
    heroId: 40,
    type: 'buff',
    patch: 'Adv. 2.2.44',
    headline: 'Improved late-game kiting',
    details: 'Skill 2 (Phantom Step) cooldown decreased from 4.5–3.5s to 4.5–3s.',
  },
  {
    heroId: 4,
    type: 'buff',
    patch: '2.2.38',
    headline: 'EXP sustain & scaling buff',
    details: 'Buffs boost ranked viability for both sustain EXP Lane and blue-buff Jungle builds.',
  },
  {
    heroId: 64,
    type: 'buff',
    patch: '2.2.38',
    headline: 'Stronger EXP skill-level scaling',
    details: 'Gains stronger scaling benefits from skill levels under the updated EXP Lane XP economy.',
  },
  {
    heroId: 127,
    type: 'buff',
    patch: '2.2.38',
    headline: 'Mid-game fight boost',
    details: 'Targeted buffs strengthen Sacred Beast sustain and impact around Turtle and Lord.',
  },
  {
    heroId: 89,
    type: 'buff',
    patch: '2.2.38',
    headline: 'Mobility & skirmish tune-up',
    details: 'Targeted adjustments lift ranked reliability in extended Gold Lane duels.',
  },
  {
    heroId: 107,
    type: 'buff',
    patch: '2.2.38',
    headline: 'Higher magic DPS scaling',
    details: 'Raises mid-to-late game output across both Gold Lane and sustain-DPS Jungle setups.',
  },
  {
    heroId: 72,
    type: 'buff',
    patch: '2.2.38',
    headline: 'EXP XP rework winner',
    details: 'Faster level scaling lets Thamuz peak earlier with sustain items.',
  },
  {
    heroId: 83,
    type: 'buff',
    patch: '2.2.38',
    headline: 'Faster mid-game power spike',
    details: 'EXP Lane XP rework lets X.Borg hit key skill scaling faster against tankier opponents.',
  },
  {
    heroId: 82,
    type: 'buff',
    patch: '2.2.38',
    headline: 'Stronger sustain scaling',
    details: 'Benefits directly from extra EXP Lane experience between minutes 2 and 5.',
  },
  // Nerfs
  {
    heroId: 88,
    type: 'nerf',
    patch: '2.2.38',
    headline: 'No cooldown reset on HP bar loss',
    details: 'Losing an HP bar no longer resets cooldowns directly; both builds now include stronger survival.',
  },
  {
    heroId: 128,
    type: 'nerf',
    patch: 'Adv. 2.2.44',
    headline: 'Longer Skill 2 cooldown',
    details: 'Skill 2 cooldown increased from 16–13s to 20–16s, lowering CC and mobility uptime.',
  },
  {
    heroId: 115,
    type: 'nerf',
    patch: '2.2.38',
    headline: 'Lower Skill 2 poke damage',
    details: 'Skill 2 base damage lowered from 440–690 to 400–600 to curb early-to-mid poke.',
  },
  {
    heroId: 122,
    type: 'nerf',
    patch: '2.2.38',
    headline: 'Base value & pacing trim',
    details: 'Early pressure tuned down alongside jungler economy shift; build adds Rose Gold + Immortality.',
  },
  {
    heroId: 103,
    type: 'nerf',
    patch: '2.2.38',
    headline: 'Lower early base damage',
    details: 'Early values trimmed; both EXP and Jungle builds now pair damage with durable bruiser survival.',
  },
  {
    heroId: 99,
    type: 'nerf',
    patch: '2.2.38',
    headline: 'Slower baseline jungle scaling',
    details: 'Toned down to match the updated jungler economy; Thunder Belt + War Axe keeps tempo steady.',
  },
  // Adjustments
  {
    heroId: 22,
    type: 'adjust',
    patch: 'Adv. 2.2.44',
    headline: 'Weaker early heal, stronger Ult attacks',
    details: 'Passive flat HP heal lowered early; Ultimate basic attack scaling buffed from 60% to 75% Total Physical Attack.',
  },
  {
    heroId: 24,
    type: 'adjust',
    patch: '2.2.38',
    headline: 'Conceal moved to Ultimate passive',
    details: 'Bush-triggered Conceal shifted into Ultimate passive, smoke shortened, and Ultimate damage tuned.',
  },
];

export const PATCH_UPDATE_BY_HERO_ID: Record<number, HeroPatchUpdate> = Object.fromEntries(
  HERO_PATCH_UPDATES.map((u) => [u.heroId, u])
);
