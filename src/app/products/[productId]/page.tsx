import AddToCartButton from "@/app/components/AddToCart";
import { ProductsService } from "@/app/services/products-service";

export async function generateMetadata({ params }: any) {
  const product = await ProductsService.getProductById(params.productId);
  return { title: product.title || "Product Details" };
}

export default async function ProductDetails({ params }: any) {
  const product = await ProductsService.getProductById(params.productId);
  return (
    <div className="d-flex py-4 text-center">
        <div className="img-card-top">
         <img src={product.image} width={200} alt={product.title} />
        </div>
     <div className="card card-body"> 
        <h3>{product.title}</h3>
        <h6 style={{ color: "red" }}>Rs: {product.price}</h6>
        <p>{product.description}</p>
        <AddToCartButton product={product}/>
     </div>
    </div>
  );
}
