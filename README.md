# Closets by Desmond

Men's outfits, already put together. Answer four questions and get three complete outfits for the weather, your colors
and your budget. Built with React and Vite.

## How it works
1. **Style quiz:** occasion, weather, colors and budget.
2. **Outfits:** three outfits, each with the reason it works. Swap any piece for another that still fits the outfit and the budget.
3. **My closet:** outfits you saved, and which size fits you in each brand.

## Status
Early version. The clothes and prices are samples, and nothing is for sale.

## How outfits are chosen
Plain rules in `src/lib/stylist.js`, no AI. Every piece has to suit the occasion and weather, the total has to fit the
budget, colors can't repeat top to bottom, and dressy pieces don't mix with rugged ones. Tests try every possible set of
answers. The sample pieces live in `src/lib/catalog.js`; a real product feed only needs to produce the same shape.

## Privacy and accessibility
- No accounts, tracking or outside files. The live page's Content-Security-Policy blocks it from contacting any server.
- Answers, saved outfits and sizes stay in the browser and are checked field by field when read back.
- The Display button offers dark, light and high contrast colors, larger text, easier-to-read text and reduced motion.

## Run it
Needs Node 24 or newer.

    npm install
    npm run dev
    npm test
