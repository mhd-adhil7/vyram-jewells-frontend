import keralaBridalImg from '../../assets/bridal/Kerala bridal.jpg';
import antiqueBrideImg from '../../assets/bridal/Antique bride.jpg';
import trendingImg from '../../assets/bridal/Trending.jpg';
import budgetFriendlyImg from '../../assets/bridal/Budget friendly.jpg';
import premiumSetsImg from '../../assets/bridal/Premium sets.jpg';
import banglesImg from '../../assets/bangles.jpg';
import earingImg from '../../assets/earing.jpg';
import haramImg from '../../assets/haram.jpg';
import bridalHeroImg from '../../assets/bridal-hero.jpg';
import necklacesImg from '../../assets/Necklaces.jpg';
import hairAccessoriesImg from '../../assets/Hair accessories.jpg';
import ringsImg from '../../assets/Rings.jpg';
import hipChainsImg from '../../assets/Hip chain.jpg';
import vyramHeroImg from '../../assets/vyramheroimgae.jpeg';

export const defaultProductImage = '/assets/product-default.png';

export const getProductImage = (category) => {
  switch (category) {
    case 'necklaces': return '/assets/cat-necklaces.png';
    case 'earrings': return '/assets/cat-earrings.png';
    case 'bangles': return '/assets/cat-bangles.png';
    case 'temple': return '/assets/cat-temple.png';
    case 'bridal': return '/assets/bridal-default.png';
    default: return defaultProductImage;
  }
};

const rawProducts = [
  { id: 'kundan-choker', name: 'Kundan Choker', price: 1250, category: 'necklaces', image: defaultProductImage },
  { id: 'temple-work-drops', name: 'Temple Work Drops', price: 450, category: 'earrings', image: defaultProductImage },
  {
    id: 'classic-gold-bangles',
    name: 'Classic Gold Bangles',
    price: 1800,
    category: 'bangles',
    image: defaultProductImage
  },
  { id: 'polki-necklace-set', name: 'Polki Necklace Set', price: 2100, category: 'bridal', image: defaultProductImage },
  {
    id: 'diamond-solitaire-ring',
    name: 'Diamond Solitaire Ring',
    price: 3500,
    category: 'rings',
    image: defaultProductImage
  },
  { id: 'kemp-stone-earrings', name: 'Kemp Stone Earrings', price: 320, category: 'earrings', image: defaultProductImage },
  {
    id: 'elegance-gold-chain',
    name: 'Elegance Gold Chain',
    price: 850,
    category: 'necklaces',
    image: defaultProductImage
  },
  { id: 'meenakari-jhumkas', name: 'Meenakari Jhumkas', price: 280, category: 'earrings', image: defaultProductImage },
  {
    id: 'antique-gold-choker',
    name: 'Antique Gold Choker',
    price: 3250,
    category: 'bridal',
    image: defaultProductImage
  },
  { id: 'diamond-wedding-set', name: 'Diamond Wedding Set', price: 8450, category: 'bridal', image: defaultProductImage },
  { id: 'kundan-bridal-haar', name: 'Kundan Bridal Haar', price: 4800, category: 'bridal', image: defaultProductImage },
  {
    id: 'polki-heavy-mathapatti',
    name: 'Polki Heavy Mathapatti',
    price: 1100,
    category: 'bridal',
    image: defaultProductImage
  },
  {
    id: 'ruby-temple-necklace',
    name: 'Ruby Temple Necklace',
    price: 2500,
    category: 'temple',
    image: defaultProductImage
  },
  {
    id: 'heavy-bridal-bangles',
    name: 'Heavy Bridal Bangles',
    price: 3900,
    category: 'bridal',
    image: defaultProductImage
  },
  {
    id: 'emerald-drop-earrings',
    name: 'Emerald Drop Earrings',
    price: 850,
    category: 'earrings',
    image: defaultProductImage
  },
  {
    id: 'diamond-drop-earrings',
    name: 'Diamond Drop Earrings',
    price: 1850,
    category: 'earrings',
    image: defaultProductImage
  },
  { id: 'classic-gold-choker', name: 'Classic Gold Choker', price: 2400, category: 'necklaces', image: defaultProductImage },
  {
    id: 'antique-temple-bangles',
    name: 'Antique Temple Bangles',
    price: 3100,
    category: 'temple',
    image: defaultProductImage
  },
  { id: 'pearl-statement-ring', name: 'Pearl Statement Ring', price: 650, category: 'rings', image: defaultProductImage },
  { id: 'rose-gold-bracelet', name: 'Rose Gold Bracelet', price: 890, category: 'bangles', image: defaultProductImage },
  {
    id: 'diamond-tennis-necklace',
    name: 'Diamond Tennis Necklace',
    price: 4200,
    category: 'necklaces',
    image: defaultProductImage
  },
  {
    id: 'kundan-bridal-set-mathapatti',
    name: 'Kundan Bridal Set Mathapatti',
    price: 1350,
    category: 'bridal',
    image: defaultProductImage
  },
  { id: 'palakka-mala', name: 'Palakka Mala', price: 1450, category: 'bridal', image: defaultProductImage },
  {
    id: 'kasavu-inspired-bangles',
    name: 'Kasavu Inspired Bangles',
    price: 850,
    category: 'bangles',
    image: defaultProductImage
  },
  { id: 'nagapada-thali', name: 'Nagapada Thali', price: 2100, category: 'bridal', image: defaultProductImage },
  { id: 'manga-mala-set', name: 'Manga Mala Set', price: 2800, category: 'bridal', image: defaultProductImage },
  {
    id: 'lakshmi-motif-choker',
    name: 'Lakshmi Motif Choker',
    price: 2250,
    category: 'temple',
    image: defaultProductImage
  },
  {
    id: 'intricate-temple-bangles',
    name: 'Intricate Temple Bangles',
    price: 1350,
    category: 'temple',
    image: defaultProductImage
  },
  { id: 'peacock-design-vanki', name: 'Peacock Design Vanki', price: 4100, category: 'temple', image: defaultProductImage },
  { id: 'divine-jhumkas', name: 'Divine Jhumkas', price: 950, category: 'earrings', image: defaultProductImage },
  {
    id: 'heritage-gold-choker',
    name: 'Heritage Gold Choker',
    price: 3400,
    category: 'bridal',
    image: defaultProductImage
  },
  { id: 'heavy-antique-haar', name: 'Heavy Antique Haar', price: 5100, category: 'bridal', image: defaultProductImage },
  { id: 'bridal-maang-tikka', name: 'Bridal Maang Tikka', price: 850, category: 'bridal', image: defaultProductImage },
  { id: 'statement-gold-kada', name: 'Statement Gold Kada', price: 2300, category: 'bangles', image: defaultProductImage },
  {
    id: 'diamond-solitaire-set',
    name: 'Diamond Solitaire Set',
    price: 12500,
    category: 'bridal',
    image: defaultProductImage
  },
  {
    id: 'eternity-diamond-bangles',
    name: 'Eternity Diamond Bangles',
    price: 8200,
    category: 'bangles',
    image: defaultProductImage
  },
  { id: 'brilliant-cut-drops', name: 'Brilliant Cut Drops', price: 3800, category: 'earrings', image: defaultProductImage },
  {
    id: 'platinum-diamond-ring',
    name: 'Platinum & Diamond Ring',
    price: 5400,
    category: 'rings',
    image: defaultProductImage
  }
];

