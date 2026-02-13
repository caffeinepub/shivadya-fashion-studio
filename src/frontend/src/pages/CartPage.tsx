import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useCart } from '../features/cart/useCart';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../features/profile/useCallerProfile';
import { useCreateOrder } from '../features/orders/useOrders';
import RequireAuth from '../components/Auth/RequireAuth';
import ProfileSetupModal from '../components/Auth/ProfileSetupModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Trash2, ShoppingBag, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function CartPage() {
  const { items, removeFromCart, clearCart, getTotalPrice, isHydrated } = useCart();
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const createOrderMutation = useCreateOrder();
  const navigate = useNavigate();

  const [orderNote, setOrderNote] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;

    try {
      const productIds = items.map((item) => item.product.id);
      await createOrderMutation.mutateAsync(productIds);
      
      setOrderSuccess(true);
      clearCart();
      
      // Scroll to top to show success message
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // Reset after 5 seconds
      setTimeout(() => {
        setOrderSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Failed to place order:', error);
    }
  };

  if (!isHydrated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <>
        <ProfileSetupModal open={showProfileSetup} />
        <div className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <Alert className="border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
              <AlertDescription className="text-green-800 dark:text-green-200">
                <strong className="font-medium">Order placed successfully!</strong>
                <p className="mt-1">Thank you for your order. We will contact you shortly to confirm the details.</p>
              </AlertDescription>
            </Alert>

            <div className="mt-8 text-center space-y-4">
              <Button onClick={() => navigate({ to: '/catalogue' })}>
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <ProfileSetupModal open={showProfileSetup} />
        <div className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="text-center py-16">
              <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="font-serif text-2xl font-medium mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">Add some beautiful pieces to your cart to get started.</p>
              <Link to="/catalogue">
                <Button>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Browse Catalogue
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <ProfileSetupModal open={showProfileSetup} />
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="mb-8">
            <h1 className="font-serif text-3xl md:text-4xl font-medium mb-2">Shopping Cart</h1>
            <p className="text-muted-foreground">Review your selected items</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => {
                const imageUrl = item.product.images.length > 0 
                  ? item.product.images[0] 
                  : '/assets/generated/product-placeholder.dim_800x800.png';

                return (
                  <Card key={item.product.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <Link 
                          to="/product/$productId" 
                          params={{ productId: item.product.id }}
                          className="flex-shrink-0"
                        >
                          <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted">
                            <img
                              src={imageUrl}
                              alt={item.product.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        </Link>

                        <div className="flex-1 min-w-0">
                          <Link 
                            to="/product/$productId" 
                            params={{ productId: item.product.id }}
                          >
                            <h3 className="font-serif text-lg font-medium hover:text-primary transition-colors">
                              {item.product.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {item.product.description}
                          </p>
                          {item.product.price > 0 && (
                            <p className="text-sm font-medium mt-2">
                              ₹{Number(item.product.price).toLocaleString()}
                            </p>
                          )}
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.product.id)}
                          className="flex-shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}

              <Button
                variant="outline"
                onClick={clearCart}
                className="w-full"
              >
                Clear Cart
              </Button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h2 className="font-serif text-xl font-medium mb-4">Order Summary</h2>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Items</span>
                        <span>{items.length}</span>
                      </div>
                      {getTotalPrice() > 0 && (
                        <>
                          <Separator />
                          <div className="flex justify-between font-medium">
                            <span>Total</span>
                            <span>₹{getTotalPrice().toLocaleString()}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Label htmlFor="order-note" className="text-sm font-medium mb-2 block">
                      Additional Notes (Optional)
                    </Label>
                    <Textarea
                      id="order-note"
                      placeholder="Any special requests or questions..."
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                      rows={3}
                      className="resize-none"
                    />
                  </div>

                  <RequireAuth message="Please sign in to place your order.">
                    <Button
                      onClick={handlePlaceOrder}
                      disabled={createOrderMutation.isPending}
                      className="w-full"
                      size="lg"
                    >
                      {createOrderMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Placing Order...
                        </>
                      ) : (
                        'Place Demo Order'
                      )}
                    </Button>
                  </RequireAuth>

                  <p className="text-xs text-muted-foreground text-center">
                    This is a demo order. We'll contact you to confirm details.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
