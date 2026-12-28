// New configurable sets: Cat Balloon Set, Number Balloon Sets, Ceiling Balloons,
// plus the Bow add-on offered on them (and on the Signature Trio).
// One config per product — consumed by components/SetProduct.js and the pages in
// app/product/{cat-set,number-set,ceiling-chrome-gold,ceiling-cream-bows}. All prices end in 9.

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
  price: 29,
  priceFrom: true,
  image: img('number-sets', 'black-gold-28'),
  images: [img('number-sets', 'black-gold-28')],
  blurb: 'Giant foil number balloons with a matching latex and foil bunch. Choose your number and colour scheme.',
  seo: 'Giant foil number balloons with a matching latex bunch, in black & gold, pink & rose or blue & silver. from $29 CAD — same-day delivery in Calgary.',
  collection: { slug: 'numbers', name: 'Number Collections', href: '/collections/numbers' },
  schemes: NUMBER_SET_SCHEMES,
  numberField: { maxDigits: 2, initial: '28' },
  options: [
    { id: 'single', label: '1 digit', price: 29, maxDigits: 1 },
    { id: 'double', label: '2 digits', price: 49, maxDigits: 2 },
    { id: 'set5', label: 'Set of 5 balloons', price: 59, maxDigits: 2 },
  ],
  photoNote: 'Photo shows Black & Gold. Other colour schemes are made the same way.',
  bow: true,
}

// Ceiling Balloons: price depends on the quantity chosen (prices include delivery).
// Two separate products (different photos/styles), same tiers.
export const CEILING_TIERS = [
  { qty: 10, price: 89 },
  { qty: 15, price: 129 },
  { qty: 20, price: 169 },
  { qty: 25, price: 209 },
  { qty: 30, price: 249 },
  { qty: 40, price: 329 },
  { qty: 50, price: 409 },
  { qty: 100, price: 799 },
]

const ceilingSet = (o) => ({
  price: CEILING_TIERS[0].price,
  priceFrom: true,
  collection: { slug: 'ceiling', name: 'Ceiling Balloons', href: '/collections/ceiling' },
  tiers: CEILING_TIERS,
  deliveryIncluded: true,
  bow: false,
  ...o,
})

export const CEILING_CHROME = ceilingSet({
  id: 'ceiling-chrome-gold',
  name: 'Chrome & Gold Ceiling Balloons',
  image: img('ceiling', 'ceiling-pink-silver'),
  images: [img('ceiling', 'ceiling-pink-silver')],
  blurb: 'Pink and silver chrome helium balloons floating at the ceiling with trailing ribbons. Pick how many.',
  seo: 'Chrome helium ceiling balloons with ribbons, from 10 for $89 to 100 for $799, delivery included. Calgary.',
})

export const CEILING_CREAM = ceilingSet({
  id: 'ceiling-cream-bows',
  name: 'Cream Balloons with Bows',
  image: img('ceiling', 'ceiling-cream-burgundy'),
  images: [img('ceiling', 'ceiling-cream-burgundy')],
  blurb: 'Cream and beige helium balloons floating at the ceiling, each finished with a bow. Pick how many.',
  seo: 'Cream helium ceiling balloons with bows, from 10 for $89 to 100 for $799, delivery included. Calgary.',
})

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
  'ceiling-chrome-gold': CEILING_CHROME,
  'ceiling-cream-bows': CEILING_CREAM,
}

// Cards for the homepage / collections "New" section.
export const NEW_SET_CARDS = [CAT_SET, NUMBER_SET, CEILING_CHROME, CEILING_CREAM, CUSTOM_TEXT].map((p) => ({
  slug: p.id,
  name: p.name,
  image: p.image,
  blurb: p.priceFrom ? `From $${p.price}` : `$${p.price}`,
  href: `/product/${p.id}`,
}))
