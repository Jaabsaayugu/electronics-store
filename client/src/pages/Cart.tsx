import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link, useLocation } from "wouter";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function Cart() {
  const [, setLocation] = useLocation();
  const [shippingAddress, setShippingAddress] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  
  const utils = trpc.useUtils();
  const { data: cartItems, isLoading } = trpc.cart.get.useQuery();
  const updateQuantityMutation = trpc.cart.updateQuantity.useMutation();
  const removeMutation = trpc.cart.remove.useMutation();
  const createOrderMutation = trpc.orders.create.useMutation();

  const formatPrice = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  const totalAmount = cartItems?.reduce((sum, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0) || 0;

  const handleUpdateQuantity = async (id: number, newQuantity: number) => {
    try {
      await updateQuantityMutation.mutateAsync({ id, quantity: newQuantity });
      utils.cart.get.invalidate();
      toast.success("Cart updated");
    } catch (error: any) {
      toast.error(error.message || "Failed to update cart");
    }
  };

  const handleRemove = async (id: number) => {
    try {
      await removeMutation.mutateAsync({ id });
      utils.cart.get.invalidate();
      toast.success("Item removed from cart");
    } catch (error: any) {
      toast.error(error.message || "Failed to remove item");
    }
  };

  const handleCheckout = async () => {
    if (!shippingAddress.trim()) {
      toast.error("Please enter a shipping address");
      return;
    }

    setIsCheckingOut(true);
    try {
      const result = await createOrderMutation.mutateAsync({ shippingAddress });
      toast.success("Order placed successfully!");
      setLocation(`/order/${result.orderId}`);
    } catch (error: any) {
      toast.error(error.message || "Failed to place order");
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="animate-pulse space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 bg-muted rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="container py-16 text-center">
        <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">Add some products to get started!</p>
        <Link href="/products">
          <a>
            <Button>Browse Products</Button>
          </a>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    <img 
                      src={item.product?.imageUrl || '/placeholder.png'} 
                      alt={item.product?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <Link href={`/product/${item.product?.slug}`}>
                      <a>
                        <h3 className="font-semibold text-lg hover:text-primary">{item.product?.name}</h3>
                      </a>
                    </Link>
                    <p className="text-muted-foreground text-sm">{item.product?.description}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <div className="flex items-center gap-2">
                        <Button 
                          size="icon" 
                          variant="outline"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={updateQuantityMutation.isPending}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-12 text-center">{item.quantity}</span>
                        <Button 
                          size="icon" 
                          variant="outline"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          disabled={updateQuantityMutation.isPending}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <span className="font-bold text-lg">
                        {formatPrice((item.product?.price || 0) * item.quantity)}
                      </span>
                      <Button 
                        size="icon" 
                        variant="ghost"
                        className="ml-auto text-destructive"
                        onClick={() => handleRemove(item.id)}
                        disabled={removeMutation.isPending}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span className="font-bold">{formatPrice(totalAmount)}</span>
              </div>
              <div className="border-t pt-4">
                <label className="block text-sm font-medium mb-2">Shipping Address</label>
                <Textarea 
                  placeholder="Enter your full shipping address..."
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full" 
                size="lg"
                onClick={handleCheckout}
                disabled={isCheckingOut || !shippingAddress.trim()}
              >
                {isCheckingOut ? "Processing..." : "Place Order"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
