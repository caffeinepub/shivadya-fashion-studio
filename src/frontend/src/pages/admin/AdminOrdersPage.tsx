import { useState } from 'react';
import { useGetAllOrders } from '../../features/orders/useOrders';
import { useGetAllProducts } from '../../features/products/useProducts';
import OrderDetailPanel from '../../components/admin/OrderDetailPanel';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, Eye } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Order } from '../../backend';

export default function AdminOrdersPage() {
  const { data: orders, isLoading } = useGetAllOrders();
  const { data: products } = useGetAllProducts();
  const [selectedOrder, setSelectedOrder] = useState<Order | undefined>(undefined);

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1_000_000);
    return date.toLocaleDateString();
  };

  const getProductNames = (order: Order) => {
    if (order.products.length === 0) return 'No products';
    if (order.products.length === 1) return order.products[0].name;
    return `${order.products[0].name} +${order.products.length - 1} more`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Customer Orders</h2>

        {orders && orders.length > 0 ? (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order #</TableHead>
                    <TableHead>Products</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id.toString()}>
                      <TableCell className="font-mono text-sm">{order.orderNumber}</TableCell>
                      <TableCell className="font-medium">{getProductNames(order)}</TableCell>
                      <TableCell>{formatDate(order.timestamp)}</TableCell>
                      <TableCell>
                        {order.totalPrice > 0 ? `₹${Number(order.totalPrice).toLocaleString()}` : '-'}
                      </TableCell>
                      <TableCell>
                        <Badge variant={order.fulfilled ? 'secondary' : 'default'}>
                          {order.fulfilled ? 'Fulfilled' : 'Pending'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(order)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="py-16 text-center">
              <p className="text-muted-foreground">No orders yet. They will appear here when customers place orders.</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(undefined)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && <OrderDetailPanel order={selectedOrder} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
