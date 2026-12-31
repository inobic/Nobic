export interface HeroCombo {
  title: string;
  steps: string;
  note: string;
}

/**
 * 3 hero-specific skill combos for every MLBB hero (IDs 1–129).
 * Notation: S1/S2/S3 = Skill 1/2/3, Ult = Ultimate, BA = Basic Attack, (Tap)/(Hold) = press type.
 */
export const HERO_COMBOS: Record<number, [HeroCombo, HeroCombo, HeroCombo]> = {
  // 1. Miya
  1: [
    { title: 'Lane Poke', steps: 'S2 → BA → S1 → BA', note: 'Root with S2 before activating Moon Arrow.' },
    { title: 'Full DPS Burst', steps: 'Ult → S2 → Inspire → S1 → BA', note: 'Use Ult to sneak close or cleanse CC, then melt.' },
    { title: 'Defensive Kite', steps: 'Ult → S2 (feet) → S1 → BA', note: 'Drop S2 directly on your path while repositioning.' },
  ],
  // 2. Balmond
  2: [
    { title: 'Jungle Clear / Trade', steps: 'S1 → S2 → BA', note: 'Dash in and stick with Cyclone Sweep for steady tick damage.' },
    { title: 'Execute Burst', steps: 'S1 → S2 → Ult → Retribution', note: 'Save Ult for low-HP targets or Lord/Turtle steals.' },
    { title: 'Flicker Finish', steps: 'S2 → Ult → Flicker', note: 'Reposition Ult hitbox mid-animation to catch fleeing enemies.' },
  ],
  // 3. Saber
  3: [
    { title: 'Standard Pick-off', steps: 'S1 → S2 → Ult', note: 'Orbiting Swords shred armor first so Ult hits for max burst.' },
    { title: 'Bush Ambush', steps: 'S1 → S2 → Ult → BA → Execute', note: 'Lock squishy marksmen or mages before they can react.' },
    { title: 'Flicker Dive', steps: 'S1 → Flicker → S2 → Ult', note: 'Extend gap-close to reach backline carries behind tanks.' },
  ],
  // 4. Alice
  4: [
    { title: 'Lane Harass', steps: 'S1 → S2 → BA', note: 'Poke safely with Flowing Blood and root if they step forward.' },
    { title: 'Teamfight Sustain', steps: 'Ult → S1 → (recast S1) → S2 → Vengeance', note: 'Activate Blood Ode, blink into the center, and drain everyone.' },
    { title: 'Fake Engage / Escape', steps: 'S1 (away) → S2 → (recast S1)', note: 'Send orb toward safety before jumping in to bait cooldowns.' },
  ],
  // 5. Nana
  5: [
    { title: 'Safe Poke', steps: 'S1 → S2 → BA', note: 'Throw Molina to zone, then boomerang through slowed targets.' },
    { title: 'Full Burst', steps: 'S2 → Ult → S1 → Flameshot', note: 'Time Ult so Molina morphs enemies right into the explosions.' },
    { title: 'Bush Trap', steps: 'S2 (bush) → Ult → S1', note: 'Pre-place Molina along river paths to punish rotating junglers.' },
  ],
  // 6. Tigreal
  6: [
    { title: 'Standard Engage', steps: 'S2 → (push) → S2 → Ult → S1', note: 'Shove enemies together and knock up before channeling Ult.' },
    { title: 'Flicker Set', steps: 'Ult → Flicker → S2 → (push back) → S1', note: 'Surprise grouped enemies with instant Flicker-Ult into your team.' },
    { title: 'Peel & Disengage', steps: 'S2 → (knock away) → S1 → S2', note: 'Push divers off your carry and slow them down.' },
  ],
  // 7. Alucard
  7: [
    { title: 'Quick Trade', steps: 'S1 → BA → S2 → BA', note: 'Weave enhanced Pursuit basic attack after every skill cast.' },
    { title: 'All-in Duel', steps: 'Ult → S1 → BA → S2 → BA → Ult (wave)', note: 'Mark target with Fission Wave first to boost lifesteal and damage.' },
    { title: 'Backline Chase', steps: 'Ult → S1 → BA → Ult (wave) → S2 → BA', note: 'Slow with shockwave if they dash away, then finish with S2.' },
  ],
  // 8. Karina
  8: [
    { title: 'Standard Burst', steps: 'S1 → Ult → S2 → BA → Ult (recast)', note: 'S1 blocks basic attacks as you dive in and reset Ult on kill.' },
    { title: 'Low-HP Cleanup', steps: 'Ult → S2 → BA → S1 → Ult (recast)', note: 'Chain Ult resets across weak targets in teamfights.' },
    { title: 'Ambush Combo', steps: 'S1 → BA → S2 → Ult → Retribution', note: 'Stack passive true damage quickly against tanks or objectives.' },
  ],
  // 9. Akai
  9: [
    { title: 'Wall Pin Engage', steps: 'S2 → S1 → (behind) → Ult', note: 'Mark with S2 for shield and bonus stun duration, then pin to wall.' },
    { title: 'Jungle Gank', steps: 'S1 → Petrify → S2 → Ult', note: 'Hold them still with Petrify so your spin locks them into allies.' },
    { title: 'Objective Secure', steps: 'S2 → S1 → Ult (push jungler) → Retribution', note: 'Spin enemy jungler away from Lord/Turtle pit before Retri.' },
  ],
  // 10. Franco
  10: [
    { title: 'Classic Hook Pick', steps: 'S1 → Ult → S2 → BA', note: 'Suppress immediately after hook lands so they cannot Flicker out.' },
    { title: 'Flicker Ult Lock', steps: 'Flicker → Ult → S2 → S1', note: 'Instant suppression on slippery assassins like Ling or Fanny.' },
    { title: 'Reverse Hook', steps: 'S1 → Flicker (back)', note: 'Pull target even deeper into your turret or waiting teammates.' },
  ],
  // 11. Bane
  11: [
    { title: 'Lane Bounce Poke', steps: 'S1 (minion) → BA → S2', note: 'Bounce Crab Claw Cannon off a minion for guaranteed crit damage.' },
    { title: 'Full Burst', steps: 'S2 → BA → S1 → BA → Ult → BA', note: 'Weave passive Shark Bite slashes between every skill.' },
    { title: 'Turret Push / Zone', steps: 'Ult → S2 → BA → S1 → BA', note: 'Send Deadly Catch to knock enemies off turrets or objectives.' },
  ],
  // 12. Bruno
  12: [
    { title: 'Lane Trade', steps: 'S1 → BA → S2 → (catch ball) → BA', note: 'Catch the bouncing Powerball to reset S2 and keep S1 charged.' },
    { title: 'Full Burst', steps: 'S1 → Ult → S2 → BA → S1 → BA', note: 'Let Ult bounce between enemies while firing empowered crits.' },
    { title: 'Safe Kite', steps: 'S2 (slide stun) → S1 → BA → Flicker', note: 'Stun incoming divers with S2 and keep firing while retreating.' },
  ],
  // 13. Clint
  13: [
    { title: 'Lane Poke', steps: 'S1 → BA → Ult → BA', note: 'Always fire passive Double Shot after every single skill.' },
    { title: 'Full Burst', steps: 'Ult → BA → S1 → BA → S2 → BA', note: 'Keep maximum range while stacking true-feel crit poke.' },
    { title: 'Kite & Escape', steps: 'S2 (back) → BA → S1 → BA', note: 'Net immobilizes chasers while dashing you safely backward.' },
  ],
  // 14. Rafaela
  14: [
    { title: 'Poke & Speed', steps: 'S1 → BA → S2', note: 'Reveal bushes and slow targets with S1, then kite with S2.' },
    { title: 'Teamfight Peel', steps: 'Ult → S1 → S2 → Revitalize', note: 'Stun divers heading for your carry and heal the whole squad.' },
    { title: 'Chase Assist', steps: 'S2 → S1 → Ult → BA', note: 'Boost allies into range, slow targets, then line up Holy Baptism.' },
  ],
  // 15. Eudora
  15: [
    { title: 'Standard One-Shot', steps: 'S2 → S1 → Ult', note: 'Superconduct first with S2 to trigger stun and bonus lightning damage.' },
    { title: 'AoE Teamfight', steps: 'S2 → Ult → S1', note: 'Chain S1 through grouped targets after Ult explodes.' },
    { title: 'Bush Ambush Flicker', steps: 'Flicker → S2 → Ult → S1', note: 'Surprise carries walking near river before they can react.' },
  ],
  // 16. Zilong
  16: [
    { title: 'Lane Trade', steps: 'S2 → BA → S1 → BA', note: 'Flip enemies into your minion wave or turret after reducing armor.' },
    { title: 'Full Assassination', steps: 'Ult → S2 → BA → S1 → Inspire → BA', note: 'Use Supreme Warrior to close distance and shred squishies.' },
    { title: 'Escape / Split Push', steps: 'Ult → S2 (minion)', note: 'Cleanse slows with Ult and sprint out of danger.' },
  ],
  // 17. Fanny
  17: [
    { title: 'Basic Wall Combo', steps: 'S2 → S2 → S1 → BA', note: 'Angle two cables past target to trigger automatic Tornado Strike.' },
    { title: 'One-Shot Dive', steps: 'S2 → S2 → Ult → S1 → S2 (out)', note: 'Apply Prey Marks mid-flight so Cut Throat deals maximum execute damage.' },
    { title: 'Fast Buff / Harass', steps: 'S2 → S2 → S2 → S1 → Retribution', note: 'Multi-cable through tight jungle walls to burst and vanish.' },
  ],
  // 18. Layla
  18: [
    { title: 'Range Poke', steps: 'S1 → BA → S2 → BA', note: 'Land Malefic Bomb first to expand basic attack range and speed.' },
    { title: 'Full Teamfight DPS', steps: 'S1 → S2 → BA → Ult → BA', note: 'Stay behind your frontline and snipe fleeing targets with Ult.' },
    { title: 'Kite & Finish', steps: 'S2 → BA → Flicker → S1 → Ult', note: 'Detonate S2 mark for a brief stun while backing away safely.' },
  ],
  // 19. Minotaur
  19: [
    { title: 'Standard Knockup', steps: 'S1 → S2 → BA', note: 'Jump in to lower enemy defense and heal nearby allies.' },
    { title: 'Flicker Triple Slam', steps: 'Flicker → Ult → S1 → S2', note: 'Catch the backline in all 3 rage shockwaves for massive CC.' },
    { title: 'Peel & Sustain', steps: 'S2 → S1 → Ult (center)', note: 'Pop Ult when assassins jump onto your marksman.' },
  ],
  // 20. Lolita
  20: [
    { title: 'Stun Pick', steps: 'S1 → BA → S2 (block) → S2 (fire)', note: 'Dash in for a clean stun while shielding incoming projectiles.' },
    { title: 'Bush Ult Charge', steps: 'Ult (in bush) → Flicker → S1 → BA', note: 'Enemies cannot see the Ult indicator from bushes until you Flicker.' },
    { title: 'Projectile Counter', steps: 'S2 (shield) → S2 (reflect) → S1 → BA', note: 'Bounce back enemy marksman/mage ults like Chang’e or Cyclops.' },
  ],
  // 21. Hayabusa
  21: [
    { title: 'Lane Poke', steps: 'S2 → (shadow in) → S1 → BA → S2 (back)', note: 'Snap back to your rear shadow immediately after bursting shurikens.' },
    { title: 'Full Kill Combo', steps: 'S2 → S1 → BA → Ult → S2 (escape)', note: 'Stack Shadow Marks first so Ult shreds isolated targets.' },
    { title: 'Multi-Target Chase', steps: 'S2 → Ult → S1 → BA → S2 (recast)', note: 'Wait until minions die before popping Ult for full single-target damage.' },
  ],
  // 22. Freya
  22: [
    { title: 'Lane Trade', steps: 'S2 → BA → S2 → BA → S1', note: 'Alternate S2 dashes and fast basic attacks to keep orbs spinning.' },
    { title: 'All-in Engage', steps: 'Ult → S1 → S2 → BA → Inspire → S2 → BA', note: 'Pop Valkyrie Descent first for huge shield, range, and cleave.' },
    { title: 'Chain CC Lock', steps: 'S2 → S2 → S2 (knockup) → BA → S1', note: 'Use the 3rd Spirit Combo cast to knock targets airborne.' },
  ],
  // 23. Gord
  23: [
    { title: 'Standard Burst', steps: 'S1 → S2 → Ult', note: 'Stun with Mystic Projectile so enemies eat the full laser.' },
    { title: 'Zone & Poke', steps: 'S2 → S1 → BA', note: 'Melt waves and trigger passive true damage safely from range.' },
    { title: 'Flicker Safe Ult', steps: 'S1 → S2 → Ult → Flicker', note: 'Keep channeling while sliding backward if divers approach.' },
  ],
  // 24. Natalia
  24: [
    { title: 'Stealth Assassination', steps: 'Passive BA → S2 → S1 → Ult → BA → Execute', note: 'Silence from passive, drop Smoke Bomb to dodge attacks, and finish.' },
    { title: 'Double Passive Burst', steps: 'Passive BA → S1 → Ult → Passive BA → S2', note: 'Reset passive immediately with Ult for two consecutive ambushes.' },
    { title: 'Quick Poke & Leave', steps: 'Passive BA → S1 → S1 (away)', note: 'Chunk carries in lane and dash straight back into a bush.' },
  ],
  // 25. Kagura
  25: [
    { title: 'Classic Poke', steps: 'S1 → (Ult purple) → S1 → S2 → (Ult blue)', note: 'Throw umbrella, pull enemies in, grab umbrella, and knock them back.' },
    { title: 'Standard One-Shot', steps: 'S1 → Ult → S1 → S2 → Ult → S2 (out)', note: 'Full 1-3-1-2-3-2 combo deletes squishies once you get items.' },
    { title: 'Purify Escape', steps: 'S2 (drop umbrella) → S1 → Flicker', note: 'Remember blue S2 removes all CC immediately.' },
  ],
  // 26. Chou
  26: [
    { title: 'Quick Trade', steps: 'S1 → S1 → S2 → S1 → BA', note: 'Always weave S2 shield/reset and passive slow punch.' },
    { title: 'Flicker Kick Pick', steps: 'S1 → S1 → Flicker → S1 (knockup) → Ult → Ult', note: 'Kick enemy carry directly into your waiting team or tower.' },
    { title: 'Cleanse & Escape', steps: 'S2 → S1 → S1 → S1 (away)', note: 'Time Shunpo immunity against enemy CC before dashing out.' },
  ],
  // 27. Sun
  27: [
    { title: 'Clone Poke', steps: 'S1 → S2 → BA', note: 'Send Doppelganger forward to wear down towers or enemies safely.' },
    { title: 'Full Shred Burst', steps: 'Ult → S2 → Petrify → S1 → BA', note: 'Spawn all clones and lock target down with Petrify to shred HP.' },
    { title: 'Bait & Escape', steps: 'Ult (dodge CC) → S2 (away)', note: 'Use Clone Techniques brief untargetability to dodge bursts.' },
  ],
  // 28. Alpha
  28: [
    { title: 'Sustain Trade', steps: 'S2 → S1 → BA', note: 'Hit multiple targets with Force Swing to maximize HP recovery.' },
    { title: 'Full Burst', steps: 'Ult → S2 → S1 → BA → Retribution', note: 'Slam enemies along the Spear path to trigger Beta true damage.' },
    { title: 'Flash Dive', steps: 'Flicker → Ult → S2 → S1 → BA', note: 'Extend Spear range to catch backline carries by surprise.' },
  ],
  // 29. Ruby
  29: [
    { title: 'Lane Trade', steps: 'S1 → (hop) → S2 → (hop) → BA', note: 'Use passive hop after every skill to dodge shots and stay mobile.' },
    { title: 'Flicker Hook Set', steps: 'Ult → Flicker → S2 → S1', note: 'Yank grouped enemies backward straight into your squad.' },
    { title: 'Peel & Sustain', steps: 'S2 → S1 → Ult → (hop back)', note: 'Interrupt dives with S2 stun and pull them off your carry.' },
  ],
  // 30. Yi Sun-shin
  30: [
    { title: 'Weapon Switch Trade', steps: 'BA (ranged) → S1 (in) → BA (melee) → S2 → BA', note: 'Swap between bow and glaive every attack for guaranteed crits.' },
    { title: 'Full Burst', steps: 'S2 (charge) → S1 → BA → Ult → BA', note: 'Open vision with Ult to confirm low-HP kills globally.' },
    { title: 'Safe Objective / Kite', steps: 'S1 (immune CC) → BA → S2 (tap) → BA', note: 'Time S1 dash to dodge stuns while stacking passive.' },
  ],
  // 31. Moskov
  31: [
    { title: 'Wall Stun Burst', steps: 'S1 → S2 (into wall) → Inspire → BA', note: 'Pin enemies against walls or turrets for a guaranteed shred.' },
    { title: 'Global Snipe Follow', steps: 'Ult → (teleport Ult) → S2 → S1 → BA', note: 'Hit Spear of Destruction across map and blink in to finish.' },
    { title: 'Kite & Reset', steps: 'S1 → BA → BA → S2 → S1', note: 'Every basic attack reduces S1/S2 cooldowns—keep shooting!' },
  ],
  // 32. Johnson
  32: [
    { title: 'Drive-In Crash', steps: 'Ult → (crash) → S1 → Petrify → S2', note: 'Lock target with Petrify and Wrench stun while teammate follows up.' },
    { title: 'Double Combo (with Mage)', steps: 'Ult (bring ally) → (crash) → S2 → S1', note: 'Sync voice/pings with Odette, Kadita, or Vale for instant wipes.' },
    { title: 'Close Peel', steps: 'S1 → S2 → Petrify', note: 'Protect your carry in lane or base defense without leaving via Ult.' },
  ],
  // 33. Cyclops
  33: [
    { title: 'Fast Poke', steps: 'S2 → S1 → BA', note: 'Planets reduce cooldowns—spam S1/S2 to kite relentlessly.' },
    { title: 'Full Lockdown', steps: 'Ult → S2 → S1 → S2 → S1', note: 'Snare priority target first so all 5 starlight spheres connect.' },
    { title: 'Chase & Dodge', steps: 'S2 → Sprint → Ult → S1', note: 'Use S2 movement speed to circle skillshots safely.' },
  ],
  // 34. Estes
  34: [
    { title: 'Lane Sustain', steps: 'S2 → S1 (carry) → BA', note: 'Drop Domain of Moon Goddess to slow enemies and link heal.' },
    { title: 'Teamfight Reset', steps: 'Ult → S1 → S2 → Revitalize', note: 'Trigger Blessing of Moon Goddess right as enemy burst lands.' },
    { title: 'Poke & Peel', steps: 'S2 → BA (passive slow) → S1', note: 'Weave enhanced passive basic attacks to slow divers.' },
  ],
  // 35. Hilda
  35: [
    { title: 'Bush Invade', steps: 'S1 → S2 → S2 → S2 → BA', note: 'Use bushes constantly to trigger passive shield and regen.' },
    { title: 'Full Execute Burst', steps: 'S1 → S2 → S2 → S2 → Ult', note: 'Stack full passive marks before slamming Power of Wildness.' },
    { title: 'Roam Disruption', steps: 'S1 → Sprint → Ult → S2 → (back to bush)', note: 'Harass enemy jungler on buffs and slip out into grass.' },
  ],
  // 36. Aurora
  36: [
    { title: 'Lane Poke', steps: 'S1 → S2 → BA', note: 'Poke safely with Hailstone Assault and freeze anyone stepping close.' },
    { title: 'Full Freeze Wipe', steps: 'S2 → Ult → S1', note: 'Freeze grouped enemies first so the glacier shatter hits everyone.' },
    { title: 'Bush Ambush', steps: 'Ult → S2 → S1 → Flicker (out)', note: 'Catch squishy targets blind from grass before passive saves you.' },
  ],
  // 37. Lapu-Lapu
  37: [
    { title: 'Twin-Blade Poke', steps: 'S1 → S2 → BA', note: 'Build Bravery Blessing shield before trading in lane.' },
    { title: 'Teamfight Dive', steps: 'Ult → S2 → S1 → S3 (slam) → BA', note: 'Heavy-sword S2 gives damage reduction; slam S3 onto carries.' },
    { title: 'Flicker Backline', steps: 'Ult → Flicker → S2 → S1 → S3', note: 'Jump past the tank line right onto enemy marksman and mage.' },
  ],
  // 38. Vexana
  38: [
    { title: 'Standard Burst', steps: 'S1 → S2 → Ult', note: 'Terrify locks them directly inside Cursed Blast and the Knight drop.' },
    { title: 'Wave Clear / Poke', steps: 'S1 → S2 → BA', note: 'Passive explosions clear clustered waves almost instantly.' },
    { title: 'Peel & Zone', steps: 'Ult (on carry) → S1 → S2', note: 'Knock up assassins diving your backline and fear them away.' },
  ],
  // 39. Roger
  39: [
    { title: 'Human Poke to Wolf', steps: 'S1 → BA → Ult → S2 → S1 → BA', note: 'Shred armor in Human form before transforming to finish.' },
    { title: 'Low-HP Execute', steps: 'Ult → S2 → S1 (immune) → BA → Retribution', note: 'Wolf S1 grants brief invulnerability to dodge bursts mid-fight.' },
    { title: 'Retreat Swap', steps: 'S2 → Ult (to Human) → S1 → BA', note: 'Jump backward into Human form to slow chasers and kite.' },
  ],
  // 40. Karrie
  40: [
    { title: 'Tank Shred Trade', steps: 'S1 → S2 → BA → BA', note: 'Slow with S1 and weave S2 dashes to stack Lightwheel true damage.' },
    { title: 'Full DPS Melt', steps: 'Ult → S1 → S2 → BA → Vengeance', note: 'Double lightwheels melt even full-defense tanks in seconds.' },
    { title: 'Kite Back', steps: 'S2 (side) → S1 → BA → Ult', note: 'Sidestep linear CC while keeping passive marks rolling.' },
  ],
  // 41. Gatotkaca
  41: [
    { title: 'Lane Trade', steps: 'S2 (charge) → S1 → BA (enhanced)', note: 'Taunt hits harder when combined with passive Rage basic attack.' },
    { title: 'Global Dive Set', steps: 'Ult → S2 (charge) → S1 → Vengeance → BA', note: 'Land right in the backline and taunt everyone onto your thorns.' },
    { title: 'Flicker Taunt', steps: 'S2 (charge) → Flicker → S1 → BA', note: 'Close huge distance unexpectedly while charging Unbreakable.' },
  ],
  // 42. Harley
  42: [
    { title: 'Standard One-Shot', steps: 'S2 → Ult → S1 → BA → S2 (back)', note: 'Snap back to your hat right after firing Poker Trick cards.' },
    { title: 'Safe Poke', steps: 'S2 → S1 → BA → S2 (back)', note: 'Harass towers or enemies freely without committing Ult.' },
    { title: 'Objective / Chase', steps: 'Ult → S2 → S1 → Retribution → S2 (back)', note: 'Ring detonates for extra burst matching all damage dealt.' },
  ],
  // 43. Irithel
  43: [
    { title: 'Moving Poke', steps: 'S1 → S2 → BA (while moving)', note: 'Keep walking at all times—Irithel shoots while moving!' },
    { title: 'Full Teamfight Melt', steps: 'Ult → S1 → S2 → Sprint → BA', note: 'Splash explosive crossbow bolts across grouped enemies.' },
    { title: 'Kite Divers', steps: 'Ult (leap back) → S2 → S1 → BA', note: 'Use the Ult leap to dodge engage skills while keeping DPS up.' },
  ],
  // 44. Grock
  44: [
    { title: 'Wall-Hug Poke', steps: 'S1 (charge near wall) → BA → S2', note: 'Stay beside walls for CC immunity, speed, and extra defense.' },
    { title: 'Wall Slam Set', steps: 'S2 (wall behind) → Ult → S1 → BA', note: 'Create your own wall anywhere so Wild Charge always stuns.' },
    { title: 'Flicker Surprise', steps: 'Ult → Flicker → S1 → S2', note: 'Knock up carries hugging jungle walls for instant team follow-up.' },
  ],
  // 45. Argus
  45: [
    { title: 'Quick Lane Trade', steps: 'S1 → S2 → BA → S1 (recast out)', note: 'Bleed enemies with S2 and zip safely back with S1.' },
    { title: 'Immortal All-in', steps: 'S1 → S2 → Inspire → Ult → BA', note: 'Delay Ult until low HP or CC hits so you maximize invincibility time.' },
    { title: 'Backline Chase', steps: 'Ult → S1 → S1 → S2 → BA', note: 'Use Meteoric Sword movement trail to stick onto runners.' },
  ],
  // 46. Odette
  46: [
    { title: 'Safe Poke', steps: 'S1 → S2 → BA', note: 'Root with S2 before bouncing passive orbs through waves.' },
    { title: 'Full Swan Wipe', steps: 'S2 → S1 → Ult → Flicker', note: 'Reposition mid-Ult with Flicker to trap dashing carries.' },
    { title: 'Bush Ambush', steps: 'S2 → Ult → S1', note: 'Start channeling inside grass so enemies react too late.' },
  ],
  // 47. Lancelot
  47: [
    { title: 'Standard Dash Burst', steps: 'S1 (minion) → S1 (target) → S2 → Ult', note: 'Use unmarked minions as stepping stones to reset Puncture.' },
    { title: 'Dodge & Counter', steps: 'S2 (immune) → BA → Ult → S1 (out)', note: 'Time Thorned Rose invulnerability directly over enemy bursts.' },
    { title: 'Multi-Reset Dive', steps: 'S1 → S1 → S1 → S2 → BA → Ult → S1', note: 'Stack passive Soul Cutter up to 4× before dropping S2.' },
  ],
  // 48. Diggie
  48: [
    { title: 'Bush Bomb Trap', steps: 'S1 → S1 → S2 → S1', note: 'Stack alarm clocks in choke points for huge ambush burst.' },
    { title: 'CC Cleanse Teamfight', steps: 'Ult → S2 → S1 → BA', note: 'Save Time Journey strictly to negate Atlas/Tigreal/Setter ults.' },
    { title: 'Catch Runners', steps: 'S2 → S1 → BA', note: 'Pull fleeing targets back into your team’s skillshots.' },
  ],
  // 49. Hylos
  49: [
    { title: 'Stun & Burn', steps: 'S1 → S2 (toggle on) → BA', note: 'Keep Ring of Punishment pulsing while body-blocking carries.' },
    { title: 'Team Charge', steps: 'Ult → S1 → S2 → Revitalize', note: 'Open Glorious Pathway straight onto backline carries for speed.' },
    { title: 'Disengage / Save', steps: 'Ult (backward) → S1 → S2', note: 'Slow chasers while boosting low-HP allies away from danger.' },
  ],
  // 50. Zhask
  50: [
    { title: 'Safe Poke', steps: 'S1 → S2 → S3', note: 'Let Nightmaric Spawn stun targets while S3 slows them down.' },
    { title: 'Full Turret Burst', steps: 'S1 → S2 → Ult → (enhanced S2) → (enhanced S3) → Inspire', note: 'Enter your spawn right after enemy bursts to stay untargetable.' },
    { title: 'Reposition Ambush', steps: 'Ult → (relocate spawn) → S2 → S3', note: 'Jump out of spawn at full distance to escape divers cleanly.' },
  ],
  // 51. Helcurt
  51: [
    { title: 'Global Silence Dive', steps: 'Ult → S1 (terrify) → S2 → BA → Retribution', note: 'Darkness blinds enemy map vision so picks feel free.' },
    { title: 'Bush Ambush', steps: 'S1 → BA → S2 (5 stingers)', note: 'Pre-stack stingers on jungle creeps before jumping carries.' },
    { title: 'Hit & Run', steps: 'S1 → S2 → Ult (escape)', note: 'Slip away with Ult sprint and passive regeneration out of sight.' },
  ],
  // 52. Pharsa
  52: [
    { title: 'Standard Poke', steps: 'S1 → S2 → BA', note: 'Detonate Curse of Crow mark with Energy Impact for instant stun.' },
    { title: 'Air Strike Burst', steps: 'S1 → Ult → S2 → (cast Ult waves)', note: 'Stun priority targets first so every meteor hits clean.' },
    { title: 'Fast Rotate / Escape', steps: 'S4 (bird) → Flicker (if CC’d)', note: 'Fly straight over walls between lanes after clearing mid wave.' },
  ],
  // 53. Lesley
  53: [
    { title: 'Camouflage Poke', steps: 'S1 → BA (passive) → S2 → BA (passive)', note: 'Trigger true-damage sniper shot twice using S1 and S2 resets.' },
    { title: 'Full Finish', steps: 'S1 → BA → Ult → (cancel early if close) → BA', note: 'Use Ultimate Snipe to finish low-HP targets or reveal bushes.' },
    { title: 'Anti-Dive Kite', steps: 'S2 (knockback) → S1 → BA → Flicker', note: 'Shove melee assassins back to stay in max sniper range.' },
  ],
  // 54. Jawhead
  54: [
    { title: 'Standard Throw Pick', steps: 'S1 → S2 (speed) → S2 (throw back)', note: 'Flip carries into your tower or teammates while missiles shred.' },
    { title: 'Instant Lock Dive', steps: 'S1 → Ult → S2 (throw back)', note: 'Unstoppable dash stun guarantees an easy follow-up throw.' },
    { title: 'Flicker Toss', steps: 'S2 → Flicker → S2 (throw)', note: 'Catch high-value targets hiding behind frontliners.' },
  ],
  // 55. Angela
  55: [
    { title: 'Lane Harass', steps: 'S1 → S2 → S1 → BA', note: 'Stack Lover’s Mark slow so the puppet string always roots.' },
    { title: 'Cross-Map Save', steps: 'Ult (ally) → S1 (heal) → S2 → S1', note: 'Watch minimap constantly to turn solo duels into 2v1 wins.' },
    { title: 'Kill Secure', steps: 'Ult → S2 → S1 → Flameshot', note: 'Snipe low-HP runners while boosting your hypercarry.' },
  ],
  // 56. Gusion
  56: [
    { title: 'Classic Full Burst', steps: 'S1 → S2 → Ult → S2 → S1 → S2 → BA', note: 'Recall all 10 daggers straight through your target for instant delete.' },
    { title: 'Safe Poke', steps: 'S2 → S2 (recall) → S1 → BA', note: 'Chunk enemies at mid-range without spending Shadowblade Slaughter.' },
    { title: 'Close Ambush', steps: 'S2 → S1 → (dash) → S2 → Ult → S2 → S1', note: 'Dagger shotgun at point-blank hits every blade immediately.' },
  ],
  // 57. Valir
  57: [
    { title: 'Lane Poke & Reset', steps: 'S1 → S1 → S2', note: 'Landing S1 on heroes refunds charges—keep spamming fireballs.' },
    { title: 'Anti-Engage Teamfight', steps: 'Ult → S2 (push) → S1 → S1', note: 'Save Vengeance Flame to cleanse CC and melt diving tanks.' },
    { title: 'Stun Lock', steps: 'S1 → BA → S2 → S1 → S1', note: 'Trigger 3 passive Blaze stacks for a quick stun and burn.' },
  ],
  // 58. Martis
  58: [
    { title: 'CC Chain Trade', steps: 'S1 → S2 → S2 (knockup) → BA', note: 'Use Mortal Coil immunity to ignore enemy stuns while advancing.' },
    { title: 'Execute Chain', steps: 'S1 → S2 → BA → Ult → (speed) → Ult', note: 'Reset Decimation on kills to tear through the entire enemy team.' },
    { title: 'Objective Peel', steps: 'S2 → S1 → S2 → Retribution', note: 'Push enemy jungler out of Lord/Turtle pit with unstoppable dashes.' },
  ],
  // 59. Uranus
  59: [
    { title: 'Lane Pressure', steps: 'S1 → S2 → BA → S1', note: 'Keep Radiance stacks active on enemies so S1 deals massive damage.' },
    { title: 'Immortal Dive', steps: 'Ult → S2 → S1 → Sprint → S1', note: 'Cleanse slows with Ult and dive past turrets to cut waves.' },
    { title: 'Bait & Escape', steps: 'S2 → S1 → Ult (heal) → S2', note: 'Take enemy cooldowns, sprint out, and heal back to full.' },
  ],
  // 60. Hanabi
  60: [
    { title: 'Wave Bounce Poke', steps: 'S1 → S2 → BA', note: 'Hit front minions so petals bounce straight onto hiding enemies.' },
    { title: 'Teamfight Lock', steps: 'Ult → S2 → S1 → BA → Aegis', note: 'Keep shield active via S1 or Aegis so Hanabi stays CC immune.' },
    { title: 'Kite & Sustain', steps: 'S1 → Aegis → S2 → BA', note: 'Ignore stuns while bouncing crits across grouped foes.' },
  ],
  // 61. Chang’e
  61: [
    { title: 'Shielded Poke', steps: 'S2 → S1 → BA', note: 'Always keep Crescent Moon active so S1 and Ult fire extra bolts.' },
    { title: 'Full Barrage', steps: 'S2 → S1 → Ult → Sprint', note: 'Glide sideways while channeling Meteor Shower to track runners.' },
    { title: 'Buff Steal / Clear', steps: 'S2 → Ult (buff/wave)', note: 'Steal enemy blue/red buffs cleanly from long range.' },
  ],
  // 62. Kaja
  62: [
    { title: 'Flicker Kidnap', steps: 'Flicker → Ult → S2 → S1', note: 'Pull priority carry straight into your team while slowing them.' },
    { title: 'Safe Poke', steps: 'S1 → BA (passive) → S2 (back)', note: 'Use passive Ringed whip to weaken enemy damage before trades.' },
    { title: 'Bush Ambush', steps: 'Ult → S1 → S2 → BA', note: 'Drag targets directly through your turret range.' },
  ],
  // 63. Selena
  63: [
    { title: 'Standard Arrow Pick', steps: 'S1 → S2 → Ult (Abyss) → S2 → BA → S1 → S2', note: 'Place trap inside arrow flight path for huge stun duration.' },
    { title: 'Close-Range Burst', steps: 'Ult (Abyss) → S1 → S2 → BA → S2 (out)', note: 'Proc Abyssal Mark quickly if enemies jump straight on top of you.' },
    { title: 'Vision Trap Setup', steps: 'S1 (bush) → S2 (long snipe)', note: 'Keep traps on Lord/Turtle river bushes to spot every rotation.' },
  ],
  // 64. Aldous
  64: [
    { title: 'Stack Farm Trade', steps: 'S1 (minion) → S2 (block) → BA', note: 'Last-hit every minion and jungle creep with S1 to stack damage.' },
    { title: 'Global Carry Hunt', steps: 'Ult → S2 → S1 → BA → Flicker', note: 'Activate S2 right as you land to stun immediately and avoid bursts.' },
    { title: 'Bush One-Shot', steps: 'S2 → S1 → BA → S2 (stun)', note: 'Late-game stacked S1 deletes squishy carries cleanly.' },
  ],
  // 65. Claude
  65: [
    { title: 'Maintain Stacks', steps: 'S1 (minion) → BA → S1', note: 'Keep Art of Thievery at max stacks before jumping into any fight.' },
    { title: 'Full Blazing Dive', steps: 'S2 → (blink in) → S1 → Ult → Purify → S2 (out)', note: 'Return to your hologram right after Ult ends or CC hits.' },
    { title: 'Safe Poke', steps: 'S2 → (blink in) → S1 → BA → S2 (back)', note: 'Steal movement/attack speed and disappear instantly.' },
  ],
  // 66. Vale
  66: [
    { title: 'Standard Wipe', steps: 'S2 → Ult → S1', note: 'Knock targets airborne so Windstorm sucks them into the core.' },
    { title: 'Safe Poke', steps: 'S1 → S2 → BA', note: 'Clear waves fast and rotate down river with passive speed.' },
    { title: 'Bush Ambush', steps: 'S2 → Ult → S1 → Flicker (out)', note: 'Delete clustered carries walking into Lord pit.' },
  ],
  // 67. Leomord
  67: [
    { title: 'On-Foot Poke', steps: 'S1 (charge) → S2 → BA', note: 'Slow enemies cleanly until Barbiel arrives.' },
    { title: 'Mounted Dive', steps: 'Ult → (mount Barbiel) → S2 → S1 → BA → Retribution', note: 'Run down low-HP targets with guaranteed passive crits.' },
    { title: 'Flicker Mount Surprise', steps: 'Ult → Flicker (onto horse) → S2 → S1 → BA', note: 'Extend mount timing to crush carries before they escape.' },
  ],
  // 68. Lunox
  68: [
    { title: 'Chaos Burst', steps: 'S1 (Chaos) → Ult (Brilliance) → S2 → S2 → S2', note: 'Spam Chaos Assault freely while Darkening resets cooldowns.' },
    { title: 'Order Escape', steps: 'S1 (Order) → Ult (Order immune) → S2', note: 'Become invulnerable to dodge tower dives or assassin bursts.' },
    { title: 'Flicker One-Shot', steps: 'Flicker → Ult (Chaos) → S2 → S2 → S2', note: 'Jump from range straight into rapid-fire magic penetration.' },
  ],
  // 69. Hanzo
  69: [
    { title: 'Safe Poke / Steal', steps: 'S1 (5 hits) → (eat creep/buff)', note: 'Steal enemy jungle buffs safely once passive hits 5 stacks.' },
    { title: 'Shadow Dive', steps: 'Ult (in bush) → S2 → BA → S1 (devour) → Ult (cancel)', note: 'Dash through backline targets to fill Blood bars fast.' },
    { title: 'Emergency Return', steps: 'Ult (cancel) → S2 (slow) → Flicker', note: 'Recall spirit promptly if an assassin finds your real body.' },
  ],
  // 70. Belerick
  70: [
    { title: 'Taunt & Reflect', steps: 'S2 → S1 → BA → Vengeance', note: 'Sprint into carries, taunt with Nature’s Strike, and reflect crits.' },
    { title: 'Teamfight Root', steps: 'Ult → S1 → S2 → Vengeance', note: 'Wait for grouped engage before popping Wrath of Dryad.' },
    { title: 'Flicker Surprise', steps: 'Ult → Flicker → S1 → S2', note: 'Snap-root enemies before they can dash out of range.' },
  ],
  // 71. Kimmy
  71: [
    { title: 'Energy Poke', steps: 'S1 (toggle) → BA (kite) → S2', note: 'Fire continuously while sidestepping and refill energy with S2.' },
    { title: 'Full Snipe Finish', steps: 'S1 → S2 (escape/slow) → Ult', note: 'Finish fleeing carries across lanes with Maximum Charge.' },
    { title: 'Objective Melt', steps: 'S1 → S2 (back) → BA → Ult', note: 'Shred Turtle/Lord rapidly while keeping safe distance.' },
  ],
  // 72. Thamuz
  72: [
    { title: 'Lane Scythe Trade', steps: 'S1 → (pick up) → S2 → BA', note: 'Walk over scythes or leap on them to refresh lava slam.' },
    { title: 'Unkillable All-in', steps: 'Ult → S1 → S2 → Vengeance → BA', note: 'Activate Cauterant Inferno and stay glued to targets for huge heal.' },
    { title: 'Catch & Stick', steps: 'S1 → S2 → BA → Ult → BA', note: 'Slow runners with scythes before leaping straight onto them.' },
  ],
  // 73. Harith
  73: [
    { title: 'Standard Dash Reset', steps: 'S2 → BA → S1 → BA', note: 'Weave enhanced Chrono Dash slashes between Synchro Fission.' },
    { title: 'Full Ult Spam', steps: 'Ult → S2 → BA → S2 → BA → S1 → S2', note: 'Dash back and forth across Zaman Force edge to reset instantly.' },
    { title: 'Safe Escape', steps: 'S2 (wall) → Purify → Ult (escape)', note: 'Cleanse stuns with Purify so your shield dashes never stop.' },
  ],
  // 74. Minsitthar
  74: [
    { title: 'Hook & Trap', steps: 'S1 → Ult → S2 → BA', note: 'Drop King’s Calling immediately after pulling so they cannot dash out.' },
    { title: 'Flicker Hook Set', steps: 'S1 → Flicker (back) → Ult → S2', note: 'Pull multiple enemies right into your turret and lock dashes.' },
    { title: 'Anti-Dash Defense', steps: 'Ult (on carry) → S2 → BA', note: 'Disable Fanny, Lancelot, Ling, or Joy inside your guard circle.' },
  ],
  // 75. Kadita
  75: [
    { title: 'Standard Dive Burst', steps: 'S1 → S2 → Ult → Petrify', note: 'Wave in, knock up with S2, Petrify so all waves explode on target.' },
    { title: 'Bush Surprise', steps: 'S2 → S1 → Ult → (swim away)', note: 'Save S1 or Ult exit direction to escape smoothly after bursting.' },
    { title: 'Flicker Wave', steps: 'S1 → Flicker → S2 → Ult', note: 'Extend Ocean Ode dash straight into hiding backline mages.' },
  ],
  // 76. Faramis
  76: [
    { title: 'Chain Pull', steps: 'S1 → (tag enemies) → (pull back) → S2', note: 'Group enemies tightly so Ghost Bursters bounces extra hits.' },
    { title: 'Teamfight Save', steps: 'Ult → S1 → S2 → BA', note: 'Trigger Cult Altar just before enemy wombo-combo bursts.' },
    { title: 'Wave Bounce Poke', steps: 'S2 (on minion wave) → S1 (out)', note: 'Use clustered minions to bounce high magic damage onto laners.' },
  ],
  // 77. Badang
  77: [
    { title: 'Wall Stun Burst', steps: 'S2 → (create wall) → S1 → Ult', note: 'Always check S2 lands a knockback wall before committing Ult.' },
    { title: 'Flicker Fist Cage', steps: 'Flicker → S2 → Ult → S1', note: 'Surprise grouped enemies in river with a sudden wall trap.' },
    { title: 'Poke & Zoning', steps: 'S1 → BA → S2 (back)', note: 'Build passive fist charge on creeps before forcing a wall stun.' },
  ],
  // 78. Khufra
  78: [
    { title: 'Long-Range Engage', steps: 'S1 (charge) → Ult (into wall) → S2', note: 'Bounce in from grass and slam targets against nearest wall.' },
    { title: 'Anti-Dash Lockdown', steps: 'S2 → S1 → Ult', note: 'Activate Bouncing Ball immediately to stop Fanny, Ling, or Lance.' },
    { title: 'Flicker Wall Slam', steps: 'Flicker → Ult → S2 → S1', note: 'Snap-slam enemies from behind when S1 is on cooldown.' },
  ],
  // 79. Granger
  79: [
    { title: 'Lane Poke', steps: 'S1 → S2 → BA → S1', note: 'Time your dash right after finishing Rhapsody to reload quickly.' },
    { title: 'Full Chase Burst', steps: 'S1 → S2 → Ult → (dash between shots) → S1', note: 'Step backward between Death Sonata cannon shots to dodge skills.' },
    { title: 'Flicker Finish', steps: 'Ult → Ult → Flicker → S1', note: 'Confirm low-HP snipes past tanks with a quick reposition.' },
  ],
  // 80. Guinevere
  80: [
    { title: 'Standard Jump Burst', steps: 'S2 → Ult → S1 → S2 (recast out)', note: 'Land Spatial Migration cleanly first so Violet Requiem pops high.' },
    { title: 'Passive Triple Mark', steps: 'S1 → S1 → S2 → Ult', note: 'Poke with orbs to build marks so you can Ult even if S2 gets dodged.' },
    { title: 'Bush Ambush', steps: 'S1 → S2 → Flicker → Ult', note: 'Redirect knockup landing spot mid-air with Flicker.' },
  ],
  // 81. Esmeralda
  81: [
    { title: 'Shield Drain Trade', steps: 'S1 → S2 → BA → S2', note: 'Keep Frostmoon Shield cycling fast to out-trade fighters.' },
    { title: 'Backline Dive', steps: 'Ult (charge) → S1 → S2 → BA → Purify', note: 'Ignore enemy shields and delete marksmen with double-hit attacks.' },
    { title: 'Kite & Sustain', steps: 'S1 → S2 → (back step) → S1', note: 'Keep hitting champions with S2 to continuously lower S1 cooldown.' },
  ],
  // 82. Terizla
  82: [
    { title: 'Wave & Lane Trade', steps: 'S2 → S2 → S2 → S1', note: 'Hit all 3 hammer swings for maximum burst and low-HP bonus.' },
    { title: 'Flicker Penalty Zone', steps: 'Ult → Flicker → S2 → S2 → S2 → S1', note: 'Land instant chain-pull on backline carries in teamfights.' },
    { title: 'Zone & Peel', steps: 'S1 → Ult → S2 → S2 → S2', note: 'Slow incoming fighters first before dropping Penalty Zone.' },
  ],
  // 83. X.Borg
  83: [
    { title: 'Burn Poke', steps: 'S1 → S2 → S1', note: 'Keep enemy heat gauge maxed to trigger true-damage flames.' },
    { title: 'Full Fire Wipe', steps: 'S1 → Ult → (spin) → Flicker → (explode)', note: 'Reposition mid-Ult with Flicker right onto clustered carries.' },
    { title: 'Armor Recovery', steps: 'S1 (waves/creeps) → S2 → BA', note: 'Pick up firaga supplies safely after losing armor.' },
  ],
  // 84. Ling
  84: [
    { title: 'Wall Ambush', steps: 'S1 (wall) → S2 (down) → BA → Ult → (4 swords)', note: 'Dash across all 4 dropped swords immediately after landing.' },
    { title: 'Quick Poke & Escape', steps: 'S1 → S2 → BA → S1 (next wall)', note: 'Chunk carries and fly straight back to high walls before CC lands.' },
    { title: 'Lord/Turtle Steal', steps: 'S1 → Ult (immune) → Retribution → S1 (out)', note: 'Use Tempest of Blades invincibility right as HP gets low.' },
  ],
  // 85. Dyrroth
  85: [
    { title: 'Armor Shred Trade', steps: 'S2 → S2 (50% shred) → S1 → BA', note: 'Always enhance S2 first so targets lose huge physical defense.' },
    { title: 'Full Execute Delete', steps: 'S2 → S2 → Petrify → S1 → Ult', note: 'Freeze target with Petrify so Abysm Strike never misses.' },
    { title: 'Flicker Ult Snipe', steps: 'S2 → S2 → Ult → Flicker', note: 'Adjust Abysm Strike angle mid-cast to catch dodging carries.' },
  ],
  // 86. Lylia
  86: [
    { title: 'Standard Gloom Chain', steps: 'S2 → S1 → S2 → S2 → S2', note: 'Drop Shadow Energy under target and trigger continuous explosions.' },
    { title: 'Aggressive Dive + Reset', steps: 'S2 → S1 → S2 → Ult → S2 → S2', note: 'Use Black Shoes to restore full HP and refill all 5 bomb stacks.' },
    { title: 'CC Bait Escape', steps: 'Ult (rewind) → Purify → S2 (slow path)', note: 'Slow chasers behind you as you sprint away.' },
  ],
  // 87. Baxia
  87: [
    { title: 'Roll-In Gank', steps: 'S1 → (jump wall) → S2 → Ult → S2', note: 'Keep hitting marked targets with S2 to spam instant resets.' },
    { title: 'Anti-Heal Lockdown', steps: 'S1 → Ult → S2 → S2 → S2', note: 'Stick directly to Estes, Ruby, or Uranus to cut their regen.' },
    { title: 'Objective Steal', steps: 'S1 → S2 → Ult → Retribution', note: 'Roll straight through frontline right onto Lord/Turtle pit.' },
  ],
  // 88. Masha
  88: [
    { title: 'HP Bar Trade', steps: 'S1 → BA → S2 → BA', note: 'Use S2 disarm against marksmen so their attacks miss.' },
    { title: 'Backline Delete', steps: 'Sprint → Ult → S1 → BA → Ult → S2', note: 'Chain Life Recovery/Thunderclap once HP bars pop for massive burst.' },
    { title: 'Split Push Escape', steps: 'S1 (destroy turret) → Sprint → S4 (heal)', note: 'Slip out safely to regenerate lost HP bars.' },
  ],
  // 89. Wanwan
  89: [
    { title: 'Fast Weakness Break', steps: 'S1 → BA (circle sides) → S2 → BA → Ult', note: 'Use passive hops around the target to unlock Crossbow fast.' },
    { title: 'Full Wipe Ult', steps: 'S1 → S2 (cleanse CC) → Inspire → Ult', note: 'Activate Inspire right before unleashing Crossbow of Tang.' },
    { title: 'Safe Escape / Cleanse', steps: 'S2 → BA (hop away) → S1', note: 'Save S2 strictly to break enemy stuns and keep kiting.' },
  ],
  // 90. Silvanna
  90: [
    { title: 'Standard Trap Burst', steps: 'S1 → Ult → S2 → BA', note: 'Stun with lance first so Imperial Justice locks them down cleanly.' },
    { title: 'Flicker Lockdown', steps: 'Flicker → Ult → S1 → S2', note: 'Trap priority carries from far away inside the circle.' },
    { title: 'Safe Escape', steps: 'S1 → S1 (dash away) → Ult (over wall)', note: 'Use Ult leap freely to cross thick jungle walls when ambushed.' },
  ],
  // 91. Cecilion
  91: [
    { title: 'Stack & Poke', steps: 'S2 → S1 → S1 → BA', note: 'Pull enemies together with S2 right into Bat Impact center.' },
    { title: 'Full Late-Game Burst', steps: 'Ult → S2 → S1 → S1 → Sprint', note: 'Use Bats Feast slow and speed boost to kite while spamming.' },
    { title: 'Peel Divers', steps: 'S2 (on feet) → Ult → Sprint → S1', note: 'Drop claws right underneath yourself when assassins jump in.' },
  ],
  // 92. Carmilla
  92: [
    { title: 'Linked Teamfight', steps: 'Ult → S1 → S2 → S2 (stun)', note: 'Link multiple enemies so your team’s burst hits everyone at once.' },
    { title: 'Flicker Link Set', steps: 'S2 → Flicker → Ult → S1 → S2 (stun)', note: 'Sprint forward, snap-link carries, and stun with Bloodbath.' },
    { title: 'Close Peel', steps: 'S1 → S2 → S2 (stun)', note: 'Steal defenses and sustain right next to your carry.' },
  ],
  // 93. Atlas
  93: [
    { title: 'Standard Slam Set', steps: 'S2 → (catch) → Ult → S1', note: 'Use Ejected State speed boost to fly in and stun before slamming.' },
    { title: 'Flicker Wipe', steps: 'S2 → Flicker → Ult → S1', note: 'Catch the entire enemy squad off guard inside Lord pit.' },
    { title: 'Fast Peel', steps: 'S1 → S2 → (back to carry) → Ult', note: 'Freeze divers with passive Frigid Breath before linking them.' },
  ],
  // 94. Popol and Kupa
  94: [
    { title: 'Lane Harass', steps: 'S1 → BA → S2 (recall)', note: 'Poke safely with Kupa bite and snap him back before retaliation.' },
    { title: 'Full Alpha Lock', steps: 'Ult → S1 (stun) → BA → S2 (knockup) → S3', note: 'Enraged Kupa stuns on Bite ‘em so you chain free hits.' },
    { title: 'Bush Trap Setup', steps: 'S3 (bush) → S1 → Ult → BA', note: 'Keep traps on river entrances to reveal approaching junglers.' },
  ],
  // 95. Yu Zhong
  95: [
    { title: 'Standard Lane Trade', steps: 'S1 → S2 → BA (enhanced) → S3', note: 'Trigger 5 Sha Residue stacks to drain huge HP back.' },
    { title: 'Full Dragon Dive', steps: 'Ult → (drag backline) → S3 → Petrify → S1 → S2 → BA', note: 'Fly over frontliners in dragon form and lock carries with Petrify.' },
    { title: 'Flicker Knockup', steps: 'S3 → Flicker → S1 → S2 → BA', note: 'Redirect Furious Dive mid-air to surprise dodging targets.' },
  ],
  // 96. Luo Yi
  96: [
    { title: 'Standard Yin-Yang Pull', steps: 'S1 (opposite color) → S2 → S1', note: 'Always check mark colors differ before firing for instant explosion.' },
    { title: 'Double Reaction Wipe', steps: 'S1 → S2 → S1 → S1', note: 'Alternate Yin/Yang marks in choke points to pull enemies repeatedly.' },
    { title: 'Ambush Teleport', steps: 'Ult (flank) → S2 → S1 → S1', note: 'Bring your team behind enemy backline for clean flank wipes.' },
  ],
  // 97. Benedetta
  97: [
    { title: 'Passive Dash Poke', steps: 'Passive BA (hold/release) → S1 → BA', note: 'Weave Swordout Slash through minions and heroes for quick trades.' },
    { title: 'Full Petrify Wipe', steps: 'Passive BA → Ult → Petrify → S1 → S2 → BA', note: 'Freeze grouped enemies directly on top of Alecto: Final Blow.' },
    { title: 'CC Counter Dive', steps: 'S2 (parry CC) → S1 → Passive BA → Ult', note: 'Time An Eye for An Eye to parry stuns and instantly stun back.' },
  ],
  // 98. Khaleed
  98: [
    { title: 'Lane Spin Trade', steps: 'S1 → S1 → S1 → Passive BA', note: 'Use Desert Tornado between minions for massive early damage.' },
    { title: 'Full Sand Dive', steps: 'Ult → S1 → S1 → S1 → Passive BA → S2 (heal)', note: 'Slam enemies with Raging Sandstorm and heal back mid-fight.' },
    { title: 'Flicker Slam', steps: 'Ult → Flicker → S1 → S1 → S1', note: 'Extend Raging Sandstorm onto retreating backline carries.' },
  ],
  // 99. Barats
  99: [
    { title: 'Keep Big Guy Stacks', steps: 'S1 → S2 → BA', note: 'Maintain high stacks constantly on creeps for size, defense, and damage.' },
    { title: 'Swallow & Wall Slam', steps: 'S2 (pull) → S1 → Ult (swallow) → (spit into wall)', note: 'Drag targets in with Missile Expert and chew them into teammates.' },
    { title: 'Flicker Swallow', steps: 'Flicker → Ult → S2 → S1', note: 'Grab high-value junglers or carries and deny Retribution.' },
  ],
  // 100. Brody
  100: [
    { title: 'Lane Stack Poke', steps: 'S1 → BA → S2 → BA', note: 'Pierce minions with S1 so marks stack directly onto the laner.' },
    { title: 'Full Execute Burst', steps: 'S1 → BA → S2 → BA → Ult', note: 'Always wait for 4 Abyss Marks before firing Torn-Apart Memory.' },
    { title: 'Kite Back', steps: 'S2 (stun/dash back) → BA → S1 → Ult', note: 'Use S2 jump to maintain safe range while finishing runners.' },
  ],
  // 101. Yve
  101: [
    { title: 'Zone & Poke', steps: 'S2 → S1 → S2 → S1', note: 'Slow targets with Void Crystal first to trigger speed boost and hit S1.' },
    { title: 'Full Chessboard Wipe', steps: 'S2 → Ult → (slide slow) → (tap burst)', note: 'Slide across grouped enemies first, then tap burst tiles.' },
    { title: 'Safe Peel', steps: 'S2 (on carry) → S1 → Flicker', note: 'Create slow corridors blocking divers from reaching your frontline.' },
  ],
  // 102. Mathilda
  102: [
    { title: 'Safe Dive & Taxi', steps: 'S1 → S2 (shield) → BA → (ally dash)', note: 'Give teammates a free dash in or out of danger via Guiding Wind.' },
    { title: 'Lockdown Pick', steps: 'S1 → Ult → S2 → (orbit) → BA', note: 'Knock target up after circling with Circling Eagle wisps.' },
    { title: 'Flicker Save', steps: 'S2 → Flicker (back to safety)', note: 'Pull low-HP allies straight out of enemy Ult combos.' },
  ],
  // 103. Paquito
  103: [
    { title: 'Quick Poke & Out', steps: 'S2 → S1 → S2 (out)', note: 'Trade behind shield and dash back before enemies answer.' },
    { title: 'Double Ult Knockup', steps: 'S2 → S1 → Ult → Ult (enhanced) → S2 → S1', note: 'Build 2 Champ Stance stacks before launching chained knockups.' },
    { title: 'Flicker Burst Delete', steps: 'S2 → Flicker → S1 → Ult → Ult → S2', note: 'Close huge range unexpectedly onto squishy backliners.' },
  ],
  // 104. Gloo
  104: [
    { title: 'Lane Sticky Trade', steps: 'S1 → S2 (slide in) → S1 → BA', note: 'Trigger Slam Slam explosion right as you slide onto enemies.' },
    { title: 'Split & Possess', steps: 'Ult (split) → (stack 5) → Ult (attach) → S1 → S2', note: 'Drag possessed enemy straight into your turret or teammates.' },
    { title: 'Escape / Bait', steps: 'S1 → S2 (away) → Ult', note: 'Keep jumping between sticky puddles to regenerate and stall.' },
  ],
  // 105. Beatrix
  105: [
    { title: 'SMG / Sniper Trade', steps: 'S1 (Nibiru/Renner) → BA → S2 (reload) → BA', note: 'Use Tactical Reposition to reload immediately instead of waiting.' },
    { title: 'Shotgun Bush Delete', steps: 'Wesker S2 (in) → BA → Ult → BA', note: 'One-shot careless enemies walking near grass with Wesker.' },
    { title: 'Base Siege / Teamfight', steps: 'Bennett Ult → S4 (swap Nibiru) → Ult → BA', note: 'Chain two ultimates back-to-back across grouped teams.' },
  ],
  // 106. Phoveus
  106: [
    { title: 'Lane Poke & Slam', steps: 'S1 → BA (enhanced) → S2 → Ult', note: 'Knock targets with S2 to trigger free Infernal Pursuit leaps.' },
    { title: 'Dash Counter Chain', steps: 'Ult → S1 → BA → S2 → Ult → Ult', note: 'Wait for mobile heroes to dash so your Ult slams endlessly.' },
    { title: 'Sustain Brawl', steps: 'S1 → Vengeance → Ult → BA → S2 → Ult', note: 'Absorb bursts while stacking passive shields and heals.' },
  ],
  // 107. Natan
  107: [
    { title: 'Stack & Poke', steps: 'S1 → S2 → BA', note: 'Keep Entanglement stacks maxed by hitting minions and heroes.' },
    { title: 'Full Clone Melt', steps: 'Ult → S1 → S2 → Inspire → BA', note: 'Let Reverse-Clone double every skill and basic attack simultaneously.' },
    { title: 'Escape Swap', steps: 'Ult (far away) → Ult (swap) → S2 (push back)', note: 'Swap locations with your clone to dodge lethal bursts.' },
  ],
  // 108. Aulus
  108: [
    { title: 'Early Trade', steps: 'S1 → S2 → BA', note: 'Keep axe passive glowing for movement speed and armor pen.' },
    { title: 'Late-Game Rampage', steps: 'Ult → S1 → S2 → BA → Retribution', note: 'Lay Undying Fury along choke points and shred grouped enemies.' },
    { title: 'Chase & Finish', steps: 'S1 (cleanse slow) → S2 → BA → Ult', note: 'Use S1 speed boost to run straight onto squishy carries.' },
  ],
  // 109. Aamon
  109: [
    { title: 'Shard Poke', steps: 'S1 → BA → S2 (stealth out)', note: 'Use camouflage after every skill to heal and reload shards.' },
    { title: 'Full Stealth Burst', steps: 'S2 (camo) → S1 → BA → Ult → (out)', note: 'Drop enough ground shards first so Endless Shards hits 20+ blades.' },
    { title: 'Quick Jungle Pick', steps: 'S1 (creep) → S2 → BA → Ult → Retribution', note: 'Pre-stack shards before sneaking into lane.' },
  ],
  // 110. Valentina
  110: [
    { title: 'Safe Fear Trade', steps: 'S1 → S2 → S1 → S2', note: 'Shadow Bolts lower S1 cooldown—always weave both dashes.' },
    { title: 'Copy & Turn Fight', steps: 'Ult (steal setter) → S2 → S1 → S2', note: 'Prioritize stealing high-impact ultimates like Atlas, Faramis, or Wanwan.' },
    { title: 'Chasing Burst', steps: 'S2 → S1 → Ult (recast) → S2 → S1', note: 'Trigger Terrify cleanly on the second Shadow Strike hit.' },
  ],
  // 111. Edith
  111: [
    { title: 'Tank CC Chain', steps: 'S1 → S2 → BA', note: 'Fill Wrath bar by absorbing damage in Phylax form.' },
    { title: 'Full Marksman Turn', steps: 'S2 → S1 → Ult → S2 (root) → S1 → BA', note: 'Flip into ranged mode at full Wrath for insane lifesteal and attack speed.' },
    { title: 'Flicker Toss Set', steps: 'Flicker → S2 → S1 → Ult → BA', note: 'Throw backline carries directly into your team before transforming.' },
  ],
  // 112. Floryn
  112: [
    { title: 'Poke & Stun', steps: 'S2 → S1 → BA', note: 'Stun targets with Sprout so Sow heals your nearby ally safely.' },
    { title: 'Global Anti-Heal Heal', steps: 'Ult → S2 → S1', note: 'Pop Bloom across the entire map—it briefly ignores anti-heal!' },
    { title: 'Peel Carry', steps: 'S2 (on diver) → S1 → Ult', note: 'Save your hypercarry from surprise dives anywhere on the map.' },
  ],
  // 113. Yin
  113: [
    { title: 'Pre-Ult Trade', steps: 'S2 → S1 → BA', note: 'Stun with Instant Blast before dropping Charged Punch.' },
    { title: 'Domain Kidnap', steps: 'Ult → S2 (stun) → Petrify → S1 (Lieh)', note: 'Lock priority carries inside My Turn and obliterate with frenzy punches.' },
    { title: 'Flicker Kidnap', steps: 'Flicker → Ult → S2 → S1 → BA', note: 'Isolate the enemy jungler during Lord/Turtle fights to steal safely.' },
  ],
  // 114. Melissa
  114: [
    { title: 'Poke Through Doll', steps: 'S2 (link) → S1 → BA', note: 'Hit Muddles safely from max range—damage transfers directly!' },
    { title: 'Anti-Melee Wipe', steps: 'S2 → S1 → Inspire → BA → Ult', note: 'Save Go Away! dome to knock back diving fighters and assassins.' },
    { title: 'Wall Trap', steps: 'Ult (near wall) → S2 → S1 → BA', note: 'Pin melee divers repeatedly against terrain using your shield ring.' },
  ],
  // 115. Xavier
  115: [
    { title: 'Standard Root Snipe', steps: 'S2 → S1 → Ult', note: 'Extend Mystic Field immediately with S1 to immobilize entire teams.' },
    { title: 'Fast Transcendence', steps: 'S1 → S2 → S1 → Ult → S1', note: 'Hit skills continuously to enter Stage 3 low-cooldown spam mode.' },
    { title: 'Global Objective Steal', steps: 'S2 → S1 → Ult (across map)', note: 'Snipe Lord, Turtle, or recalling carries from base.' },
  ],
  // 116. Julian
  116: [
    { title: 'Single-Target Burst', steps: 'S2 → S3 → S1 (enhanced)', note: 'Dash in, knock up, and shred with Enhanced Scythe.' },
    { title: 'Teamfight CC', steps: 'S1 → S2 → S3 (enhanced)', note: 'Pull and airborne grouped enemies with Enhanced Chain.' },
    { title: 'Safe Dive / Dodge', steps: 'S3 → S1 → S2 (enhanced)', note: 'Use Enhanced Sword untargetability to dive turrets or escape bursts.' },
  ],
  // 117. Fredrinn
  117: [
    { title: 'Combo Point Build', steps: 'S1 → BA → S2 → BA (knockup)', note: 'Keep generating Combo Points before dropping taunt or Ult.' },
    { title: 'Full Counter Nuke', steps: 'S2 → S1 → S3 (taunt) → BA → Ult', note: 'Wait until grey HP bar fills huge before unleashing Appraiser’s Wrath.' },
    { title: 'Flicker Taunt', steps: 'Flicker → S3 → S1 → S2 → Ult', note: 'Pull grouped enemies toward your carries and slam back.' },
  ],
  // 118. Joy
  118: [
    { title: 'Perfect Beat Dive', steps: 'S1 → S2 → S2 → S2 → S2 → Ult', note: 'Tap dashes strictly on each music beat to unlock max Ult damage.' },
    { title: 'Safe Creep Charge', steps: 'S2 (minion) → S2 (minion) → S2 (hero) → Ult', note: 'Pre-stack early dashes safely on jungle creeps before entering.' },
    { title: 'Escape Beat', steps: 'S2 → S2 → Ult (speed out)', note: 'Use high movement speed and spell vamp to slip out alive.' },
  ],
  // 119. Novaria
  119: [
    { title: 'Long Snipe Poke', steps: 'S2 (wall/back) → (snipe) → S1', note: 'Fire Astral Recall from maximum flight distance for huge bonus damage.' },
    { title: 'Vision + Pick', steps: 'Ult → S2 → (snipe) → S1', note: 'Expand enemy hitboxes and reveal bushes for guaranteed snipes.' },
    { title: 'Safe Escape', steps: 'S2 (through wall) → S1 (slow path)', note: 'Step over thick jungle walls whenever divers approach.' },
  ],
  // 120. Arlott
  120: [
    { title: 'Double Mark Trade', steps: 'S2 → S1 (mark) → S2 → BA', note: 'Never cast S2 twice on an unmarked target or you lose the reset!' },
    { title: 'Full Petrify Chain', steps: 'S2 → Ult (mark) → S2 → Petrify → S2 → S1 → S2', note: 'Chain 4+ rapid Vengeance dashes through grouped enemies.' },
    { title: 'Flicker Sweep', steps: 'Flicker → Ult → S2 → S1 → S2', note: 'Sweep backliners into your team while triggering mass resets.' },
  ],
  // 121. Ixia
  121: [
    { title: 'Lane Siphon Trade', steps: 'S1 → S2 → BA', note: 'Pull enemies into Dual Beam center and stack passive lifesteal.' },
    { title: 'Full Barrage Wipe', steps: 'S1 → S2 → Ult → BA', note: 'Position behind walls/frontline before unleashing Full Barrage fan.' },
    { title: 'Peel & Counter', steps: 'S2 (knock inward) → Flicker (back) → Ult', note: 'Create distance quickly when fighters dive past your tank.' },
  ],
  // 122. Nolan
  122: [
    { title: 'Fast Poke & Out', steps: 'S2 → S1 → BA → S2 (back)', note: 'Cross two Cosmic Rifts to trigger delayed pull explosion.' },
    { title: 'Full Burst Delete', steps: 'S2 → S1 → BA → Ult → Retribution', note: 'Use Fracture cleanse + backward dash right after bursting carries.' },
    { title: 'Ambush Chain', steps: 'S1 → S2 → BA → Ult → S2 (out)', note: 'Keep energy up by landing passive explosions cleanly.' },
  ],
  // 123. Cici
  123: [
    { title: 'Kite & Poke', steps: 'S1 → (move/kite) → S2 (bounce)', note: 'Keep Yo-Yo Blitz locked while dodging linear skillshots freely.' },
    { title: 'Tether Dual Lock', steps: 'Ult → S1 → S2 → Vengeance', note: 'Link two enemies together so every yo-yo hit strikes both.' },
    { title: 'Chase & Dodge', steps: 'S2 (bounce minion) → S1 → Ult', note: 'Use minions or heroes as springboards to close huge gaps.' },
  ],
  // 124. Chip
  124: [
    { title: 'Lane Disrupt', steps: 'S2 → (ram) → S1 → BA', note: 'Charge in with Overtime, slam with Crash Course, and mark targets.' },
    { title: '5v1 Portal Gank', steps: 'Ult → S2 → S1 → BA', note: 'Open Shortcut right on isolated targets so your whole team jumps in.' },
    { title: 'Beacon Save / Rotate', steps: 'S4 (beacon) → S2 → S1', note: 'Teleport directly across lanes to respond to enemy dives.' },
  ],
  // 125. Zhuxin
  125: [
    { title: 'Pull & Throw', steps: 'S2 (hold) → (stack) → (flick back)', note: 'Hold Lantern Flare on targets until airborne, then toss into allies.' },
    { title: 'Teamfight Blink Wipe', steps: 'Ult → S2 (hold) → (multi-throw) → S1', note: 'Blink into the fight inside Crimson Beacon to keep mana surging.' },
    { title: 'Safe Escape', steps: 'S1 → S2 (lift chaser) → Flicker', note: 'Knock melee pursuers away while boosting your own speed.' },
  ],
  // 126. Suyou
  126: [
    { title: 'Quick Burst (Tap)', steps: 'S1 (Tap) → S2 (Tap) → S3 (Tap) → BA', note: 'Fast Mortal form deletes low-HP targets and jumps safely out.' },
    { title: 'Stun Engage (Hold)', steps: 'S1 (Hold stun) → S2 (Hold cleave) → S3 (Tap out)', note: 'Charge Immortal form for stun + damage reduction before executing.' },
    { title: 'Objective / Execute', steps: 'S1 (Tap) → S2 (Hold) → Retribution → S3 (Hold)', note: 'Maximize missing-HP cleave damage on Lord/Turtle or grouped tanks.' },
  ],
  // 127. Lukas
  127: [
    { title: 'Lane Trade (Human)', steps: 'S2 → S1 (enhanced) → BA', note: 'Build Resolve quickly with Flash Combo before transforming.' },
    { title: 'Sacred Beast Dive', steps: 'Ult → S2 → S1 → Ult (Shockwave) → Vengeance', note: 'Grow into Sacred Beast, shred frontline, and finish with Shockwave.' },
    { title: 'Flicker Shockwave', steps: 'Ult → S2 → S1 → Flicker → Ult (Shockwave)', note: 'Redirect Beast Shockwave straight onto fleeing backline carries.' },
  ],
  // 128. Kalea
  128: [
    { title: 'Wave & Slam Trade', steps: 'S1 → BA → S2 → BA', note: 'Weave enhanced passive splashes after every skill to heal teammates.' },
    { title: 'Kidnap & Slam', steps: 'S2 (wall jump) → Ult (grab & throw) → S1 → BA', note: 'Grab enemy carry and slam them straight back into your squad.' },
    { title: 'Flicker Wave Grab', steps: 'Flicker → Ult → S2 → S1 → BA', note: 'Surprise key targets during neutral objective fights.' },
  ],
  // 129. Zetian
  129: [
    { title: 'Lane Poke & Push', steps: 'S1 → S2 → BA', note: 'Chain Phoenix waves and knock back divers with your spirit field.' },
    { title: 'Global Reveal & Stun', steps: 'Ult → S2 → S1', note: 'Trigger Fury of the Phoenix to reveal/stun globally and speed allies.' },
    { title: 'Peel & Counter', steps: 'S2 (knockback) → S1 → Ult → Flicker', note: 'Shove assassins off yourself while keeping shields and wave damage up.' },
  ],
};
