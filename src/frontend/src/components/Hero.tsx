import { motion } from "motion/react";
import type { HeroContent } from "./AdminPanel";

export default function Hero({ content }: { content: HeroContent }) {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      {/* Background image */}
      <img
        src="/assets/generated/hero-living-room.dim_1600x800.jpg"
        alt="Curated home interior"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-xs tracking-[0.35em] uppercase text-white/80 mb-4 font-sans">
            {content.tagline}
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-medium text-white leading-tight mb-5">
            {content.titleLine1}
            <br />
            {content.titleLine2}
          </h1>
          <p className="text-white/80 text-base md:text-lg mb-8 font-sans max-w-md mx-auto">
            {content.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#products"
              data-ocid="hero.shop_now.primary_button"
              className="px-8 py-3 bg-teal text-white text-xs tracking-[0.2em] uppercase font-semibold rounded-sm hover:bg-teal-dark transition-colors"
            >
              {content.primaryLabel}
            </a>
            <a
              href="#categories"
              data-ocid="hero.explore.secondary_button"
              className="px-8 py-3 border border-white text-white text-xs tracking-[0.2em] uppercase font-semibold rounded-sm hover:bg-white/10 transition-colors"
            >
              {content.secondaryLabel}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
