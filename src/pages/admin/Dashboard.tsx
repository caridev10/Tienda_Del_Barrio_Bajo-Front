import { StatCard } from '@/components/ui/stat-card';
import { Package, Users, ShoppingBag, DollarSign } from 'lucide-react';
import { mockProducts, mockOrders, mockUsers } from '@/services/mockData';

const Dashboard = () => {
  // Calculate stats from mock data
  const totalProducts = mockProducts.length;
  const totalUsers = mockUsers.length;
  const totalOrders = mockOrders.length;
  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
    }).format(amount);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Panel de control administrativo
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Productos Totales"
          value={totalProducts}
          icon={Package}
          trend={{ value: 12, isPositive: true }}
          description="Productos en catálogo"
        />
        <StatCard
          title="Usuarios Registrados"
          value={totalUsers}
          icon={Users}
          trend={{ value: 8, isPositive: true }}
          description="Clientes activos"
        />
        <StatCard
          title="Órdenes Totales"
          value={totalOrders}
          icon={ShoppingBag}
          trend={{ value: 15, isPositive: true }}
          description="Este mes"
        />
        <StatCard
          title="Ingresos Totales"
          value={formatCurrency(totalRevenue)}
          icon={DollarSign}
          trend={{ value: 23, isPositive: true }}
          description="Este mes"
        />
      </div>

      {/* Recent Orders */}
      <div className="bg-card rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Órdenes Recientes</h2>
        <div className="space-y-3">
          {mockOrders.slice(0, 5).map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
            >
              <div>
                <p className="font-semibold">{order.id}</p>
                <p className="text-sm text-muted-foreground">{order.userName}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{formatCurrency(order.total)}</p>
                <span
                  className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                    order.status === 'entregado'
                      ? 'bg-green-100 text-green-800'
                      : order.status === 'enviado'
                      ? 'bg-blue-100 text-blue-800'
                      : order.status === 'procesando'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Low Stock Alert */}
      <div className="bg-card rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Productos con Stock Bajo</h2>
        <div className="space-y-3">
          {mockProducts
            .filter((p) => p.stock < 15)
            .map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-4 bg-muted rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-12 h-12 rounded object-cover"
                  />
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-destructive">
                    Stock: {product.stock}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
