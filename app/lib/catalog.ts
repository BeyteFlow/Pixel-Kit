export type CategorySlug = 'text-animations' | 'animations' | 'components' | 'micro' | 'backgrounds';

export interface Category {
  slug: CategorySlug;
  label: string;
  blurb: string;
}

export interface Component {
  name: string;
  slug: string;
  category: CategorySlug;
  categoryLabel: string;
  description: string;
  install: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: 'text-animations',
    label: 'Text Animations',
    blurb: 'Letters, words and headlines that move.',
  },
  {
    slug: 'animations',
    label: 'Animations',
    blurb: 'Cursors, logos, reveals and motion effects.',
  },
  {
    slug: 'components',
    label: 'Components',
    blurb: 'Cards, carousels, menus and UI building blocks.',
  },
  {
    slug: 'micro',
    label: 'Micro',
    blurb: 'Small interactions with a lot of feel.',
  },
  {
    slug: 'backgrounds',
    label: 'Backgrounds',
    blurb: 'Animated scenes to put behind your content.',
  },
];

const NAMES: Record<CategorySlug, string[]> = {
  'text-animations': [
    'Tech Text', 'Text Loop', 'Masked Heading', 'Particle Text', 'Split Flap Text', 'Warp Text',
    'Stroke Text', 'Depth Text', 'Fold Text', 'Echo Text', 'Split Text', 'Blur Text',
    'Circular Text', 'Text Type', 'Shuffle', 'Shiny Text', 'Text Pressure', 'Curved Loop',
    'Fuzzy Text', 'Gradient Text', 'Falling Text', 'Text Cursor', 'Decrypted Text', 'True Focus',
    'Scroll Float', 'Scroll Reveal', 'ASCII Text', 'Scrambled Text', 'Rotating Text', 'Glitch Text',
    'Scroll Velocity', 'Variable Proximity', 'Count Up',
  ],
  animations: [
    'Neon Logo', 'Crystalized Ball', 'Electric Logo', 'Dither Veil', 'Glow Cursor', 'Scroll Expand',
    'Ripple Distortion', 'Elastic Mesh', 'Swarm Cursor', 'Halftone Reveal', 'Pixel Swap', 'Cursor Grid',
    'Animated Content', 'Fade Content', 'Electric Border', 'Orbit Images', 'Pixel Transition',
    'Glare Hover', 'Logo Loop', 'Target Cursor', 'Laser Flow', 'Ghost Cursor', 'Gradual Blur',
    'Click Spark', 'Magnet', 'Strands', 'Sticker Peel', 'Pixel Trail', 'Cubes', 'Metallic Paint',
    'Noise', 'Shape Blur', 'Crosshair', 'Image Trail', 'Ribbons', 'Splash Cursor', 'Meta Balls',
    'Blob Cursor', 'Star Border',
  ],
  components: [
    'Holo Card', 'Circular Carousel', 'Flex Carousel', 'Infinite Spiral', 'Depth Carousel',
    'Morph Slider', 'Drift Wall', 'Accordion Gallery', 'Specular Button', 'Option Wheel',
    'Curved Input', 'Line Sidebar', 'Animated List', 'Scroll Stack', 'Bubble Menu', 'Magic Bento',
    'Circular Gallery', 'Reflective Card', 'Card Nav', 'Stack', 'Fluid Glass', 'Pill Nav',
    'Tilted Card', 'Masonry', 'Glass Surface', 'Dome Gallery', 'Chroma Grid', 'Folder',
    'Staggered Menu', 'Model Viewer', 'Lanyard', 'Profile Card', 'Dock', 'Gooey Nav', 'Pixel Card',
    'Carousel', 'Spotlight Card', 'Border Glow', 'Flying Posters', 'Card Swap', 'Glass Icons',
    'Decay Card', 'Flowing Menu', 'Elastic Slider', 'Counter', 'Infinite Menu', 'Stepper',
    'Bounce Cards',
  ],
  micro: [
    'Shredder', 'Paper Crumple', 'Tear Ticket', 'Flip Card', 'Branched Menu', 'Folder Float',
    'Refine Frame', 'Thought Line', 'Voice Pill', 'Slosh Gauge', 'Prompt Bar', 'Swipe Toast',
    'Sling Button', 'Bell Toggle', 'Call Chip', 'Status Mark', 'Glide Select', 'Swipe Row',
    'Jelly Radio', 'Comet Dial', 'Wake Slider', 'Code Slots', 'Dodge Field', 'Lattice Loader',
    'Scrub Field', 'Fuse Button', 'Warm Tooltip', 'Slide Commit', 'Rubber Segment', 'Pulse Heart',
    'Spring Check', 'Peek Rating', 'Hold Button', 'Squish Switch',
  ],
  backgrounds: [
    'Heatwave', 'Line Spiral', 'Neon Glyphs', 'Holo Mosaic', 'Gradient ASCII', 'Flux Lines',
    'Pattern Waves', 'Micro Slats', 'Shape Waves', 'Aero Shards', 'Ghost Fibers', 'CRT Warp',
    'Molten Metal', 'Gradient Waves', 'Web Threads', 'Topography', 'Light Tunnel', 'Sliced Waves',
    'Acid Squares', 'Scanner', 'Ferrofluid', 'Lightfall', 'Liquid Ether', 'Prism', 'Dark Veil',
    'Light Pillar', 'Antigravity', 'Silk', 'Floating Lines', 'Side Rays', 'Light Rays',
    'Pixel Blast', 'Color Bends', 'Line Waves', 'Radar', 'Soft Aurora', 'Magic Rings', 'Aurora',
    'Plasma', 'Plasma Wave', 'Particles', 'Gradient Blinds', 'Grainient', 'Grid Scan', 'Beams',
    'Pixel Snow', 'Lightning', 'Prismatic Burst', 'Galaxy', 'Dither', 'Faulty Terminal',
    'Ripple Grid', 'Dot Field', 'Dot Grid', 'Threads', 'Hyperspeed', 'Iridescence', 'Waves',
    'Magnet Lines', 'Grid Distortion', 'Ballpit', 'Orb', 'Letter Glitch', 'Grid Motion',
    'Shape Grid', 'Liquid Chrome', 'Balatro',
  ],
};

