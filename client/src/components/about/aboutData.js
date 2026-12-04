import aboutCraft from '../../assets/images/about/about-craft.jpg'
import aboutMaterials from '../../assets/images/about/about-materials.jpg'
import aboutHero from '../../assets/images/about/about-hero.jpg'

export const BRAND_STATS = [
  { value: '2019', label: 'Founded in Milan' },
  { value: '18 Hrs', label: 'Hand-Assembly per Bag' },
  { value: '100%', label: 'Full-Grain Italian Calfskin' },
  { value: '2 Years', label: 'Craftsmanship Warranty' },
]

export const CRAFT_PILLARS = [
  {
    number: '01',
    title: 'Quiet Architecture',
    description:
      'We strip away loud monograms and fleeting ornamentation, letting clean geometric lines, balanced proportions, and supple leather speak for themselves.',
  },
  {
    number: '02',
    title: 'Responsible Hides',
    description:
      'Every hide is sourced from family-run Tuscan tanneries certified for sustainable, vegetable-based tanning that develops a rich natural patina over decades.',
  },
  {
    number: '03',
    title: 'Small-Batch Mastery',
    description:
      'Produced in numbered runs of fewer than 150 pieces per silhouette, ensuring every edge is hand-painted and every saddle stitch is inspected individually.',
  },
]

export const ATELIER_STEPS = [
  {
    id: 'selection',
    step: 'Step 01',
    title: 'Hide Selection & Pattern Cutting',
    summary:
      'Master cutters inspect each full-grain calfskin hide under natural north-facing studio light, hand-cutting panels around natural markings to preserve structural integrity.',
    image: aboutMaterials,
  },
  {
    id: 'stitching',
    step: 'Step 02',
    title: 'Waxed Linen Saddle Stitching',
    summary:
      'High-stress handle anchors and gussets are reinforced with two-needle waxed linen saddle stitching—a heritage technique that will never unravel even if a single thread is cut.',
    image: aboutCraft,
  },
  {
    id: 'finishing',
    step: 'Step 03',
    title: 'Edge Painting & Brushed Brass',
    summary:
      'Raw leather edges undergo four cycles of hand-sanding, beeswax sealing, and matte edge painting before custom solid brushed brass clasps are fitted in our Milan workshop.',
    image: aboutHero,
  },
]