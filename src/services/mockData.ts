import { User, Product, Order } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@tiendadelbarriobajo.cl',
    name: 'Admin Usuario',
    role: 'admin',
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    email: 'vendedor@tiendadelbarriobajo.cl',
    name: 'Vendedor Usuario',
    role: 'vendedor',
    createdAt: '2024-01-15',
  },
  {
    id: '3',
    email: 'cliente@example.cl',
    name: 'Cliente Usuario',
    role: 'cliente',
    createdAt: '2024-02-01',
  },
];

// Mock Products - Universidad de Chile merchandise
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Camiseta Oficial Local 2024',
    description: 'Camiseta oficial de la Universidad de Chile temporada 2024. Tela Dri-FIT con tecnología de secado rápido.',
    price: 59990,
    stock: 25,
    category: 'Camisetas',
    imageUrl: '/placeholder.svg',
    featured: true,
    createdAt: '2024-01-10',
  },
  {
    id: '2',
    name: 'Camiseta Visita 2024',
    description: 'Camiseta alternativa blanca de la U. Diseño moderno con detalles en azul y rojo.',
    price: 59990,
    stock: 18,
    category: 'Camisetas',
    imageUrl: '/placeholder.svg',
    featured: true,
    createdAt: '2024-01-10',
  },
  {
    id: '3',
    name: 'Polera Entrenamiento',
    description: 'Polera de entrenamiento con escudo bordado. Ideal para uso diario.',
    price: 29990,
    stock: 35,
    category: 'Casual',
    imageUrl: '/placeholder.svg',
    createdAt: '2024-01-15',
  },
  {
    id: '4',
    name: 'Chaqueta Deportiva',
    description: 'Chaqueta oficial con capucha. Perfecta para el invierno chileno.',
    price: 79990,
    stock: 12,
    category: 'Abrigos',
    imageUrl: '/placeholder.svg',
    featured: true,
    createdAt: '2024-02-01',
  },
  {
    id: '5',
    name: 'Short de Juego',
    description: 'Short oficial de juego. Material liviano y transpirable.',
    price: 34990,
    stock: 22,
    category: 'Shorts',
    imageUrl: '/placeholder.svg',
    createdAt: '2024-02-05',
  },
  {
    id: '6',
    name: 'Gorro Oficial',
    description: 'Gorro con escudo bordado y colores oficiales de la U.',
    price: 14990,
    stock: 40,
    category: 'Accesorios',
    imageUrl: '/placeholder.svg',
    createdAt: '2024-02-10',
  },
  {
    id: '7',
    name: 'Bufanda Hincha',
    description: 'Bufanda oficial del hincha azul. 100% acrílico.',
    price: 19990,
    stock: 30,
    category: 'Accesorios',
    imageUrl: '/placeholder.svg',
    createdAt: '2024-02-15',
  },
  {
    id: '8',
    name: 'Mochila Deportiva',
    description: 'Mochila con compartimentos para zapatos y balón. Diseño azul con escudo.',
    price: 44990,
    stock: 15,
    category: 'Accesorios',
    imageUrl: '/placeholder.svg',
    createdAt: '2024-03-01',
  },
];

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    userId: '3',
    userName: 'Cliente Usuario',
    items: [
      { product: mockProducts[0], quantity: 1 },
      { product: mockProducts[5], quantity: 2 },
    ],
    total: 89970,
    status: 'entregado',
    createdAt: '2024-03-15T10:30:00',
    updatedAt: '2024-03-20T14:00:00',
  },
  {
    id: 'ORD-002',
    userId: '3',
    userName: 'Cliente Usuario',
    items: [
      { product: mockProducts[3], quantity: 1 },
    ],
    total: 79990,
    status: 'enviado',
    createdAt: '2024-03-18T15:20:00',
    updatedAt: '2024-03-19T09:00:00',
  },
  {
    id: 'ORD-003',
    userId: '3',
    userName: 'María González',
    items: [
      { product: mockProducts[1], quantity: 1 },
      { product: mockProducts[4], quantity: 1 },
    ],
    total: 94980,
    status: 'procesando',
    createdAt: '2024-03-20T11:00:00',
    updatedAt: '2024-03-20T11:00:00',
  },
  {
    id: 'ORD-004',
    userId: '3',
    userName: 'Pedro Ramírez',
    items: [
      { product: mockProducts[6], quantity: 3 },
      { product: mockProducts[7], quantity: 1 },
    ],
    total: 104960,
    status: 'pendiente',
    createdAt: '2024-03-21T16:45:00',
    updatedAt: '2024-03-21T16:45:00',
  },
];

// Mock authentication service
export const authenticateUser = (email: string, password: string): User | null => {
  // Simple mock authentication - in real app this would call an API
  const user = mockUsers.find(u => u.email === email);
  if (user && password === 'password') {
    return user;
  }
  return null;
};
