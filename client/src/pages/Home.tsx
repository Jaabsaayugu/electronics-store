import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ShoppingCart, User, Search, Package, Cpu, HardDrive, Zap } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { data: featuredProducts, isLoading: productsLoading } = trpc.products.featured.useQuery();
  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();

  const formatPrice = (cents: number) => {
    return `$${(cents / 100).toFixed(2)}`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/">
            <a className="flex items-center space-x-2">
              <Package className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">{APP_TITLE}</span>
            </a>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link href="/products">
              <a>
                <Button variant="ghost">
                  <Search className="h-4 w-4 mr-2" />
                  Browse Products
                </Button>
              </a>
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link href="/cart">
                  <a>
                    <Button variant="ghost" size="icon">
                      <ShoppingCart className="h-5 w-5" />
                    </Button>
                  </a>
                </Link>
                <Link href="/orders">
                  <a>
                    <Button variant="ghost">My Orders</Button>
                  </a>
                </Link>
                {user?.role === 'admin' && (
                  <Link href="/admin">
                    <a>
                      <Button variant="outline">Admin Panel</Button>
                    </a>
                  </Link>
                )}
                <Link href="/profile">
                  <a>
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5" />
                    </Button>
                  </a>
                </Link>
              </>
            ) : (
              <a href={getLoginUrl()}>
                <Button>Sign In</Button>
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl font-bold tracking-tight">
              Build Your Dream PC with Compatible Parts
            </h1>
            <p className="text-xl text-muted-foreground">
              Find the perfect components for your custom PC build. All parts tested for compatibility.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/products">
                <a>
                  <Button size="lg">
                    <Search className="h-5 w-5 mr-2" />
                    Browse All Products
                  </Button>
                </a>
              </Link>
              <Link href="/categories">
                <a>
                  <Button size="lg" variant="outline">View Categories</Button>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
          {categoriesLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-32 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories?.map((category) => (
                <Link key={category.id} href={`/category/${category.slug}`}>
                  <a>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                      <CardHeader className="text-center">
                        <div className="mx-auto mb-2">
                          {category.slug === 'processors' && <Cpu className="h-8 w-8 text-primary" />}
                          {category.slug === 'graphics-cards' && <Zap className="h-8 w-8 text-primary" />}
                          {category.slug === 'storage' && <HardDrive className="h-8 w-8 text-primary" />}
                          {!['processors', 'graphics-cards', 'storage'].includes(category.slug) && <Package className="h-8 w-8 text-primary" />}
                        </div>
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                      </CardHeader>
                    </Card>
                  </a>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-96 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts?.map((product) => (
                <Link key={product.id} href={`/product/${product.slug}`}>
                  <a>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                      <CardHeader className="p-0">
                        <div className="aspect-square relative overflow-hidden rounded-t-lg bg-muted">
                          <img 
                            src={product.imageUrl || '/placeholder.png'} 
                            alt={product.name}
                            className="object-cover w-full h-full"
                          />
                          {product.featured && (
                            <Badge className="absolute top-2 right-2">Featured</Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="flex-1 pt-4">
                        <CardTitle className="text-lg mb-2 line-clamp-2">{product.name}</CardTitle>
                        <CardDescription className="line-clamp-2">{product.description}</CardDescription>
                      </CardContent>
                      <CardFooter className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-primary">{formatPrice(product.price)}</span>
                        <Badge variant={product.stock > 0 ? "secondary" : "destructive"}>
                          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                        </Badge>
                      </CardFooter>
                    </Card>
                  </a>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/50 py-8 mt-auto">
        <div className="container text-center text-muted-foreground">
          <p>&copy; 2024 {APP_TITLE}. All rights reserved.</p>
          <p className="mt-2">Build your dream PC with confidence.</p>
        </div>
      </footer>
    </div>
  );
}
