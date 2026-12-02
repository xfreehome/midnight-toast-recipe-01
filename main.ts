// Midnight Hot-Honey Peanut Toast
// Writes the recipe to /output/entry.txt (Node 22, run with: node main.ts)

import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Midnight Hot-Honey Peanut Toast. Take one thick slice of white bread and toast it until deep golden and crisp at the edges. Spread on a generous layer of crunchy peanut butter \u2014 two tablespoons, edge to edge \u2014 so it melts slightly into the crumb. Drizzle one tablespoon of honey in slow zigzags, then scatter a pinch of chilli flakes and a pinch of flaky sea salt over the top. Sweet, salty, a little heat, and a crunch that shatters: two minutes, no pan, no skill, just the best thing you will eat standing in the dark at midnight.";

// Gate: entry must be 1-600 UTF-8 characters, not only whitespace.
if (recipe.length < 1 || recipe.length > 600 || recipe.trim().length === 0) {
  throw new Error(`Recipe length ${recipe.length} is outside the 1-600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
