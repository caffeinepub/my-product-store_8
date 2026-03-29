import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import AdminPanel, {
  DEFAULT_CATEGORIES,
  DEFAULT_HERO,
  type CategoriesContent,
  type HeroContent,
} from "./components/AdminPanel";
import CategoryStrip from "./components/CategoryStrip";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProductsSection from "./components/ProductsSection";

function loadHero(): HeroContent {
  try {
    const raw = localStorage.getItem("hero_content");
    return raw ? JSON.parse(raw) : DEFAULT_HERO;
  } catch {
    return DEFAULT_HERO;
  }
}

function loadCategories(): CategoriesContent {
  try {
    const raw = localStorage.getItem("categories_content");
    return raw ? JSON.parse(raw) : DEFAULT_CATEGORIES;
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

export default function App() {
  const [hero, setHero] = useState<HeroContent>(loadHero);
  const [categories, setCategories] =
    useState<CategoriesContent>(loadCategories);

  function handleHeroSave(h: HeroContent) {
    setHero(h);
    localStorage.setItem("hero_content", JSON.stringify(h));
  }

  function handleCategoriesSave(c: CategoriesContent) {
    setCategories(c);
    localStorage.setItem("categories_content", JSON.stringify(c));
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <Hero content={hero} />
        <ProductsSection />
        <CategoryStrip labels={categories.labels} />
      </main>
      <Footer />
      <AdminPanel
        hero={hero}
        categories={categories}
        onHeroSave={handleHeroSave}
        onCategoriesSave={handleCategoriesSave}
      />
      <Toaster />
    </div>
  );
}
