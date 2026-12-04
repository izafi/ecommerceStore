import bagSorella from '../../assets/images/home/bag-sorella.webp'
import bagVera from '../../assets/images/home/bag-vera.webp'
import bagLumina from '../../assets/images/home/bag-lumina.webp'

export const SHOP_CATEGORIES = [
  { id: 'all', label: 'All Handbags' },
  { id: 'totes', label: 'Structured Totes' },
  { id: 'crossbody', label: 'Crossbody Bags' },
  { id: 'shoulder', label: 'Shoulder Bags' },
  { id: 'evening', label: 'Evening Mini' },
]

export const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
]

export const ALL_PRODUCTS = [
  {
    id: '1',
    name: 'The Sorella Structured Tote',
    color: 'Espresso Calfskin',
    category: 'totes',
    price: 48000,
    tag: 'Bestseller',
    image: bagSorella,
    material: 'Full-grain Italian calfskin',
    rating: 4.9,
    reviewCount: 38,
  },
  {
    id: '2',
    name: 'The Vera Mini Crossbody',
    color: 'Warm Sand',
    category: 'crossbody',
    price: 36000,
    tag: 'New Season',
    image: bagVera,
    material: 'Smooth Italian leather',
    rating: 4.8,
    reviewCount: 24,
  },
  {
    id: '3',
    name: 'The Lumina Sculptural Mini',
    color: 'Obsidian Noir',
    category: 'evening',
    price: 39000,
    tag: 'Limited',
    image: bagLumina,
    material: 'Sculpted leather with suede lining',
    rating: 4.7,
    reviewCount: 19,
  },
  {
    id: '4',
    name: 'The Atelier Everyday Carryall',
    color: 'Warm Sand',
    category: 'totes',
    price: 51000,
    tag: null,
    image: bagSorella,
    material: 'Pebbled full-grain calfskin',
    rating: 4.8,
    reviewCount: 31,
  },
  {
    id: '5',
    name: 'The Aurelia Saddle Crossbody',
    color: 'Terracotta Cognac',
    category: 'crossbody',
    price: 37500,
    tag: 'Bestseller',
    image: bagVera,
    material: 'Soft-grain leather',
    rating: 4.9,
    reviewCount: 27,
  },

  {
    id: '6',
    name: 'The Nocturne Top-Handle Clutch',
    color: 'Obsidian Noir',
    category: 'evening',
    price: 41000,
    tag: 'New Season',
    image: bagLumina,
    material: 'Polished calfskin with brass hardware',
    rating: 4.6,
    reviewCount: 16,
  },
]