export const products = rawProducts.map(p => ({
  ...p,
  image: p.image === '/assets/vyram-cover.jpg' ? getProductImage(p.category) : getProductImage(p.category)
}));

export const productsById = Object.fromEntries(products.map((product) => [product.id, product]));

export const categoryLabels = {
  all: 'All',
  necklaces: 'Necklaces',
  haram: 'Haram',
  earrings: 'Earrings',
  'ear-accessories': 'Ear Accessories',
  tikkas: 'Tikkas',
  'nose-pins': 'Nose Pins',
  bangles: 'Bangles',
  'hip-chains': 'Hip Chains',
  rings: 'Rings',
  'hair-accessories': 'Hair Accessories',
  anklets: 'Anklets',
  bridal: 'Bridal Sets'
};

export const collectionFilters = Object.keys(categoryLabels);

/** Category slugs belonging exclusively to Rental Bridal Collections. */
export const RENTAL_CATEGORY_SLUGS = ['bangles', 'tikkas', 'hip-chains'];

/** Normalizes a category label or slug into a lowercase hyphenated slug. */
export const normalizeCategorySlug = (value) =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

/** Returns true if the given category name or slug belongs exclusively to rental bridal collections. */
export const isRentalCategorySlug = (value) =>
  RENTAL_CATEGORY_SLUGS.includes(normalizeCategorySlug(value));

/** Extracts unique purchase-only categories from catalog products. */
export const getPurchaseCategories = (catalogProducts) => {
  const unique = [];
  const seen = new Set();

  (catalogProducts || []).forEach((product) => {
    if (!product?.category) return;
    const cat = product.category.trim();
    const slug = product.categorySlug || normalizeCategorySlug(cat);
    if (isRentalCategorySlug(slug) || isRentalCategorySlug(cat)) return;

    const lower = cat.toLowerCase();
    if (!seen.has(lower)) {
      seen.add(lower);
      unique.push({ slug, label: cat });
    }
  });

  return unique;
};

export const collectionImages = {
  'necklaces': necklacesImg,
  'bangles': banglesImg,
  'hair-accessories': hairAccessoriesImg,
  'haram': haramImg,
  'earrings': earingImg,
  'rings': ringsImg,
  'tikkas': bridalHeroImg,
  'hip-chains': hipChainsImg,
  'bridal': vyramHeroImg,
  'bridal-sets': vyramHeroImg
};

