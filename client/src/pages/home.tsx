import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Shirt, Watch, Smartphone, Gift, Sparkles, TrendingUp } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductCard } from "@/components/product-card";
import type { Product, Category } from "@shared/schema";

const categoryIcons: Record<string, React.ReactNode> = {
  clothing: <Shirt className="h-6 w-6" />,
  accessories: <Watch className="h-6 w-6" />,
  electronics: <Smartphone className="h-6 w-6" />,
  home: <Gift className="h-6 w-6" />,
  default: <Sparkles className="h-6 w-6" />,
};

export default function HomePage() {
  const { data: featuredProducts, isLoading: loadingFeatured } = useQuery<Product[]>({
    queryKey: ["/api/products", { featured: true }],
  });

  const { data: categories, isLoading: loadingCategories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: newArrivals, isLoading: loadingNew } = useQuery<Product[]>({
    queryKey: ["/api/products", { limit: 4, sort: "newest" }],
  });

  return (
    <div className="min-h-screen">
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4" data-testid="text-hero-title">
            Welcome to <span className="text-primary">Sunday</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover unique pre-owned treasures and quality finds curated just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="gap-2" data-testid="button-shop-now">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/products?featured=true">
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-view-featured">
                <TrendingUp className="h-4 w-4" />
                View Featured
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Shop by Category</h2>
            <p className="text-muted-foreground mt-1">Browse our curated collections</p>
          </div>
        </div>

        {loadingCategories ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-lg" />
            ))}
          </div>
        ) : categories && categories.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link key={category.id} href={`/products?category=${category.slug}`}>
                <Card className="group hover-elevate active-elevate-2 cursor-pointer h-full" data-testid={`card-category-${category.slug}`}>
                  <CardContent className="p-6 flex flex-col items-center justify-center text-center h-32">
                    <div className="mb-3 text-primary">
                      {categoryIcons[category.slug] || categoryIcons.default}
                    </div>
                    <h3 className="font-medium">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Clothing", slug: "clothing", icon: <Shirt className="h-6 w-6" /> },
              { name: "Accessories", slug: "accessories", icon: <Watch className="h-6 w-6" /> },
              { name: "Electronics", slug: "electronics", icon: <Smartphone className="h-6 w-6" /> },
              { name: "Home & Living", slug: "home", icon: <Gift className="h-6 w-6" /> },
            ].map((category) => (
              <Link key={category.slug} href={`/products?category=${category.slug}`}>
                <Card className="group hover-elevate active-elevate-2 cursor-pointer h-full" data-testid={`card-category-${category.slug}`}>
                  <CardContent className="p-6 flex flex-col items-center justify-center text-center h-32">
                    <div className="mb-3 text-primary">{category.icon}</div>
                    <h3 className="font-medium">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2>
            <p className="text-muted-foreground mt-1">Handpicked favorites for you</p>
          </div>
          <Link href="/products?featured=true">
            <Button variant="ghost" className="gap-2" data-testid="button-view-all-featured">
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {loadingFeatured ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : featuredProducts && featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p>No featured products yet. Check back soon!</p>
          </div>
        )}
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">New Arrivals</h2>
            <p className="text-muted-foreground mt-1">Fresh additions to our collection</p>
          </div>
          <Link href="/products?sort=newest">
            <Button variant="ghost" className="gap-2" data-testid="button-view-all-new">
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {loadingNew ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : newArrivals && newArrivals.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p>No products yet. Check back soon!</p>
          </div>
        )}
      </section>

      <section className="container mx-auto px-4 py-16 border-t">
        <div className="flex items-center justify-center gap-3 mb-8">
          <SiInstagram className="h-6 w-6 text-primary" />
          <h2 className="text-2xl md:text-3xl font-bold">Follow us @Sunday</h2>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
          {[...Array(6)].map((_, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square bg-muted rounded-lg overflow-hidden group hover-elevate"
              data-testid={`link-instagram-post-${i}`}
            >
              <div className="w-full h-full flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                <SiInstagram className="h-8 w-8" />
              </div>
            </a>
          ))}
        </div>
        <div className="text-center mt-6">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline"
            data-testid="link-follow-instagram"
          >
            <SiInstagram className="h-4 w-4" />
            Follow @sundayshop
          </a>
        </div>
      </section>
    </div>
  );
}
