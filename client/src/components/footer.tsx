import { Link } from "wouter";
import { SiInstagram } from "react-icons/si";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Sunday</h3>
            <p className="text-sm text-muted-foreground">
              Curated resale marketplace for unique finds and quality pre-owned items.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-instagram"
              >
                <SiInstagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Shop</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/products">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-all-products">
                  All Products
                </span>
              </Link>
              <Link href="/products?category=clothing">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-clothing">
                  Clothing
                </span>
              </Link>
              <Link href="/products?category=accessories">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-accessories">
                  Accessories
                </span>
              </Link>
              <Link href="/products?category=electronics">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-electronics">
                  Electronics
                </span>
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Support</h4>
            <nav className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Shipping Info</span>
              <span className="text-sm text-muted-foreground">Returns</span>
              <span className="text-sm text-muted-foreground">FAQ</span>
              <span className="text-sm text-muted-foreground">Contact Us</span>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>hello@sundayshop.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>123 Market St, City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Sunday. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Privacy Policy</span>
              <span className="text-sm text-muted-foreground">Terms of Service</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
