
import { useEffect, useState } from "react";
import { apiGet, apiPost, apiPut, apiDelete } from "@/services/api";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

/**
 * Página de administración de productos.
 * Permite:
 *  - Listar productos
 *  - Crear un producto nuevo
 *  - Editar un producto existente
 *  - Eliminar un producto
 *
 * Todas las operaciones se reflejan inmediatamente en la lista
 * y usan los endpoints del backend:
 *   GET    /api/products
 *   POST   /api/products
 *   PUT    /api/products/{id}
 *   DELETE /api/products/{id}
 */

type ProductFormState = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  imageUrl: string;
  featured?: boolean;
};

const emptyForm: ProductFormState = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  imageUrl: "",
  featured: false,
};

const ProductosAdmin = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<ProductFormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Cargar productos al iniciar
  useEffect(() => {
    const load = async () => {
      try {
        const data = await apiGet("/api/products");
        setProducts(data);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar productos");
      }
    };
    load();
  }, []);

  // Manejar cambios en los inputs del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Enviar formulario (crear o actualizar)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.stock || !form.category) {
      toast.error("Completa al menos nombre, precio, stock y categoría");
      return;
    }

    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      stock: Number(form.stock),
      category: form.category,
      imageUrl: form.imageUrl,
      featured: form.featured || false,
    };

    setLoading(true);
    try {
        if (editingId) {
        // Actualizar
        const updated: Product = await apiPut(`/api/products/${editingId}`, payload);
        setProducts((prev) => prev.map((p) => (p.id === editingId ? updated : p)));
        toast.success("Producto actualizado correctamente");
      } else {
        // Crear nuevo
        const created: Product = await apiPost("/api/products", payload);
        setProducts((prev) => [...prev, created]);
        toast.success("Producto creado correctamente");
      }
      setForm(emptyForm);
      setEditingId(null);
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el producto");
    } finally {
      setLoading(false);
    }
  };

  // Preparar edición de un producto
  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name ?? "",
      description: product.description ?? "",
      price: String(product.price ?? ""),
      stock: String(product.stock ?? ""),
      category: product.category ?? "",
      imageUrl: product.imageUrl ?? "",
      featured: product.featured ?? false,
    });
  };

  // Cancelar edición
  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  // Eliminar producto
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm("¿Seguro que deseas eliminar este producto?");
    if (!confirmDelete) return;

    try {
      await apiDelete(`/api/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Producto eliminado");
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar el producto");
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{editingId ? "Editar producto" : "Crear nuevo producto"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Nombre del producto"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Precio</Label>
              <Input
                id="price"
                name="price"
                type="number"
                min={0}
                value={form.price}
                onChange={handleChange}
                placeholder="Ej: 19990"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                name="stock"
                type="number"
                min={0}
                value={form.stock}
                onChange={handleChange}
                placeholder="Ej: 10"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Categoría</Label>
              <Input
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Ej: Polera, Taza, Accesorio"
                required
              />
            </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="description">Descripción</Label>
            <Input
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Descripción corta del producto"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="imageUrl">URL de imagen</Label>
            <Input
              id="imageUrl"
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>

          <div className="flex items-center gap-3 md:col-span-2">
            <input
              id="featured"
              name="featured"
              type="checkbox"
              checked={form.featured || false}
              onChange={handleChange}
              className="h-4 w-4 rounded border-gray-300"
            />
            <Label htmlFor="featured" className="font-normal cursor-pointer">
              Marcar como producto destacado
            </Label>
          </div>

          <div className="flex gap-3 md:col-span-2">
            <Button type="submit" disabled={loading}>
              {editingId ? "Guardar cambios" : "Crear producto"}
            </Button>
            {editingId && (
              <Button type="button" variant="outline" onClick={cancelEdit}>
                Cancelar
              </Button>
            )}
          </div>
        </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Listado de productos</CardTitle>
        </CardHeader>
        <CardContent>
          {products.length === 0 ? (
            <p className="text-sm text-muted-foreground">No hay productos registrados.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>
                      {new Intl.NumberFormat("es-CL", {
                        style: "currency",
                        currency: "CLP",
                      }).format(product.price)}
                    </TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => startEdit(product)}>
                        Editar
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(product.id)}>
                        Eliminar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductosAdmin;
