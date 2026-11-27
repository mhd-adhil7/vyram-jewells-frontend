import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProductCatalog } from '../context/ProductCatalogContext';
import { collectionImages, getPurchaseCategories } from '../data/catalog';

const CollectionsPage = () => {
  const { products } = useProductCatalog();

  const categories = useMemo(() => getPurchaseCategories(products), [products]);

  return (
    <section className="collections-section" style={{ padding: '80px 5%' }}>
      <div className="section-title">
        <h2>COLLECTIONS</h2>
        <div className="title-line">
          <span></span>
        </div>
      </div>

      <div className="collections-grid">
        {categories.map((cat) => {
          return (
            <Link
              key={cat.slug}
              to={`/collections/${cat.slug}`}
              className="collection-item reveal-on-scroll page-transition-link"
              style={{ textDecoration: 'none' }}
            >
              <div className="circle-outline">
                <img
                  src={collectionImages[cat.slug] || `/assets/cat-${cat.slug}.png`}
                  alt={cat.label}
                  onError={(e) => {
                    e.target.src = '/assets/product-default.png';
                  }}
                />
              </div>
              <h3>{cat.label.toUpperCase()}</h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default CollectionsPage;
