import ProductCard from "../components/product-card/Productcard";
import { ProductsService } from "../services/products-service";

export default async function ProductList() {
  const products = await ProductsService.getProducts();

  return (
    <div>
      <div className="product-list mt-3" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px'
      }}>
        {products.map((p: any) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
