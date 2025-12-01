import { useState } from 'react';
import { mockProducts } from '@/services/mockData';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

const emptyForm = {
  name: '',
  description: '',
  price: 0,
  stock: 0,
  category: '',
  imageUrl: '',
  featured: false,
};

const ProductosAdmin = () => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<typeof emptyForm>(emptyForm);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
    setImagePreview(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: product.category,
      imageUrl: product.imageUrl ?? '',
      featured: product.featured ?? false,
    });
    setImageFile(null);
    setImagePreview(product.imageUrl || null);
    setIsFormOpen(true);
  };

  const handleChange = (
    field: keyof typeof form,
    value: string | number | boolean
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFile(file);
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  };

  const persistProduct = async (
    createdAt: string,
    base: Omit<Product, 'id' | 'createdAt'>,
    existingId?: string | null
  ): Promise<Product> => {
    if (existingId) {
      return {
        id: existingId,
        createdAt,
        ...base,
      };
    } else {
      return {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        ...base,
      };
    }
  };

  const handleSave = async () => {
    if (!form.name || !form.description || !form.category) {
      toast.error('Completa nombre, descripción y categoría');
      return;
    }

    if (form.price <= 0) {
      toast.error('El precio debe ser mayor a 0');
      return;
    }

    if (form.stock < 0) {
      toast.error('El stock no puede ser negativo');
      return;
    }

    const imageUrlToUse =
      imagePreview || form.imageUrl || '/placeholder.svg';

    try {
      if (editingId) {
        const existing = products.find((p) => p.id === editingId);
        if (!existing) {
          toast.error("Producto no encontrado");
          return;
        }

        const base: Omit<Product, 'id' | 'createdAt'> = {
          name: form.name,
          description: form.description,
          price: form.price,
          stock: form.stock,
          category: form.category,
          imageUrl: imageUrlToUse,
          featured: form.featured,
        };

        const saved = await persistProduct(
          existing.createdAt,
          base,
          editingId
        );

        setProducts((prev) =>
          prev.map((p) => (p.id === editingId ? saved : p))
        );
        toast.success('Producto actualizado');
      } else {
        const base: Omit<Product, 'id' | 'createdAt'> = {
          name: form.name,
          description: form.description,
          price: form.price,
          stock: form.stock,
          category: form.category,
          imageUrl: imageUrlToUse,
          featured: form.featured,
        };

        const saved = await persistProduct("", base, null);
        setProducts((prev) => [...prev, saved]);
        toast.success('Producto creado');
      }

      setIsFormOpen(false);
      setEditingId(null);
      setForm(emptyForm);
      setImageFile(null);
      setImagePreview(null);
    } catch {
      toast.error('Ocurrió un error al guardar el producto');
    }
  };

  const handleDelete = (id: string) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    const confirmDelete = window.confirm(
      `¿Seguro que quieres eliminar "${product.name}"?`
    );
    if (!confirmDelete) return;

    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success('Producto eliminado');
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
    }).format(price);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Productos</h1>
          <p className="text-muted-foreground mt-2">
            Administra el catálogo de productos
          </p>
        </div>
        <Button onClick={handleOpenCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Agregar Producto
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar por nombre o categoría..."
          className="pl-9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {isFormOpen && (
        <div className="border rounded-lg p-4 space-y-4 bg-muted/40">
          <h2 className="text-lg font-semibold">
            {editingId ? 'Editar producto' : 'Nuevo producto'}
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nombre</label>
              <Input
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Categoría</label>
              <Input
                value={form.category}
                onChange={(e) => handleChange('category', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Precio</label>
              <Input
                type="number"
                value={form.price}
                onChange={(e) =>
                  handleChange('price', Number(e.target.value))
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Stock</label>
              <Input
                type="number"
                value={form.stock}
                onChange={(e) =>
                  handleChange('stock', Number(e.target.value))
                }
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Descripción</label>
              <Input
                value={form.description}
                onChange={(e) =>
                  handleChange('description', e.target.value)
                }
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Imagen del producto
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="block text-sm"
              />

              <label className="text-xs font-medium mt-2 block">
                O usar URL de imagen (opcional)
              </label>
              <Input
                placeholder="https://ejemplo.com/imagen.png"
                value={form.imageUrl}
                onChange={(e) => handleChange('imageUrl', e.target.value)}
              />

              {(imagePreview || form.imageUrl) && (
                <div className="mt-3">
                  <img
                    src={imagePreview || form.imageUrl}
                    className="w-32 h-32 object-cover rounded border"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              type="button"
              onClick={() => {
                setIsFormOpen(false);
                setEditingId(null);
                setForm(emptyForm);
                setImageFile(null);
                setImagePreview(null);
              }}
            >
              Cancelar
            </Button>
            <Button type="button" onClick={handleSave}>
              {editingId ? 'Guardar cambios' : 'Crear producto'}
            </Button>
          </div>
        </div>
      )}

      <div className="border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-4 py-2 text-left">Producto</th>
                <th className="px-4 py-2 text-left">Categoría</th>
                <th className="px-4 py-2 text-right">Precio</th>
                <th className="px-4 py-2 text-right">Stock</th>
                <th className="px-4 py-2 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-t">
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-3">
                      {product.imageUrl && (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-10 h-10 rounded object-cover border"
                        />
                      )}
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2">{product.category}</td>
                  <td className="px-4 py-2 text-right">
                    {formatPrice(product.price)}
                  </td>
                  <td className="px-4 py-2 text-right">{product.stock}</td>
                  <td className="px-4 py-2">
                    <div className="flex justify-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleOpenEdit(product)}
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(product.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Eliminar
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    className="px-4 py-6 text-center text-muted-foreground"
                    colSpan={5}
                  >
                    No se encontraron productos
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductosAdmin;
