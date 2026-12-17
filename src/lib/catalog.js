// SAMPLE CATALOG. These are stand-in pieces with made-up prices, not products for sale.
// A real product feed should produce this same shape, plus a brand and a link.

export const SLOTS = { layer: 'Layer', top: 'Top', bottom: 'Bottom', shoes: 'Shoes' }

// weather: w warm, m mild, c cold. occasions: e everyday, o outdoors, j job, d dinner out.
const ROWS = [
  // slot, shape, name, color, hex, palette, weather, occasions, dressy (1 to 4), price
  ['layer', 'jacket', 'Canvas chore jacket', 'tobacco', '#8a5a34', 'earth', 'm', 'eo', 1, 95],
  ['layer', 'jacket', 'Waxed trucker jacket', 'olive', '#5a5f3c', 'earth', 'mc', 'eo', 1, 180],
  ['layer', 'jacket', 'Denim jacket', 'mid blue', '#4d6f99', 'blue', 'm', 'e', 1, 85],
  ['layer', 'jacket', 'Fleece jacket', 'gray', '#8c9094', 'neutral', 'mc', 'eo', 1, 65],
  ['layer', 'jacket', 'Rain shell', 'navy', '#26364f', 'blue', 'mc', 'o', 1, 90],
  ['layer', 'jacket', 'Wool overshirt', 'charcoal', '#4a4b50', 'neutral', 'mc', 'ejd', 3, 75],
  ['layer', 'jacket', 'Cotton overshirt', 'tan', '#b5946a', 'earth', 'm', 'ejd', 3, 70],
  ['layer', 'jacket', 'Soft blazer', 'navy', '#26364f', 'blue', 'mc', 'jd', 4, 160],
  ['layer', 'jacket', 'Corduroy blazer', 'brown', '#6b4a36', 'earth', 'mc', 'jd', 3, 145],
  ['layer', 'coat', 'Quilted coat', 'black', '#2b2b2d', 'neutral', 'c', 'eoj', 2, 120],
  ['layer', 'coat', 'Wool topcoat', 'camel', '#b98d5b', 'earth', 'c', 'jd', 4, 240],
  ['layer', 'coat', 'Wool topcoat', 'navy', '#26364f', 'blue', 'c', 'jd', 4, 240],

  ['top', 'tee', 'Heavy cotton tee', 'white', '#f3f2ee', 'neutral', 'wm', 'eo', 1, 28],
  ['top', 'tee', 'Pocket tee', 'olive', '#6d7148', 'earth', 'wm', 'eo', 1, 30],
  ['top', 'tee', 'Striped tee', 'navy', '#2f4468', 'blue', 'wm', 'eo', 1, 35],
  ['top', 'polo', 'Knit polo', 'sand', '#cdb58f', 'earth', 'wm', 'ejd', 3, 55],
  ['top', 'polo', 'Knit polo', 'black', '#2f2f32', 'neutral', 'wm', 'ejd', 3, 55],
  ['top', 'shirt', 'Linen shirt', 'sky blue', '#a9c3dc', 'blue', 'w', 'ejd', 3, 65],
  ['top', 'shirt', 'Oxford shirt', 'white', '#f3f2ee', 'neutral', 'wmc', 'jd', 3, 60],
  ['top', 'shirt', 'Chambray shirt', 'blue', '#6f8fb3', 'blue', 'mc', 'ejo', 2, 60],
  ['top', 'shirt', 'Flannel shirt', 'rust', '#a3512f', 'earth', 'mc', 'eo', 1, 55],
  ['top', 'sweater', 'Waffle henley', 'oatmeal', '#d8cbb3', 'earth', 'mc', 'eo', 1, 45],
  ['top', 'sweater', 'Merino crewneck', 'gray', '#9a9ca0', 'neutral', 'mc', 'ejdo', 3, 70],
  ['top', 'sweater', 'Merino crewneck', 'navy', '#2c3d5c', 'blue', 'mc', 'ejd', 3, 70],
  ['top', 'sweater', 'Lambswool sweater', 'forest green', '#3f5a47', 'earth', 'c', 'ejd', 3, 95],

  ['bottom', 'pants', 'Straight jeans', 'dark indigo', '#2d3a55', 'blue', 'mc', 'ed', 2, 75],
  ['bottom', 'pants', 'Straight jeans', 'black', '#313135', 'neutral', 'mc', 'ed', 2, 75],
  ['bottom', 'pants', 'Chinos', 'khaki', '#b79f78', 'earth', 'wmc', 'ejd', 3, 65],
  ['bottom', 'pants', 'Chinos', 'navy', '#2f3e5b', 'blue', 'wmc', 'ejd', 3, 65],
  ['bottom', 'pants', 'Wool trousers', 'charcoal', '#54555a', 'neutral', 'mc', 'jd', 4, 120],
  ['bottom', 'pants', 'Linen-blend pants', 'stone', '#d2c8b4', 'neutral', 'w', 'ejd', 3, 70],
  ['bottom', 'pants', 'Trail pants', 'olive', '#63663f', 'earth', 'wmc', 'o', 1, 65],
  ['bottom', 'pants', 'Trail pants', 'gray', '#74777b', 'neutral', 'mc', 'o', 1, 65],
  ['bottom', 'shorts', 'Canvas shorts', 'tan', '#c2a67c', 'earth', 'w', 'eo', 1, 45],
  ['bottom', 'shorts', 'Canvas shorts', 'slate blue', '#5b718c', 'blue', 'w', 'eo', 1, 45],

  ['shoes', 'shoe', 'Leather sneakers', 'white', '#efeeea', 'neutral', 'wm', 'ejd', 2, 90],
  ['shoes', 'shoe', 'Canvas sneakers', 'navy', '#2f4468', 'blue', 'wm', 'e', 1, 55],
  ['shoes', 'shoe', 'Suede loafers', 'brown', '#7a5238', 'earth', 'wm', 'jd', 4, 110],
  ['shoes', 'shoe', 'Trail shoes', 'gray', '#7f8488', 'neutral', 'wmc', 'o', 1, 80],
  ['shoes', 'boot', 'Chukka boots', 'tan', '#b08a5b', 'earth', 'mc', 'ejd', 3, 100],
  ['shoes', 'boot', 'Plain-toe boots', 'black', '#2b2b2d', 'neutral', 'mc', 'ejd', 3, 80],
  ['shoes', 'boot', 'Hiking boots', 'brown', '#6f4c34', 'earth', 'mc', 'eo', 1, 120],
]

const idOf = (name, color) => `${name} ${color}`.toLowerCase().replace(/[^a-z]+/g, '-')
export const CATALOG = ROWS.map(([slot, shape, name, color, hex, palette, weather, occasions, dressy, price]) =>
  ({ id: idOf(name, color), slot, shape, name, color, hex, palette, weather, occasions, dressy, price }))
const BY_ID = new Map(CATALOG.map((piece) => [piece.id, piece]))
export const findPiece = (id) => BY_ID.get(id)
