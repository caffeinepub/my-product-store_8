import { motion } from "motion/react";

const CATEGORY_IMAGES = [
  "/assets/generated/category-bedding.dim_800x500.jpg",
  "/assets/generated/category-kitchenware.dim_800x500.jpg",
  "/assets/generated/category-art-prints.dim_800x500.jpg",
];

const CATEGORY_KEYS = ["bedding", "kitchenware", "art-prints"];

export default function CategoryStrip({
  labels,
}: {
  labels: [string, string, string];
}) {
  return (
    <section id="categories" className="py-20 px-6 bg-ivory-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-[0.08em] uppercase text-foreground">
            Explore Essentials
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {labels.map((label, i) => (
            <motion.a
              key={CATEGORY_KEYS[i]}
              href="#products"
              data-ocid={`categories.item.${i + 1}.link`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-sm block"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={CATEGORY_IMAGES[i]}
                  alt={label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-white/95 py-4 px-5 flex items-center justify-between">
                <span className="font-serif text-base font-medium text-foreground tracking-wide">
                  {label}
                </span>
                <span className="text-xs tracking-widest uppercase text-teal font-semibold">
                  Shop →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
