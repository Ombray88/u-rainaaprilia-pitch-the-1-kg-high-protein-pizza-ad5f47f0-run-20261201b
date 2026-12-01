// This program writes the 1 kg high-protein pizza pitch to /output/entry.txt
// for the make.fun competition entry "Pitch the 1 kg High-Protein Pizza".
// Gate: UTF-8 text, 1 to 600 characters, not only whitespace.
import * as fs from 'node:fs';
import * as path from 'node:path';

const pitch = `One kilo of pizza, 150 grams of protein, zero compromise. The dough is 250g flour kneaded with 250g fat-free Greek yogurt — no yeast, no waiting, it rolls out in five minutes. Top it with 300g sliced chicken breast, 100g mozzarella and a spoonful of rich tomato sauce. Twenty minutes in a hot home oven and the crust comes out golden and chewy, the chicken juicy, the cheese pulling in strings. It feeds four, it eats like a cheat meal, and every slice carries the protein of a shake. One kilo. 150 grams of protein. Bake it tonight.`;

const outDir = '/output';
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.writeFileSync(path.join(outDir, 'entry.txt'), pitch, 'utf8');
console.log(`Successfully wrote ${pitch.length} characters to /output/entry.txt`);
