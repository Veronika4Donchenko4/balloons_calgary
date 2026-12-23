// New configurable sets: Cat Balloon Set, Number Balloon Sets, Ceiling Balloons,
// plus the Bow add-on offered on them (and on the Signature Trio).
// One config per product — consumed by components/SetProduct.js and the pages in
// app/product/{cat-set,number-set,ceiling-balloons}. All prices end in 9.

const img = (dir, name) => `/assets/images/products/${dir}/${name}.jpg`

// Bow add-on: any colour, $9, optional on any set.
export const BOW_ADDON = {
  id: 'bow-add-on',
  name: 'Bow Add-on',
  price: 9,
  label: 'Add a custom bow',
  hint: '+$9',
  note: 'A ribbon bow tied in any colour you like.',
  images: [img('addons', 'burgundy-bow-balloons-1'), img('addons', 'burgundy-bow-balloons-2')],
  colours: [
    { name: 'Burgundy', colors: ['#6D1A2C'] },
    { name: 'Black', colors: ['#1A1A1A'] },
    { name: 'Light Blue', colors: ['#A9CDE8'] },
    { name: 'Navy', colors: ['#1F2A4A'] },
    { name: 'Pink', colors: ['#F0B6C4'] },
    { name: 'White', colors: ['#FFFFFF'] },
    { name: 'Gold', colors: ['#C9A24B'] },
    { name: 'Rose Gold', colors: ['#D4A69A'] },
    { name: 'Silver', colors: ['#C0C0C0'] },
  ],
}

export const CAT_SET = {
  id: 'cat-set',
  name: 'Cat Balloon Set',
  price: 89,
  image: img('cat-set', 'pink-cat-gold-set'),
  images: [img('cat-set', 'pink-cat-gold-set')],
  blurb: 'A pink cat foil balloon with a gold crown, with a bunch of gold and pink latex balloons.',
  seo: 'Pink cat foil balloon with a crown and gold balloons. $89 CAD — same-day delivery available in Calgary.',
  collection: { slug: 'baby-girl', name: 'Baby Girl', href: '/category/baby-girl' },
  bow: true,
}

export const NUMBER_SET_SCHEMES = [
  { name: 'Black & Gold', colors: ['#2D2D2D', '#D4A53A'] },
  { name: 'Pink & Rose', colors: ['#F4C2C2', '#D4A69A'] },
  { name: 'Blue & Silver', colors: ['#A4C4D7', '#C0C0C0'] },
]

export const NUMBER_SET = {
  id: 'number-set',
  name: 'Number Balloon Sets',
  price: 149,
  image: img('number-sets', 'black-gold-28'),
  images: [img('number-sets', 'black-gold-28')],
  blurb: 'Giant foil number balloons with a matching latex and foil bunch. Choose your number and colour scheme.',
  seo: 'Giant foil number balloons with a matching latex bunch, in black & gold, pink & rose or blue & silver. $149 CAD — same-day delivery in Calgary.',
  collection: { slug: 'numbers', name: 'Number Collections', href: '/collections/numbers' },
  schemes: NUMBER_SET_SCHEMES,
  numberField: { maxDigits: 2, initial: '28' },
  photoNote: 'Photo shows Black & Gold. Other colour schemes are made the same way.',
  bow: true,
}

// Ceiling Balloons: price depends on the quantity chosen.
export const CEILING_TIERS = [
  { qty: 10, price: 80 },
  { qty: 20, price: 145 },
  { qty: 30, price: 210 },
  { qty: 50, price: 325 },
]

export const CEILING_BALLOONS = {
  id: 'ceiling-balloons',
  name: 'Ceiling Balloons',
  price: CEILING_TIERS[0].price,
  priceFrom: true,
  image: img('ceiling', 'ceiling-pink-silver'),
  images: [
    img('ceiling', 'ceiling-pink-silver'),
    img('ceiling', 'ceiling-cream-burgundy'),
  ],
  blurb: 'Helium balloons floating at the ceiling with trailing ribbons. Pick how many and your colours.',
  seo: 'Helium ceiling balloons with ribbons: 10 for $80, 20 for $145, 30 for $210, 50 for $325. Same-day delivery in Calgary.',
  collection: { slug: 'ceiling', name: 'Ceiling Balloons', href: '/collections/ceiling' },
  tiers: CEILING_TIERS,
  schemes: [
    { name: 'White & Silver', colors: ['#F5F5F0', '#C0C0C0'] },
    { name: 'Beige & Gold', colors: ['#E8DCC8', '#C9A87C'] },
    { name: 'Pink & Rose', colors: ['#F4C2C2', '#D4A69A'] },
    { name: 'Mixed Pastels', colors: ['#F4C2C2', '#CFE3F0', '#E8DCC8'] },
    // `image` = photo shown when this colour is chosen
    { name: 'Pink & Silver', colors: ['#F4C2C2', '#C0C0C0'], image: img('ceiling', 'ceiling-pink-silver') },
    { name: 'Cream & Burgundy', colors: ['#F1E8D8', '#6D1A2C'], image: img('ceiling', 'ceiling-cream-burgundy') },
  ],
  photoNote: 'Photos show some of our colour mixes. Tell us your colours and we match them.',
  bow: false,
}

export const CUSTOM_TEXT = {
  id: 'custom-text',
  name: 'Custom Text Balloons',
  price: 69,
  image: '/assets/images/products/bubble/bubble-blank.jpg',
  images: ['/assets/images/products/bubble/bubble-blank.jpg'],
  blurb: 'Balloons lettered with your own words. Type your text and choose the colour.',
  seo: 'Custom text balloons lettered with your own words, in white, gold, silver, pink, black, blue or beige. $69 CAD — same-day delivery in Calgary.',
  collection: { slug: 'signature', name: 'Signature Balloons', href: '/collections/signature' },
  textField: { maxLength: 30, placeholder: 'Happy Birthday', label: 'Your text' },
  schemes: [
    { name: 'White', colors: ['#F5F5F0'] },
    { name: 'Gold', colors: ['#C9A24B'] },
    { name: 'Silver', colors: ['#C0C0C0'] },
    { name: 'Pink', colors: ['#F4C2C2'] },
    { name: 'Black', colors: ['#2D2D2D'] },
    { name: 'Blue', colors: ['#A4C4D7'] },
    { name: 'Beige', colors: ['#E8DCC8'] },
  ],
  colourLabel: 'Colour',
  bow: false,
}

export const NEW_SETS = {
  'custom-text': CUSTOM_TEXT,
  'cat-set': CAT_SET,
  'number-set': NUMBER_SET,
  'ceiling-balloons': CEILING_BALLOONS,
}

// Cards for the homepage / collections "New" section.
export const NEW_SET_CARDS = [CAT_SET, NUMBER_SET, CEILING_BALLOONS, CUSTOM_TEXT].map((p) => ({
  slug: p.id,
  name: p.name,
  image: p.image,
  blurb: p.priceFrom ? `From $${p.price}` : `$${p.price}`,
  href: `/product/${p.id}`,
}))
