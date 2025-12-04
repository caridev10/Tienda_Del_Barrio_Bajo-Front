import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiGet } from '@/services/api';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ui/product-card';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import { ShoppingBag, TrendingUp, Shield } from 'lucide-react';
import { Product } from '@/types';

const Home = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await apiGet('/api/products');
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error loading products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const featuredProducts = products.filter((p) => p.featured);

  const handleAddToCart = (product: typeof mockProducts[0]) => {
    addItem(product, 1);
    toast.success(`${product.name} agregado al carrito`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Bienvenido a la Tienda Del Barrio Bajo
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Encuentra los mejores productos oficiales de la Universidad de Chile.
              Apoya a tu equipo con estilo.
            </p>
            <div className="flex gap-4">
              <Button
                size="lg"
                variant="accent"
                onClick={() => navigate('/productos')}
              >
                Ver Productos
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                Explorar Categorías
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
                <ShoppingBag className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Productos Oficiales</h3>
              <p className="text-muted-foreground">
                Toda nuestra mercancía es 100% oficial y de alta calidad
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
                <TrendingUp className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Envío Rápido</h3>
              <p className="text-muted-foreground">
                Despacho en 24-48 horas a todo Chile
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-4">
                <Shield className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Compra Segura</h3>
              <p className="text-muted-foreground">
                Tus datos están protegidos con nosotros
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Productos Destacados</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubre nuestra selección de productos más populares y exclusivos
            </p>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Cargando productos destacados...</p>
            </div>
          ) : featuredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
              <div className="text-center mt-12">
                <Button size="lg" onClick={() => navigate('/productos')}>
                  Ver Todos los Productos
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No hay productos destacados en este momento</p>
              <Button size="lg" onClick={() => navigate('/productos')}>
                Ver Todos los Productos
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            ¿Listo para apoyar a la U?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Únete a miles de hinchas que ya visten los colores azules
          </p>
          <Button
            size="lg"
            variant="accent"
            onClick={() => navigate('/productos')}
          >
            Comprar Ahora
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
