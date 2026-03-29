import type { Product } from "../backend.d";

const FALLBACK_IMAGES = [
  "/assets/generated/product-bedding.dim_600x600.jpg",
  "/assets/generated/product-kitchenware.dim_600x600.jpg",
  "/assets/generated/product-art-print.dim_600x600.jpg",
  "/assets/generated/product-lamp.dim_600x600.jpg",
  "/assets/generated/product-side-table.dim_600x600.jpg",
  "/assets/generated/product-throw-blanket.dim_600x600.jpg",
];

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const price = (Number(product.price) / 100).toFixed(2);
  const imageUrl =
    product.imageUrl || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];

  return (
    <div
      data-ocid={`products.item.${index + 1}`}
      className="bg-card rounded-sm shadow-card overflow-hidden group flex flex-col"
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-serif text-base font-medium text-foreground mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3 flex-1">
          {product.description}
        </p>
        <p className="text-base font-semibold text-foreground mb-4">${price}</p>
        <button
          type="button"
          data-ocid={`products.item.${index + 1}.button`}
          className="w-full border border-foreground text-foreground text-xs tracking-[0.18em] uppercase py-2.5 hover:bg-foreground hover:text-white transition-colors duration-200 rounded-sm font-medium"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
