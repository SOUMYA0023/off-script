export type Category = 'tees' | 'hoodies' | 'tanks' | 'accessories'
export type Garment = 'tee' | 'hoodie' | 'tank' | 'tote' | 'cap'

export interface Product {
  slug: string
  name: string
  type: string
  category: Category
  garment: Garment
  price: number
  compareAt?: number
  color: string
  ink: string
  print: string[]
  badge?: string
  /** print the official Off Script mark instead of text */
  logo?: boolean
  description: string
  sizes: string[]
}

const APPAREL = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const ONE = ['ONE SIZE']

// Placeholder catalogue. Names, prices and artwork are stand-ins until final designs land.
export const products: Product[] = [
  {
    slug: 'off-script-logo-tee',
    name: 'The Mark',
    type: 'Oversized T-Shirt',
    category: 'tees',
    garment: 'tee',
    price: 1199,
    color: '#111114',
    ink: '#EFE4CF',
    print: ['OFF', 'SCRIPT'],
    logo: true,
    badge: 'Signature',
    description: 'The signature piece. Our torn-page mark, printed big on a 240 GSM heavyweight black tee. Wear the brand that refuses to follow the plan.',
    sizes: APPAREL,
  },
  {
    slug: 'no-script-needed',
    name: 'No Script Needed',
    type: 'Oversized T-Shirt',
    category: 'tees',
    garment: 'tee',
    price: 999,
    color: '#111114',
    ink: '#D63A25',
    print: ['NO SCRIPT', 'NEEDED'],
    badge: 'Bestseller',
    description: 'The one that started it all. 240 GSM heavyweight cotton, dropped shoulders, and a front print for people who wing it professionally.',
    sizes: APPAREL,
  },
  {
    slug: 'improv-mode-on',
    name: 'Improv Mode: On',
    type: 'Oversized T-Shirt',
    category: 'tees',
    garment: 'tee',
    price: 999,
    color: '#F3EDE2',
    ink: '#0B0B0F',
    print: ['IMPROV', 'MODE: ON'],
    badge: 'New',
    description: 'For the meeting you did not prepare for. Off-white tee, boxy fit, soft-hand screen print.',
    sizes: APPAREL,
  },
  {
    slug: 'plot-twist',
    name: 'Plot Twist',
    type: 'Oversized T-Shirt',
    category: 'tees',
    garment: 'tee',
    price: 1099,
    color: '#B8301F',
    ink: '#F4EEE4',
    print: ['PLOT', 'TWIST'],
    description: 'Loud colour, louder energy. Script-red oversized tee that refuses to blend in.',
    sizes: APPAREL,
  },
  {
    slug: 'unrehearsed-hoodie',
    name: 'Unrehearsed',
    type: 'Heavyweight Hoodie',
    category: 'hoodies',
    garment: 'hoodie',
    price: 2499,
    compareAt: 2999,
    color: '#2E2E3A',
    ink: '#EFE4CF',
    print: ['UN', 'REHEARSED'],
    badge: 'Limited',
    description: '400 GSM brushed fleece, kangaroo pocket and a hood deep enough to hide from your to-do list.',
    sizes: APPAREL,
  },
  {
    slug: 'off-the-cuff-hoodie',
    name: 'Off The Cuff',
    type: 'Heavyweight Hoodie',
    category: 'hoodies',
    garment: 'hoodie',
    price: 2499,
    color: '#E9E0D0',
    ink: '#B8301F',
    print: ['OFF THE', 'CUFF'],
    description: 'Paper-white hoodie for spontaneous plans and zero regrets.',
    sizes: APPAREL,
  },
  {
    slug: 'ad-lib-tank',
    name: 'Ad Lib',
    type: 'Tank Top',
    category: 'tanks',
    garment: 'tank',
    price: 799,
    color: '#0B0B0F',
    ink: '#F3EDE2',
    print: ['AD', 'LIB'],
    description: 'Gym, beach or the couch. Breathable cotton tank with a raw-edge armhole.',
    sizes: APPAREL,
  },
  {
    slug: 'winging-it-tote',
    name: 'Winging It',
    type: 'Tote Bag',
    category: 'accessories',
    garment: 'tote',
    price: 699,
    color: '#E9E1D2',
    ink: '#D63A25',
    print: ['WINGING', 'IT'],
    description: '12 oz canvas tote that holds your laptop, groceries and questionable decisions.',
    sizes: ONE,
  },
  {
    slug: 'off-script-cap',
    name: 'Off Script Classic',
    type: 'Dad Cap',
    category: 'accessories',
    garment: 'cap',
    price: 899,
    color: '#15151C',
    ink: '#D63A25',
    print: ['OFF', 'SCRIPT'],
    logo: true,
    badge: 'New',
    description: 'Washed cotton six-panel cap with an embroidered front mark and adjustable strap.',
    sizes: ONE,
  },
]

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tees', label: 'Tees' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'tanks', label: 'Tanks' },
  { id: 'accessories', label: 'Accessories' },
]

export const formatPrice = (n: number) => `Rs. ${n.toLocaleString('en-IN')}`

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
