import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, ShoppingCart, UserCircle } from 'lucide-react';

const RolesAdmin = () => {
  const roles = [
    {
      name: 'Administrador',
      icon: Shield,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      permissions: [
        'Gestión completa de productos',
        'Gestión de usuarios y roles',
        'Visualización de métricas y estadísticas',
        'Gestión de órdenes',
        'Configuración del sistema',
      ],
    },
    {
      name: 'Vendedor',
      icon: ShoppingCart,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      permissions: [
        'Visualización de productos',
        'Visualización de órdenes',
        'Acceso limitado al inventario',
      ],
    },
    {
      name: 'Cliente',
      icon: UserCircle,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      permissions: [
        'Compra de productos',
        'Gestión de carrito',
        'Visualización de historial de compras',
        'Gestión de perfil personal',
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestión de Roles</h1>
        <p className="text-muted-foreground mt-2">
          Visualiza y gestiona los roles del sistema
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <Card key={role.name} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className={`h-12 w-12 rounded-full ${role.bgColor} flex items-center justify-center mb-4`}>
                <role.icon className={`h-6 w-6 ${role.color}`} />
              </div>
              <CardTitle>{role.name}</CardTitle>
              <CardDescription>
                Permisos y capacidades del rol
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm font-semibold mb-3">Permisos:</p>
                <ul className="space-y-2">
                  {role.permissions.map((permission, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Badge variant="outline" className="mt-0.5">
                        ✓
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {permission}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información Importante</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Los roles definen los permisos y accesos que tiene cada usuario en el sistema.
            Actualmente, el cambio de roles se realiza a través de la gestión de usuarios.
            En el futuro, se implementará un sistema más robusto de gestión de permisos.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default RolesAdmin;
