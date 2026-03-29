import { Search, ShoppingBag, User } from "lucide-react";

const NAV_LINKS = [
  { label: "Shop All", href: "#products" },
  { label: "New Arrivals", href: "#products" },
  { label: "Furniture", href: "#categories" },
  { label: "Lighting", href: "#categories" },
  { label: "Accessories", href: "#categories" },
  { label: "Journal", href: "#products" },
  { label: "Sale", href: "#products", accent: true },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-ivory border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col leading-none min-w-[100px]">
          <span className="font-serif text-2xl font-700 tracking-[0.15em] uppercase text-foreground">
            My Store
          </span>
          <span className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground mt-0.5">
            Curated Goods
          </span>
        </div>

        {/* Nav links – hidden on small screens */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-ocid={`nav.${link.label.toLowerCase().replace(/ /g, "_")}.link`}
              className={`text-xs tracking-widest uppercase font-medium transition-colors hover:text-teal ${
                link.accent
                  ? "text-teal font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Search"
            data-ocid="nav.search_input"
            className="p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Account"
            data-ocid="nav.account.button"
            className="p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors"
          >
            <User className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Cart"
            data-ocid="nav.cart.button"
            className="relative p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-teal text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
