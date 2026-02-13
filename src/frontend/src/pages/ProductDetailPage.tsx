import { useParams, Link } from '@tanstack/react-router';
import { useGetProduct } from '../features/products/useProducts';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../features/profile/useCallerProfile';
import { useCart } from '../features/cart/useCart';
import ProfileSetupModal from '../components/Auth/ProfileSetupModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Loader2, ArrowLeft, ShoppingCart, Check } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useState } from 'react';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/product/$productId' });
  const { data: product, isLoading } = useGetProduct(productId);
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { addToCart, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;
  const isInCart = product ? items.some((item) => item.product.id === product.id) : false;

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="font-serif text-2xl font-medium mb-4">Product not found</h2>
        <Link to="/catalogue">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Catalogue
          </Button>
        </Link>
      </div>
    );
  }

  const images = product.images.length > 0 ? product.images : ['/assets/generated/product-placeholder.dim_800x800.png'];

  return (
    <>
      <ProfileSetupModal open={showProfileSetup} />
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/catalogue">
            <Button variant="ghost" size="sm" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Catalogue
            </Button>
          </Link>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              {images.length === 1 ? (
                <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                  <img src={images[0]} alt={product.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <Carousel className="w-full">
                  <CarouselContent>
                    {images.map((image, index) => (
                      <CarouselItem key={index}>
                        <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                          <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-3">{product.name}</h1>
                {product.category && <Badge variant="secondary">{product.category}</Badge>}
              </div>

              {product.price > 0 && (
                <div>
                  <p className="text-2xl font-medium text-foreground">₹{Number(product.price).toLocaleString()}</p>
                </div>
              )}

              <Separator />

              <div>
                <h2 className="text-lg font-medium mb-3">Description</h2>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <Separator />

              {/* Add to Cart Button */}
              <div>
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="w-full md:w-auto"
                  disabled={justAdded}
                >
                  {justAdded ? (
                    <>
                      <Check className="mr-2 h-5 w-5" />
                      Added to Cart
                    </>
                  ) : isInCart ? (
                    <>
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      Add Another to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      Add to Cart
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
