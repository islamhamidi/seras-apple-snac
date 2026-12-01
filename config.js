// PROTOTYPE - NOT FOR PRODUCTION
// Question: Does a snake-run harvest plus a tap-and-upgrade orchard keep people coming back at home?
// Date: 2026-12-01
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Tapping the tree
  tap_base: { value: 1, min: 1, max: 10, step: 1 },              // apples per tap before upgrades and vitamins
  bites_per_level: { value: 1, min: 1, max: 10, step: 1 },       // Bigger Bites: apples added per tap per level

  // ---- Prices: each buy costs (growth) times the last
  cost_growth: { value: 1.15, min: 1.02, max: 2, step: 0.01 },   // shared price growth for upgrades and helpers
  bites_cost: { value: 10, min: 1, max: 1000, step: 1 },         // Bigger Bites first price
  juicy_cost: { value: 60, min: 1, max: 5000, step: 5 },         // Juicier Runs first price
  slow_cost: { value: 400, min: 1, max: 50000, step: 10 },       // Slow Start first price (loop 2)
  life_cost: { value: 1500, min: 1, max: 100000, step: 50 },     // Extra Life first price (loop 2)
  life_growth: { value: 6, min: 1.5, max: 20, step: 0.5 },       // Extra Life price growth (it is strong)
  help_cost: { value: 5000, min: 1, max: 500000, step: 100 },    // Longer Help first price (loop 3)

  // ---- Helpers: bought bursts that auto-tap for a few seconds (one burst of each at a time)
  snacklet_cost: { value: 25, min: 1, max: 1000, step: 1 },      // Snacklet first price
  snacklet_rate: { value: 8, min: 1, max: 60, step: 1 },         // Snacklet taps per second
  snacklet_time: { value: 4, min: 1, max: 20, step: 0.5 },       // Snacklet burst seconds
  carus_cost: { value: 600, min: 1, max: 50000, step: 10 },      // Carus with a basket first price (loop 2)
  carus_rate: { value: 16, min: 1, max: 80, step: 1 },           // Carus taps per second
  carus_time: { value: 5, min: 1, max: 20, step: 0.5 },          // Carus burst seconds
  cart_cost: { value: 8000, min: 1, max: 500000, step: 100 },    // Apple Cart first price (loop 3)
  cart_rate: { value: 32, min: 1, max: 150, step: 1 },           // Apple Cart taps per second
  cart_time: { value: 6, min: 1, max: 20, step: 0.5 },           // Apple Cart burst seconds
  help_per_level: { value: 1, min: 0.5, max: 5, step: 0.5 },     // Longer Help: seconds added to every burst per level

  // ---- Golden apple: falls now and then; a tap starts a frenzy
  golden_first: { value: 20, min: 1, max: 300, step: 1 },       // seconds before the first golden apple of a visit
  golden_every_min: { value: 40, min: 5, max: 300, step: 5 },    // seconds before the next golden apple, at least
  golden_every_max: { value: 70, min: 5, max: 600, step: 5 },    // seconds before the next golden apple, at most
  golden_stay: { value: 7, min: 2, max: 20, step: 0.5 },         // seconds it waits on the lawn
  frenzy_mult: { value: 5, min: 2, max: 20, step: 1 },           // tap value multiplier during a frenzy
  frenzy_time: { value: 8, min: 2, max: 30, step: 1 },           // frenzy seconds

  // ---- Appetite: taps (yours and helpers') fill it; full opens a Snack Run
  appetite_first: { value: 15, min: 1, max: 200, step: 1 },      // taps to fill it the very first time
  appetite_taps: { value: 40, min: 1, max: 500, step: 1 },       // taps to fill it after that

  // ---- Snack Run (the snake)
  run_cols: { value: 12, min: 8, max: 20, step: 1 },             // board width in cells (portrait)
  run_rows: { value: 17, min: 10, max: 28, step: 1 },            // board height in cells
  start_speed: { value: 6, min: 2, max: 14, step: 0.5 },         // cells per second at the start
  speed_per_apple: { value: 0.35, min: 0, max: 2, step: 0.05 },  // cells per second added per whole apple
  max_speed: { value: 12, min: 4, max: 25, step: 0.5 },          // cells per second, the cap
  slow_per_level: { value: 0.5, min: 0.1, max: 2, step: 0.1 },   // Slow Start: start speed taken off per level
  slow_max_level: { value: 4, min: 1, max: 10, step: 1 },        // Slow Start levels at most
  life_max_level: { value: 2, min: 1, max: 5, step: 1 },         // Extra Life levels at most (lives per run)
  start_length: { value: 4, min: 2, max: 10, step: 1 },          // segments Sera starts with
  ready_time: { value: 0.8, min: 0, max: 3, step: 0.1 },         // seconds before Sera moves
  bite_taps: { value: 8, min: 1, max: 100, step: 1 },            // one bite is worth this many taps
  apple_taps: { value: 16, min: 0, max: 200, step: 1 },          // finishing an apple adds this many taps' worth
  juicy_per_level: { value: 0.5, min: 0.1, max: 3, step: 0.1 },  // Juicier Runs: run harvest multiplier added per level
  big_apple_size: { value: 3, min: 2, max: 4, step: 1 },         // the 10th and 20th apples are this many cells across
  no_corner_until: { value: 5, min: 0, max: 50, step: 1 },       // apples eaten up to which no apple lands in a corner
  corner_margin: { value: 3, min: 1, max: 6, step: 1 },          // cells from two walls that count as a corner
  swipe_px: { value: 12, min: 4, max: 40, step: 1 },             // finger travel (CSS px) that registers a turn
  revive_time: { value: 1.6, min: 0.5, max: 5, step: 0.1 },      // seconds of the Carus-to-the-rescue card
  revive_safe: { value: 1.2, min: 0.3, max: 3, step: 0.1 },      // seconds Sera waits after reviving
  crash_delay: { value: 0.7, min: 0.2, max: 2, step: 0.1 },      // seconds of crash before the harvest card

  // ---- Club tokens (single run, as in Sera's Apple Snack)
  award_silver_at: { value: 10, min: 1, max: 50, step: 1 },      // apples in one run for Silver Tier Gamer: Apple Snacker
  award_gold_at: { value: 20, min: 1, max: 50, step: 1 },        // apples in one run for Gold Tier Gamer: Doctor Chaser

  // ---- Carus's check-up (the reset) and the loops
  loop_goal: { value: 10000, min: 100, max: 1e7, step: 100 },    // apples earned in loop 1 to open the check-up
  loop_goal_mult: { value: 10, min: 2, max: 100, step: 1 },      // each loop's goal is this many times the last
  vitamin_div: { value: 250, min: 10, max: 100000, step: 10 },   // vitamins gained = floor(sqrt(apples this loop / this))
  vitamin_bonus: { value: 0.5, min: 0.05, max: 5, step: 0.05 },  // each vitamin adds this to the multiplier on everything
  loops: { value: 3, min: 1, max: 10, step: 1 },                 // loops with content; after these, "More coming soon"

  // ---- Coming back
  away_rate: { value: 0.25, min: 0, max: 5, step: 0.05 },        // taps' worth per second earned while away
  away_cap: { value: 7200, min: 60, max: 86400, step: 60 },      // seconds of away time counted at most
  away_min: { value: 60, min: 0, max: 3600, step: 10 },          // seconds away before the gift shows
};
