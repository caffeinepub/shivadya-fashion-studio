import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import LoginButton from './Auth/LoginButton';
import LoggedInBadge from './Auth/LoggedInBadge';
import { useCallerRole } from '../features/authz/useCallerRole';
import { useCart } from '../features/cart/useCart';

export default function AppHeader() {
  const navigate = useNavigate();
  const { isAdmin } = useCallerRole();
  const { getItemCount, isHydrated } = useCart();
  const itemCount = getItemCount();

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/assets/generated/shivadya-logo.dim_512x256.png"
              alt="Shivadya Fashion Studio"
              className="h-8 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/catalogue"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Catalogue
            </Link>
            {isAdmin && (
              <Link
                to="/admin/products"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                Admin
              </Link>
            )}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate({ to: '/cart' })}
              className="relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {isHydrated && itemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  {itemCount}
                </Badge>
              )}
            </Button>
            <LoggedInBadge />
            <LoginButton />
          </div>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <nav className="flex flex-col space-y-4 mt-8">
                <Link
                  to="/catalogue"
                  className="text-base font-medium text-foreground/80 hover:text-foreground transition-colors"
                >
                  Catalogue
                </Link>
                <button
                  onClick={() => navigate({ to: '/cart' })}
                  className="text-base font-medium text-foreground/80 hover:text-foreground transition-colors text-left flex items-center justify-between"
                >
                  <span>Cart</span>
                  {isHydrated && itemCount > 0 && (
                    <Badge variant="destructive" className="ml-2">
                      {itemCount}
                    </Badge>
                  )}
                </button>
                {isAdmin && (
                  <Link
                    to="/admin/products"
                    className="text-base font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    Admin
                  </Link>
                )}
                <div className="pt-4 border-t border-border space-y-3">
                  <LoggedInBadge />
                  <LoginButton />
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
