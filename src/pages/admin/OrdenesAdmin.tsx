import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { ShoppingBag, Edit } from 'lucide-react';
import { toast } from 'sonner';
import { Order, OrderStatus } from '@/types'; // Asegúrate de importar Order y OrderStatus
import { mockOrders } from '@/services/mockData'; // Suponiendo que mockOrders contiene los datos de las órdenes

const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
  }).format(price);

const OrdenesAdmin = () => {
  const [orders, setOrders] = useState<Order[]>(mockOrders); // Estado para gestionar las órdenes
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null); // ID de la orden en edición
  const [orderStatus, setOrderStatus] = useState<OrderStatus>('pendiente'); // Estado para manejar el cambio de estado de la orden

  // Abre el formulario de edición para la orden seleccionada
  const handleOpenEdit = (order: Order) => {
    setEditingOrderId(order.id);
    setOrderStatus(order.status); // Establece el estado de la orden para que coincida con el valor actual
  };

  // Guarda el estado actualizado de la orden
  const handleSaveStatus = (orderId: string) => {
    if (!orderStatus) {
      toast.error('Selecciona un estado para la orden');
      return;
    }

    // Actualiza la orden con el nuevo estado
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: orderStatus } : order
      )
    );

    toast.success('Estado de la orden actualizado');
    setEditingOrderId(null); // Cierra el formulario de edición
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Gestión de Órdenes</h1>
      <Card>
        <CardHeader>
          <CardTitle>Órdenes Pendientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left">ID Orden</th>
                  <th className="px-4 py-2 text-left">Fecha</th>
                  <th className="px-4 py-2 text-left">Total</th>
                  <th className="px-4 py-2 text-left">Estado</th>
                  <th className="px-4 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-t">
                    <td className="px-4 py-2">{order.id}</td>
                    <td className="px-4 py-2">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{formatPrice(order.total)}</td>
                    <td className="px-4 py-2">
                      {editingOrderId === order.id ? (
                        <select
                          value={orderStatus}
                          onChange={(e) => setOrderStatus(e.target.value as OrderStatus)} // Asegúrate de que el valor sea uno de los posibles valores de OrderStatus
                        >
                          <option value="pendiente">Pendiente</option>
                          <option value="procesando">Procesando</option>
                          <option value="enviado">Enviado</option>
                          <option value="entregado">Entregado</option>
                          <option value="cancelado">Cancelado</option>
                        </select>
                      ) : (
                        order.status
                      )}
                    </td>
                    <td className="px-4 py-2 text-center">
                      {editingOrderId === order.id ? (
                        <Button size="sm" onClick={() => handleSaveStatus(order.id)}>
                          Guardar Estado
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => handleOpenEdit(order)}>
                          <Edit className="h-4 w-4" />
                          Editar Estado
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrdenesAdmin;
