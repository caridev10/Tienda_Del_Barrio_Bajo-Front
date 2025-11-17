import { FC, ReactNode } from 'react';
import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingBag,
  Settings,
  LogOut,
} from 'lucide-react';

interface AdminLayoutProps {
  children: ReactNode;
}

const menuItems = [
  { title: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
  { title: 'Productos', icon: Package, path: '/admin/productos' },
  { title: 'Usuarios', icon: Users, path: '/admin/usuarios' },
  { title: 'Órdenes', icon: ShoppingBag, path: '/admin/ordenes' },
  { title: 'Roles', icon: Settings, path: '/admin/roles' },
];

export const AdminLayout: FC<AdminLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-primary-foreground shadow-xl flex flex-col">
        <div className="p-6 border-b border-primary-foreground/20">
          <Logo className="text-primary-foreground" />
          <div className="mt-4 pt-4 border-t border-primary-foreground/20">
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs opacity-80">{user?.email}</p>
            <div className="mt-2 inline-block px-2 py-1 bg-accent rounded text-xs font-semibold">
              Administrador
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/admin'}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-primary-foreground/80 hover:bg-primary-foreground/10 transition-colors"
                  activeClassName="bg-primary-foreground/20 text-primary-foreground font-semibold"
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-primary-foreground/20">
          <Button
            variant="ghost"
            className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10"
            onClick={logout}
          >
            <LogOut className="mr-3 h-5 w-5" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
