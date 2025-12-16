import ProductCard from "./ProductCard";

function ProductGrid({ onAddToCart, onBuyNow, products, onViewDetails }) {
  return (
    <main className="content">
      <h2 className="section-title">Top picks for you</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => onAddToCart(product)}
            onBuyNow={onBuyNow}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </main>
  );
}

export default ProductGrid;
