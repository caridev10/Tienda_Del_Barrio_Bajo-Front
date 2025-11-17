import { FC, ReactNode, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { Logo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { ShoppingCart, User, LogOut, Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface ClienteLayoutProps {
  children: ReactNode;
}

export const ClienteLayout: FC<ClienteLayoutProps> = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { title: 'Inicio', path: '/' },
    { title: 'Productos', path: '/productos' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `font-medium transition-colors ${
                      isActive
                        ? 'text-primary font-semibold'
                        : 'text-foreground/80 hover:text-primary'
                    }`
                  }
                >
                  {link.title}
                </NavLink>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Cart Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/carrito')}
                className="relative"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </Button>

              {/* User Menu */}
              {isAuthenticated && user ? (
                <div className="hidden md:flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => navigate('/perfil')}
                  >
                    <User className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={logout}
                  >
                    <LogOut className="h-5 w-5" />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => navigate('/login')}
                  className="hidden md:flex"
                >
                  Iniciar Sesión
                </Button>
              )}

              {/* Mobile Menu Toggle */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    {mobileMenuOpen ? <X /> : <Menu />}
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-64">
                  <nav className="flex flex-col gap-4 mt-8">
                    {navLinks.map((link) => (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === '/'}
                        className={({ isActive }) =>
                          `py-2 font-medium transition-colors ${
                            isActive
                              ? 'text-primary font-semibold'
                              : 'text-foreground/80 hover:text-primary'
                          }`
                        }
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {link.title}
                      </NavLink>
                    ))}
                    
                    {isAuthenticated && user ? (
                      <>
                        <NavLink
                          to="/perfil"
                          className={({ isActive }) =>
                            `py-2 font-medium transition-colors ${
                              isActive
                                ? 'text-primary font-semibold'
                                : 'text-foreground/80 hover:text-primary'
                            }`
                          }
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Mi Perfil
                        </NavLink>
                        <Button
                          variant="outline"
                          onClick={() => {
                            logout();
                            setMobileMenuOpen(false);
                          }}
                          className="justify-start"
                        >
                          Cerrar Sesión
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="outline"
                        onClick={() => {
                          navigate('/login');
                          setMobileMenuOpen(false);
                        }}
                      >
                        Iniciar Sesión
                      </Button>
                    )}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <Logo className="text-primary-foreground mb-4" />
              <p className="text-sm opacity-80">
                Tienda oficial de productos de la Universidad de Chile
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contacto</h3>
              <p className="text-sm opacity-80">
                Email: contacto@tiendadelbarriobajo.cl<br />
                Teléfono: +56 2 1234 5678
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Horarios</h3>
              <p className="text-sm opacity-80">
                Lunes a Viernes: 9:00 - 20:00<br />
                Sábados: 10:00 - 18:00<br />
                Domingos: Cerrado
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-80">
            © 2024 Tienda Del Barrio Bajo. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};
