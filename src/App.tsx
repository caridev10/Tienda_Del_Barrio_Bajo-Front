import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { PrivateRoute } from "@/routes/PrivateRoute";

// Layouts
import { AdminLayout } from "@/layouts/AdminLayout";
import { VendedorLayout } from "@/layouts/VendedorLayout";
import { ClienteLayout } from "@/layouts/ClienteLayout";

// Pages
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";

// Admin Pages
import Dashboard from "./pages/admin/Dashboard";
import ProductosAdmin from "./pages/admin/ProductosAdmin";
import UsuariosAdmin from "./pages/admin/UsuariosAdmin";
import OrdenesAdmin from "./pages/admin/OrdenesAdmin";
import RolesAdmin from "./pages/admin/RolesAdmin";

// Vendedor Pages
import ProductosVendedor from "./pages/vendedor/ProductosVendedor";
import OrdenesVendedor from "./pages/vendedor/OrdenesVendedor";

// Cliente Pages
import Home from "./pages/cliente/Home";
import Productos from "./pages/cliente/Productos";
import Carrito from "./pages/cliente/Carrito";
import Perfil from "./pages/cliente/Perfil";
import CompraExitosa from "./pages/cliente/CompraExitosa";

const queryClient = new QueryClient();

const RootRedirect = () => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Home />;
  }

  switch (user?.role) {
    case 'admin':
      return <Navigate to="/admin" replace />;
    case 'vendedor':
      return <Navigate to="/vendedor/productos" replace />;
    case 'cliente':
    default:
      return <Home />;
  }
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route path="/" element={<ClienteLayout><RootRedirect /></ClienteLayout>} />
      <Route path="/productos" element={<ClienteLayout><Productos /></ClienteLayout>} />
      <Route path="/carrito" element={<ClienteLayout><Carrito /></ClienteLayout>} />
      <Route 
        path="/perfil" 
        element={
          <PrivateRoute allowedRoles={['cliente', 'admin']}>
            <ClienteLayout><Perfil /></ClienteLayout>
          </PrivateRoute>
        } 
      />
      
      {/* Cliente Routes (Public + Protected) */}
<Route path="/" element={<ClienteLayout><RootRedirect /></ClienteLayout>} />
<Route path="/productos" element={<ClienteLayout><Productos /></ClienteLayout>} />
<Route path="/carrito" element={<ClienteLayout><Carrito /></ClienteLayout>} />
<Route
  path="/compra-exitosa"
  element={
    <ClienteLayout>
      <CompraExitosa />
    </ClienteLayout>
  }
/>


      <Route
        path="/admin"
        element={
          <PrivateRoute allowedRoles={['admin']}>
            <AdminLayout><Dashboard /></AdminLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/productos"
        element={
          <PrivateRoute allowedRoles={['admin']}>
            <AdminLayout><ProductosAdmin /></AdminLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/usuarios"
        element={
          <PrivateRoute allowedRoles={['admin']}>
            <AdminLayout><UsuariosAdmin /></AdminLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/ordenes"
        element={
          <PrivateRoute allowedRoles={['admin']}>
            <AdminLayout><OrdenesAdmin /></AdminLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/roles"
        element={
          <PrivateRoute allowedRoles={['admin']}>
            <AdminLayout><RolesAdmin /></AdminLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/vendedor/productos"
        element={
          <PrivateRoute allowedRoles={['vendedor']}>
            <VendedorLayout><ProductosVendedor /></VendedorLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/vendedor/ordenes"
        element={
          <PrivateRoute allowedRoles={['vendedor']}>
            <VendedorLayout><OrdenesVendedor /></VendedorLayout>
          </PrivateRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <AppRoutes />
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
