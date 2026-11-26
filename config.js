// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is eating an apple bite by bite more satisfying than the old one-gulp snake?
// Date: 2026-11-26
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // Movement
  start_speed: { value: 6, min: 2, max: 16, step: 0.5 },       // cells per second at the start
  speed_per_apple: { value: 0.6, min: 0, max: 3, step: 0.1 },  // cells per second added per whole apple
  max_speed: { value: 15, min: 4, max: 25, step: 0.5 },        // cells per second, the cap
  start_length: { value: 4, min: 2, max: 10, step: 1 },        // segments Sera starts with
  ready_time: { value: 0.5, min: 0, max: 2, step: 0.1 },       // seconds before Sera starts moving

  // The apple
  growth_per_bite: { value: 1, min: 0, max: 4, step: 1 },      // segments gained per bitten quarter
  bite_score: { value: 10, min: 1, max: 100, step: 1 },        // points per bite
  no_corner_until: { value: 5, min: 0, max: 50, step: 1 },     // apples eaten up to which a new apple never lands in a corner
  corner_margin: { value: 4, min: 1, max: 7, step: 1 },        // cells from two walls that count as a corner
  big_apple_size: { value: 3, min: 2, max: 4, step: 1 },      // cells across for the big apples (the 10th and 20th): 3 = 9 bites
  big_apple_bonus: { value: 150, min: 0, max: 1000, step: 10 }, // extra points for finishing a big apple
  apple_bonus: { value: 50, min: 0, max: 500, step: 5 },       // extra points for finishing an apple

  // Feel
  head_turn_rate: { value: 22, min: 4, max: 60, step: 1 },     // how fast the head swings to a new heading (per second)
  chomp_time: { value: 0.2, min: 0.05, max: 0.6, step: 0.01 }, // seconds the head bulges on a bite
  crash_delay: { value: 0.8, min: 0.2, max: 2, step: 0.1 },    // seconds of crash before the game-over card
  over_lock: { value: 0.4, min: 0, max: 1.5, step: 0.1 },      // seconds the game-over card ignores keys

  // Carus
  chase_time: { value: 2.8, min: 1, max: 6, step: 0.1 },       // seconds Sera chases Carus after a finished apple
  chase_skip_lock: { value: 0.6, min: 0, max: 2, step: 0.1 },  // seconds before Space can skip a scene
  panel_time: { value: 5, min: 2, max: 12, step: 0.5 },        // seconds a comic panel scene stays up
  scene_chase_at: { value: 1, min: 1, max: 50, step: 1 },      // apples eaten when the chase and its joke play
  scene_xray_at: { value: 10, min: 1, max: 50, step: 1 },      // apples eaten when the X-ray scene plays
  award_silver_at: { value: 10, min: 1, max: 50, step: 1 },    // apples for the Silver Tier Gamer token (Apple Snacker)
  award_gold_at: { value: 20, min: 1, max: 50, step: 1 },      // apples for the Gold Tier Gamer token (Doctor Chaser)
  extra_life_at: { value: 10, min: 1, max: 50, step: 1 },      // apples eaten to earn the one extra life of a run
  revive_time: { value: 1.8, min: 0.5, max: 5, step: 0.1 },    // seconds of the Carus-to-the-rescue card
  revive_safe: { value: 1.2, min: 0.3, max: 3, step: 0.1 },    // seconds Sera waits after reviving, to see where she is
  award_time: { value: 4, min: 1, max: 10, step: 0.5 },        // seconds the token card shows mid-run
  scene_heart_at: { value: 20, min: 1, max: 50, step: 1 },     // apples eaten when the heart-check scene plays
};