/** Categories displayed under Rental Bridal Collections (bridal sets + rental-only categories). */
export const rentalBridalCategories = [
  { name: 'Kerala Bridal Collection', image: keralaBridalImg, slug: 'kerala' },
  { name: 'Antique Bridal Collection', image: antiqueBrideImg, slug: 'antique' },
  { name: 'Trending Bridal Collection', image: trendingImg, slug: 'trending' },
  { name: 'Budget Friendly Collection', image: budgetFriendlyImg, slug: 'budget' },
  { name: 'Premium Sets Collection', image: premiumSetsImg, slug: 'premium' },
  { name: 'Bangles', image: banglesImg, slug: 'bangles' },
  { name: 'Tikkas', image: bridalHeroImg, slug: 'tikkas' },
  { name: 'Hip Chains', image: hipChainsImg, slug: 'hip-chains' }
];

/** Route details and filter configuration for Rental Bridal Collections pages. */
export const bridalCollectionDetails = {
  'kerala': {
    name: 'Kerala Bridal Collection',
    image: keralaBridalImg,
    description: 'Traditional Kerala bridal jewellery, featuring classic motifs and timeless designs.'
  },
  'antique': {
    name: 'Antique Bridal Collection',
    image: antiqueBrideImg,
    description: 'Heritage-inspired antique bridal sets crafted with exquisite detailing.'
  },
  'trending': {
    name: 'Trending Bridal Collection',
    image: trendingImg,
    description: 'Modern, high-fashion bridal designs currently in trend.'
  },
  'budget': {
    name: 'Budget Friendly Collection',
    image: budgetFriendlyImg,
    description: 'Affordable yet stunning bridal jewellery sets for your special day.'
  },
  'premium': {
    name: 'Premium Sets Collection',
    image: premiumSetsImg,
    description: 'Exclusive and luxurious premium bridal sets for an opulent look.'
  },
  'bangles': {
    name: 'Bangles',
    image: banglesImg,
    description: 'Intricately designed bangles to grace your wrists.',
    filterMode: 'category',
    categorySlug: 'bangles'
  },
  'tikkas': {
    name: 'Tikkas',
    image: bridalHeroImg,
    description: 'Complete your traditional attire with our gorgeous maang tikkas.',
    filterMode: 'category',
    categorySlug: 'tikkas'
  },
  'hip-chains': {
    name: 'Hip Chains',
    image: hipChainsImg,
    description: 'Stunning hip chains to complete your bridal and ethnic look.',
    filterMode: 'category',
    categorySlug: 'hip-chains'
  }
};

export const homeCollectionItems = [
  'Necklaces',
  'Haram',
  'Earrings',
  'Ear Accessories',
  'Nose Pins',
  'Rings',
  'Hair Accessories',
  'Anklets',
  'Bridal Sets'
];

export const homeNewArrivalIds = ['kundan-choker', 'temple-work-drops', 'classic-gold-bangles', 'polki-necklace-set'];

export const collectionsPageProductIds = [
  'kundan-choker',
  'temple-work-drops',
  'classic-gold-bangles',
  'polki-necklace-set',
  'diamond-solitaire-ring',
  'kemp-stone-earrings',
  'elegance-gold-chain',
  'meenakari-jhumkas'
];

export const bridalFavoriteIds = [
  'antique-gold-choker',
  'diamond-wedding-set',
  'kundan-bridal-haar',
  'polki-heavy-mathapatti',
  'ruby-temple-necklace',
  'heavy-bridal-bangles'
];

export const bridalCollections = [
  {
    slug: 'malayali-manga',
    title: 'Malayali Manga',
    image: keralaBridalImg,
    description: "Show only traditional Kerala bridal looks, Kerala saree styles, traditional gold jewellery, and authentic Kerala bridal photography."
  },
  {
    slug: 'premium-bridal-bloom',
    title: 'Premium Bridal Bloom',
    image: antiqueBrideImg,
    description: "Show only antique jewellery bridal looks, temple jewellery, heritage-inspired styling, traditional antique designs, and vintage luxury bridal photography."
  },
  {
    slug: 'bridal-vogue',
    title: 'Bridal Vogue',
    image: trendingImg,
    description: "Show only modern bridal looks, premium wedding jewellery, elegant bridal styling, and contemporary luxury bridal photography."
  }
];

export const cartRecommendedIds = [
  'classic-gold-bangles',
  'polki-necklace-set',
  'emerald-drop-earrings',
  'kundan-bridal-set-mathapatti'
];

export const wishlistDefaultIds = [];

export const wishlistRecommendedIds = [
  'pearl-statement-ring',
  'rose-gold-bracelet',
  'diamond-tennis-necklace',
  'kundan-bridal-set-mathapatti'
];

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);

export const formatINR = formatPrice;
