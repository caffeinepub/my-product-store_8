import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "motion/react";
import { useState } from "react";
import type { Product } from "../backend.d";
import { useGetAllProducts } from "../hooks/useQueries";
import ProductCard from "./ProductCard";

const SAMPLE_PRODUCTS: Product[] = [
  {
    name: "Linen Duvet Cover Set",
    description:
      "Breathable stonewashed linen in soft natural tones. Includes cover and two pillow shams.",
    price: BigInt(18900),
    imageUrl: "/assets/generated/product-bedding.dim_600x600.jpg",
  },
  {
    name: "Ceramic Bowl Collection",
    description:
      "Hand-thrown stoneware bowls with reactive glaze in warm earth tones. Set of four.",
    price: BigInt(9500),
    imageUrl: "/assets/generated/product-kitchenware.dim_600x600.jpg",
  },
  {
    name: "Botanical Art Print",
    description:
      "Museum-quality giclée print on 300gsm archival cotton paper. Available in three sizes.",
    price: BigInt(6500),
    imageUrl: "/assets/generated/product-art-print.dim_600x600.jpg",
  },
  {
    name: "Brass Table Lamp",
    description:
      "Handcrafted brushed brass base with linen drum shade. Warm 2700K light output.",
    price: BigInt(24500),
    imageUrl: "/assets/generated/product-lamp.dim_600x600.jpg",
  },
  {
    name: "Oak Side Table",
    description:
      "Solid white oak with dowel legs and a naturally oiled finish. Minimal and enduring.",
    price: BigInt(38000),
    imageUrl: "/assets/generated/product-side-table.dim_600x600.jpg",
  },
  {
    name: "Wool Throw Blanket",
    description:
      "100% New Zealand merino wool, woven in small batches. Extraordinarily soft.",
    price: BigInt(14800),
    imageUrl: "/assets/generated/product-throw-blanket.dim_600x600.jpg",
  },
];

function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      data-ocid="products.list"
    >
      {products.map((product, i) => (
        <motion.div
          key={product.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.5 }}
        >
          <ProductCard product={product} index={i} />
        </motion.div>
      ))}
    </div>
  );
}

function ProductSkeletons() {
  const skeletonKeys = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"];
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      data-ocid="products.loading_state"
    >
      {skeletonKeys.map((k) => (
        <div key={k} className="bg-card rounded-sm overflow-hidden shadow-card">
          <Skeleton className="aspect-square w-full" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-9 w-full mt-3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("all");
  const { data: backendProducts, isLoading } = useGetAllProducts();

  const products =
    backendProducts && backendProducts.length > 0
      ? backendProducts
      : SAMPLE_PRODUCTS;

  return (
    <section id="products" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-[0.08em] uppercase text-foreground mb-3">
            Our Curated Collection
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Each piece is selected for quality, craftsmanship, and timeless
            design.
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList
            className="mx-auto flex w-fit mb-10 bg-muted/50 p-1 rounded-sm"
            data-ocid="products.filter.tab"
          >
            <TabsTrigger
              value="all"
              data-ocid="products.all.tab"
              className="text-xs tracking-widest uppercase px-5"
            >
              All
            </TabsTrigger>
            <TabsTrigger
              value="new"
              data-ocid="products.new_arrivals.tab"
              className="text-xs tracking-widest uppercase px-5"
            >
              New Arrivals
            </TabsTrigger>
            <TabsTrigger
              value="best"
              data-ocid="products.best_sellers.tab"
              className="text-xs tracking-widest uppercase px-5"
            >
              Best Sellers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {isLoading ? (
              <ProductSkeletons />
            ) : (
              <ProductGrid products={products} />
            )}
          </TabsContent>
          <TabsContent value="new">
            <ProductGrid products={products.slice(0, 3)} />
          </TabsContent>
          <TabsContent value="best">
            <ProductGrid products={products.slice(3, 6)} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
