import { useState, useMemo, useCallback } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { useProductCatalog } from '../context/ProductCatalogContext';
import { categoryLabels, isRentalCategorySlug, normalizeCategorySlug } from '../data/catalog';
import necklacesImg from '../../assets/Necklaces.jpg';
import banglesImg from '../../assets/bangles.jpg';
import earringsImg from '../../assets/earing.jpg';
import hairAccessoriesImg from '../../assets/Hair accessories.jpg';
import haramImg from '../../assets/haram.jpg';
import hipChainsImg from '../../assets/Hip chain.jpg';
import ringsImg from '../../assets/Rings.jpg';
import tikkasImg from '../../assets/bridal-hero.jpg';
import bridalSetsImg from '../../assets/vyramheroimgae.jpeg';

const heroImages = {
  'necklaces': necklacesImg,
  'bangles': banglesImg,
  'earrings': earringsImg,
  'hair-accessories': hairAccessoriesImg,
  'haram': haramImg,
  'hip-chains': hipChainsImg,
  'rings': ringsImg,
  'tikkas': tikkasImg,
  'bridal-sets': bridalSetsImg,
  'bridal': bridalSetsImg
};

const normalizeCategory = (value) =>
  String(value || "")
    .trim()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .toLowerCase();

const categoryDescriptions = {
  'necklaces': 'Explore our exquisite handcrafted necklaces designed for timeless beauty.',
  'haram': 'Explore our traditional haram collections crafted with ultimate precision.',
  'earrings': 'Discover beautiful gold, diamond, and kundan earrings.',
  'ear-accessories': 'Enhance your look with elegant ear accessories.',
  'tikkas': 'Complete your traditional attire with our gorgeous maang tikkas.',
  'nose-pins': 'Sleek, beautiful, and delicate nose pins for every occasion.',
  'bangles': 'Intricately designed bangles to grace your wrists.',
  'hip-chains': 'Stunning hip chains to complete your bridal and ethnic look.',
  'rings': 'Elegant rings celebrating timeless design and shine.',
  'hair-accessories': 'Premium hair accessories for bridal and festive styles.',
  'anklets': 'Traditional and modern anklets to beautify your steps.',
  'bridal-sets': 'Celebrate your special day with our featured bridal collections.'
};

