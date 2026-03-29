import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { useState } from "react";

const SHOP_LINKS = [
  "New Arrivals",
  "Best Sellers",
  "Furniture",
  "Lighting",
  "Accessories",
  "Sale",
];
const ABOUT_LINKS = ["Our Story", "Sustainability", "Careers", "Press"];
const SUPPORT_LINKS = [
  "FAQ",
  "Shipping & Returns",
  "Contact Us",
  "Track Order",
];

function FooterLink({ label }: { label: string }) {
  return (
    <li>
      <button
        type="button"
        className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0"
      >
        {label}
      </button>
    </li>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();
  const hostname = window.location.hostname;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="bg-charcoal text-white/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <span className="font-serif text-2xl font-medium tracking-[0.15em] uppercase text-white">
                My Store
              </span>
              <p className="text-xs tracking-[0.25em] uppercase text-white/50 mt-1">
                Curated Goods
              </p>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs mb-6">
              We source beautiful, enduring objects from independent makers
              around the world — things that improve with age and tell a story.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                aria-label="Instagram"
                className="p-2 rounded-sm border border-white/20 text-white/60 hover:text-white hover:border-white/60 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Facebook"
                className="p-2 rounded-sm border border-white/20 text-white/60 hover:text-white hover:border-white/60 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Twitter/X"
                className="p-2 rounded-sm border border-white/20 text-white/60 hover:text-white hover:border-white/60 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-white font-semibold mb-5">
              Shop
            </h4>
            <ul className="space-y-3">
              {SHOP_LINKS.map((link) => (
                <FooterLink key={link} label={link} />
              ))}
            </ul>
          </div>

          {/* About + Support */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-white font-semibold mb-5">
              About
            </h4>
            <ul className="space-y-3">
              {ABOUT_LINKS.map((link) => (
                <FooterLink key={link} label={link} />
              ))}
            </ul>
            <h4 className="text-xs tracking-[0.25em] uppercase text-white font-semibold mt-8 mb-5">
              Support
            </h4>
            <ul className="space-y-3">
              {SUPPORT_LINKS.map((link) => (
                <FooterLink key={link} label={link} />
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-white font-semibold mb-5">
              Newsletter
            </h4>
            <p className="text-sm text-white/60 mb-5 leading-relaxed">
              Join our community for new arrivals, inspiration, and members-only
              offers.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-ocid="footer.newsletter.input"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm rounded-sm focus-visible:ring-teal"
              />
              <Button
                type="submit"
                data-ocid="footer.newsletter.submit_button"
                className="w-full bg-teal hover:bg-teal-dark text-white text-xs tracking-[0.18em] uppercase rounded-sm h-10"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-white/40">
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
