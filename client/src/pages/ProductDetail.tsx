import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useParams, Link } from "wouter";
import { ShoppingCart, ArrowLeft, Package } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";

export default function ProductDetail() {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  const { data: product, isLoading } = trpc.products.getBySlug.useQuery({ slug: slug || "" });
  const addToCartMutation = trpc.cart.add.useMutation();

  const formatPrice = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to add items to cart");
      return;
    }

    if (!product) return;

    try {
      await addToCartMutation.mutateAsync({ productId: product.id, quantity: 1 });
      toast.success("Added to cart!");
    } catch (error: any) {
      toast.error(error.message || "Failed to add to cart");
    }
  };

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="animate-pulse">
          <div className="h-96 bg-muted rounded-lg mb-8" />
          <div className="h-8 bg-muted rounded w-3/4 mb-4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-16 text-center">
        <Package className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Product not found</h2>
        <Link href="/products">
          <a>
            <Button>Browse Products</Button>
          </a>
        </Link>
      </div>
    );
  }

  const specs = product.specs ? JSON.parse(product.specs) : {};
  const compatibility = product.compatibility ? JSON.parse(product.compatibility) : {};

  return (
    <div className="container py-8">
      <Link href="/products">
        <a>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Button>
        </a>
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img 
              src={product.imageUrl || '/placeholder.png'} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
            <p className="text-muted-foreground text-lg">{product.description}</p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold text-primary">{formatPrice(product.price)}</span>
            <Badge variant={product.stock > 0 ? "secondary" : "destructive"} className="text-base px-3 py-1">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </Badge>
          </div>

          <Button 
            size="lg" 
            className="w-full"
            disabled={product.stock === 0 || addToCartMutation.isPending}
            onClick={handleAddToCart}
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            Add to Cart
          </Button>

          {Object.keys(specs).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="space-y-2">
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b last:border-0">
                      <dt className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</dt>
                      <dd className="text-muted-foreground">{String(value)}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          )}

          {Object.keys(compatibility).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Compatibility</CardTitle>
                <CardDescription>Make sure these match your system requirements</CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="space-y-2">
                  {Object.entries(compatibility).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b last:border-0">
                      <dt className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</dt>
                      <dd className="text-muted-foreground">
                        {Array.isArray(value) ? value.join(', ') : String(value)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
