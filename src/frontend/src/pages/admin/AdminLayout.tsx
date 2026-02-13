import { Outlet, Link, useLocation } from '@tanstack/react-router';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, ShoppingBag } from 'lucide-react';

export default function AdminLayout() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">Manage your products and customer orders</p>
        </div>

        <Tabs value={currentPath} className="mb-8">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <Link to="/admin/products">
              <TabsTrigger value="/admin/products" className="w-full gap-2">
                <Package className="h-4 w-4" />
                Products
              </TabsTrigger>
            </Link>
            <Link to="/admin/orders">
              <TabsTrigger value="/admin/orders" className="w-full gap-2">
                <ShoppingBag className="h-4 w-4" />
                Orders
              </TabsTrigger>
            </Link>
          </TabsList>
        </Tabs>

        <Outlet />
      </div>
    </div>
  );
}
