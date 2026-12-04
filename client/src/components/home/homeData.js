import bagSorella from '../../assets/images/home/bag-sorella.webp'
import bagVera from '../../assets/images/home/bag-vera.webp'
import bagLumina from '../../assets/images/home/bag-lumina.webp'
import heroBanner from '../../assets/images/home/hero-banner.webp'

export const SILHOUETTE_CATEGORIES = [
  {
    id: 'all',
    label: 'All Bags',
    description: 'Explore the full collection.',
    image: heroBanner,
  },
  {
    id: 'totes',
    label: 'Structured Totes',
    description: 'Room for every day.',
    image: bagSorella,
  },
  {
    id: 'crossbody',
    label: 'Crossbody Bags',
    description: 'Ease, with a little elegance.',
    image: bagVera,
  },
  {
    id: 'evening',
    label: 'Evening Minis',
    description: 'Small pieces, lasting impact.',
    image: bagLumina,
  },
]

export const FEATURED_BAGS = [
  {
    id: '1',
    name: 'The Sorella Structured Tote',
    color: 'Espresso Calfskin',
    category: 'totes',
    price: 48000,
    tag: 'Bestseller',
    image: bagSorella,
  },
  {
    id: '2',
    name: 'The Vera Mini Crossbody',
    color: 'Warm Sand',
    category: 'crossbody',
    price: 36000,
    tag: 'New Season',
    image: bagVera,
  },
  {
    id: '3',
    name: 'The Lumina Sculptural Mini',
    color: 'Obsidian Noir',
    category: 'evening',
    price: 39000,
    tag: 'Limited',
    image: bagLumina,
  },
]