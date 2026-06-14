import { Product } from './Product'

//map (iterate) over the entire product catalog
//products grid needs loadCart because it is used later 
export function ProductsGrid({ products, loadCart }) {
  return (
    <div className="products-grid">
      {products.map((product) => {
        return (
          <Product
            key={product.id}
            product={product}
            loadCart={loadCart}
          />
        );
      })}
    </div>
  );
}