const CategoryPage = () => {
  const { products, isLoading, error, fetchProducts } = useProductCatalog();
  const { categorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCollection = searchParams.get('collection') || 'all';

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const openQuickView = useCallback((product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  }, []);

  const closeQuickView = useCallback(() => {
    setIsQuickViewOpen(false);
  }, []);

  const isRentalSlug = isRentalCategorySlug(categorySlug);

  const isCategoryValid = useMemo(() => {
    if (isLoading) return true;
    if (isRentalSlug) return false;
    const lowerSlug = categorySlug.toLowerCase();
    const standardKeys = Object.keys(categoryLabels)
      .filter((k) => !isRentalCategorySlug(k))
      .map((k) => k.toLowerCase());
    return (
      standardKeys.includes(lowerSlug) ||
      products.some(
        (p) =>
          !isRentalCategorySlug(p.category) &&
          normalizeCategory(p.category) === normalizeCategory(categorySlug)
      )
    );
  }, [products, categorySlug, isLoading, isRentalSlug]);

  const categoryLabel = useMemo(() => {
    const matchedProduct = products.find((p) => normalizeCategory(p.category) === normalizeCategory(categorySlug));
    if (matchedProduct) {
      return matchedProduct.category;
    }
    return categorySlug
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }, [products, categorySlug]);

  const categoryDescription = useMemo(() => {
    return (
      categoryDescriptions[categorySlug] ||
      `Explore our exquisite collection of ${categoryLabel} crafted with precision and elegance.`
    );
  }, [categorySlug, categoryLabel]);

  const categoryProducts = useMemo(() => {
    if (isRentalSlug) return [];
    return products.filter(
      (product) =>
        !isRentalCategorySlug(product.category) &&
        normalizeCategory(product.category) === normalizeCategory(categorySlug)
    );
  }, [products, categorySlug, isRentalSlug]);

  const isBridalSlug = categorySlug === 'bridal' || categorySlug === 'bridal-sets';

  const filteredProducts = useMemo(() => {
    if (!isBridalSlug) return categoryProducts;
    if (selectedCollection === 'all') return categoryProducts;

    const collectionMapping = {
      'malayali-manga': 'Malayali Manga',
      'premium-bridal-bloom': 'Premium Bridal Bloom',
      'bridal-vogue': 'Bridal Vogue'
    };

    const targetCollection = collectionMapping[selectedCollection] || '';
    if (!targetCollection) return categoryProducts;

    return categoryProducts.filter((p) => {
      const prodCol = p.collection ? p.collection.trim().replace(/\s+/g, ' ').toLowerCase() : '';
      const targetCol = targetCollection.trim().replace(/\s+/g, ' ').toLowerCase();
      return prodCol === targetCol;
    });
  }, [categoryProducts, isBridalSlug, selectedCollection]);

  if (isRentalSlug) {
    return <Navigate to={`/bridal/${normalizeCategorySlug(categorySlug)}`} replace />;
  }

  if (!isLoading && !isCategoryValid) {
    return <Navigate to="/collections" replace />;
  }

  let pageContent;
  if (isLoading) {
    pageContent = (
      <div className="empty-wishlist-state reveal-on-scroll" style={{ margin: '40px auto', maxWidth: '600px', textAlign: 'center' }}>
        <div className="empty-wishlist-icon">
          <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: '3rem', color: 'var(--color-primary-light)' }}></i>
        </div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', color: 'var(--color-primary-dark)', marginBottom: '15px' }}>Loading Collection</h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'var(--color-text-sub)' }}>
          Loading our exquisite collection for you...
        </p>
      </div>
    );
  } else if (error) {
    pageContent = (
      <div className="empty-wishlist-state reveal-on-scroll" style={{ margin: '40px auto', maxWidth: '600px', textAlign: 'center' }}>
        <div className="empty-wishlist-icon">
          <i className="fa-solid fa-circle-exclamation" style={{ fontSize: '3rem', color: 'var(--color-primary-light)' }}></i>
        </div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', color: 'var(--color-primary-dark)', marginBottom: '15px' }}>Connection Error</h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'var(--color-text-sub)', marginBottom: '35px' }}>
          We were unable to load the collection. Please check your connection and try again.
        </p>
        <button onClick={() => fetchProducts(true)} className="btn btn-primary explore-btn" style={{ cursor: 'pointer', border: 'none' }}>
          Retry Connection
        </button>
      </div>
    );
  } else if (filteredProducts.length > 0) {
    pageContent = (
      <div className="product-grid">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            showQuickView
            onQuickView={openQuickView}
            className="reveal-on-scroll"
            style={{ transitionDelay: `${(index % 4) * 0.1 + 0.1}s` }}
          />
        ))}
      </div>
    );
  } else {
    pageContent = (
      <div className="empty-wishlist-state reveal-on-scroll" style={{ margin: '40px auto', maxWidth: '600px' }}>
        <div className="empty-wishlist-icon">
          <i className="fa-regular fa-gem" style={{ fontSize: '3rem', color: 'var(--color-primary-light)' }}></i>
        </div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', color: 'var(--color-primary-dark)', marginBottom: '15px' }}>Coming Soon</h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'var(--color-text-sub)', marginBottom: '35px' }}>
          We&apos;re preparing an exclusive collection for this category. New arrivals will be available soon.
        </p>
        <Link to="/collections" className="btn btn-primary explore-btn page-transition-link">
          Back to Collections
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="collections-hero">
        <div className="collections-hero-content reveal-on-scroll">
          <div className="wishlist-breadcrumb" style={{ marginBottom: '15px' }}>
            <Link to="/">Home</Link> <span>/</span> <Link to="/collections">Collections</Link> <span>/</span> <span className="current-crumb">{categoryLabel}</span>
          </div>
          <h1>{categoryLabel}</h1>
          <p>{categoryDescription}</p>
        </div>
        <div className="collections-hero-image">
          <img
            src={heroImages[categorySlug.toLowerCase()] || `/assets/cat-${categorySlug}.png`}
            alt={categoryLabel}
            onError={(e) => {
              e.target.src = '/assets/product-default.png';
            }}
          />
        </div>
      </section>

      <section className="main-collections" style={{ padding: '60px 5%' }}>
        {isBridalSlug && (
          <div className="new-arrivals-filters" style={{ marginBottom: '40px', justifyContent: 'center' }}>
            {[
              { slug: 'all', name: 'All' },
              { slug: 'malayali-manga', name: 'Malayali Manga' },
              { slug: 'premium-bridal-bloom', name: 'Premium Bridal Bloom' },
              { slug: 'bridal-vogue', name: 'Bridal Vogue' }
            ].map((item) => (
              <button
                key={item.slug}
                className={`filter-pill ${selectedCollection === item.slug ? 'active' : ''}`}
                onClick={() => setSearchParams({ collection: item.slug })}
                style={{ cursor: 'pointer' }}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
        {pageContent}
      </section>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={closeQuickView}
      />
    </>
  );
};

export default CategoryPage;
