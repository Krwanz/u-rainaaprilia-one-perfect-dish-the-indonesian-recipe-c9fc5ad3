import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Perfect Dish: Soto Ayam Lamongan — East Java's golden chicken soup.
// Serves 4, ready in about 45 minutes.
const recipe = `Soto Ayam Lamongan — East Java chicken soup (4 servings, 45 min)

Golden turmeric broth scented with lemongrass and fried garlic, over tender chicken, noodles and crisp sprouts.

Ingredients: 500 g chicken thighs; 1.5 L water; 3 tbsp oil; paste of 4 garlic cloves, 5 shallots, 2 cm turmeric, 2 cm ginger; 2 lemongrass stalks, bruised; 3 lime leaves; 1 tsp coriander; 1 tsp salt; 1/2 tsp pepper; 1 tsp sugar; 100 g vermicelli, soaked; 100 g bean sprouts; 2 boiled eggs; 2 spring onions; 1 tbsp koya (prawn crackers and fried garlic); lime, sambal, fried shallots.

1. Simmer chicken in water 25 min on medium heat until cooked; lift out, shred, keep broth.
2. Fry paste in oil on medium heat 3 min until fragrant and darker; add lemongrass, lime leaves, coriander; fry 1 min.
3. Stir paste into broth with salt, pepper, sugar; simmer 10 min until bright, salty, aromatic.
4. Divide noodles, sprouts, chicken, egg between bowls; ladle over broth; top with spring onion, koya, shallots, lime, sambal.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
