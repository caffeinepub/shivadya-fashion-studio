import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { User, Calendar, Package, ShoppingBag } from 'lucide-react';
import type { Order } from '../../backend';

interface OrderDetailPanelProps {
  order: Order;
}

export default function OrderDetailPanel({ order }: OrderDetailPanelProps) {
  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1_000_000);
    return date.toLocaleString();
  };

  const shortenPrincipal = (principal: string) => {
    return principal.slice(0, 12) + '...' + principal.slice(-8);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">Order {order.orderNumber}</CardTitle>
          <Badge variant={order.fulfilled ? 'secondary' : 'default'}>
            {order.fulfilled ? 'Fulfilled' : 'Pending'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-start gap-2 text-sm">
            <ShoppingBag className="h-4 w-4 mt-0.5 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Order ID</p>
              <p className="font-medium">#{order.id.toString()}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 text-sm">
            <User className="h-4 w-4 mt-0.5 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Customer</p>
              <p className="font-mono text-xs">{shortenPrincipal(order.userPrincipal.toString())}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 text-sm">
            <Calendar className="h-4 w-4 mt-0.5 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Date</p>
              <p className="font-medium">{formatDate(order.timestamp)}</p>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Package className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm font-medium">Products ({order.products.length})</p>
          </div>
          <div className="space-y-2">
            {order.products.map((product, index) => (
              <div key={index} className="flex justify-between items-start text-sm p-2 rounded-md bg-muted/50">
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.category}</p>
                </div>
                {product.price > 0 && (
                  <p className="font-medium">₹{Number(product.price).toLocaleString()}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {order.totalPrice > 0 && (
          <>
            <Separator />
            <div className="flex justify-between items-center font-medium">
              <span>Total</span>
              <span className="text-lg">₹{Number(order.totalPrice).toLocaleString()}</span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