export const slugify = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const pascal = (name: string) => name.replace(/[^a-zA-Z0-9]+/g, '');

const CATEGORY_BLURB: Record<CategorySlug, string> = {
  'text-animations': 'A text animation for headlines that should not sit still.',
  animations: 'An animation component for movement with intent.',
  components: 'A UI component you would otherwise build from scratch.',
  micro: 'A micro interaction with an outsized amount of feel.',
  backgrounds: 'An animated background you can drop behind any section.',
};

export const COMPONENTS: Component[] = CATEGORIES.flatMap(({ slug, label }) =>
  NAMES[slug].map((name) => {
    const componentSlug = slugify(name);
    return {
      name,
      slug: componentSlug,
      category: slug,
      categoryLabel: label,
      description: CATEGORY_BLURB[slug],
      install: `npx shadcn@latest add @react-bits/${pascal(name)}-TS-TW`,
    };
  }),
);

export const TOTAL = COMPONENTS.length;

// Lookups are built once; pages call them on every render.
const BY_KEY = new Map(COMPONENTS.map((c) => [`${c.category}/${c.slug}`, c]));
const BY_CATEGORY = new Map(CATEGORIES.map((c) => [c.slug, COMPONENTS.filter((x) => x.category === c.slug)]));

export const getComponent = (category: string, slug: string) => BY_KEY.get(`${category}/${slug}`);

export const getByCategory = (category: string): Component[] => BY_CATEGORY.get(category as CategorySlug) ?? [];

export const neighbours = (component: Component) => {
  const list = getByCategory(component.category);
  const i = list.findIndex((c) => c.slug === component.slug);
  return {
    prev: list[(i - 1 + list.length) % list.length],
    next: list[(i + 1) % list.length],
  };
};

export const DEMO_COPY: Record<string, string> = {
  aurora: 'A silky gradient flow, tuned with amplitude, blend and speed.',
  'micro-slats': 'Rows of slats sliding on a loop, fading out at the edges.',
  'electric-logo': 'A neon outline that buzzes like a sign that just came on.',
  'tech-text': 'Type with measurement marks, drawn like a spec sheet.',
  'circular-carousel': 'A rotating gallery where the cards lean into the curve.',
  'hold-button': 'A button that only fires when you hold it down.',
  'spotlight-card': 'A card that lights up where your pointer lands.',
  topography: 'Contour lines drifting like a living topo map.',
};
