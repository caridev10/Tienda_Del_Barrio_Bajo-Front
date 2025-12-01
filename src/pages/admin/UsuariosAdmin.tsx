import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { User, UserRole } from '@/types'; 

const UsuariosAdmin = () => {
  const [users, setUsers] = useState<User[]>([]); 
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'cliente' as UserRole });  // Aseguramos que 'role' sea un valor de UserRole

  const handleOpenCreate = () => {
    setEditingId(null);
    setForm({ name: '', email: '', role: 'cliente' });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditingId(user.id);
    setForm({ name: user.name, email: user.email, role: user.role });
    setIsFormOpen(true);
  };

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (!form.name || !form.email || !form.role) {
      toast.error('Completa todos los campos');
      return;
    }

    if (editingId) {
      // Editar usuario
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingId
            ? { ...user, ...form }
            : user
        )
      );
      toast.success('Usuario actualizado');
    } else {
      // Crear nuevo usuario
      const newUser: User = {
        id: Date.now().toString(),
        name: form.name,
        email: form.email,
        role: form.role, 
        createdAt: new Date().toISOString(),
      };

      setUsers((prev) => [...prev, newUser]);
      toast.success('Usuario creado');
    }

    setIsFormOpen(false);
    setEditingId(null);
    setForm({ name: '', email: '', role: 'cliente' });
  };

  const handleDelete = (id: string) => {
    const user = users.find((u) => u.id === id);
    if (!user) return;

    const confirmDelete = window.confirm(`¿Seguro que quieres eliminar "${user.name}"?`);
    if (confirmDelete) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success('Usuario eliminado');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
          <p className="text-muted-foreground mt-2">Administra los usuarios del sistema</p>
        </div>
        <Button onClick={handleOpenCreate}>
          Crear Usuario
        </Button>
      </div>

      {/* Formulario de Crear/Editar Usuario */}
      {isFormOpen && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? 'Editar Usuario' : 'Nuevo Usuario'}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label>Nombre</label>
                <Input
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
              </div>

              <div>
                <label>Email</label>
                <Input
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </div>

              <div>
                <label>Rol</label>
                <select
                  value={form.role}
                  onChange={(e) => handleChange('role', e.target.value)}
                >
                  <option value="cliente">Cliente</option>
                  <option value="vendedor">Vendedor</option>
                  <option value="admin">Administrador</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsFormOpen(false);
                    setEditingId(null);
                    setForm({ name: '', email: '', role: 'cliente' });
                  }}
                >
                  Cancelar
                </Button>
                <Button onClick={handleSave}>Guardar Cambios</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de Usuarios */}
      <Card>
        <CardHeader>
          <CardTitle>Usuarios Registrados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left">Nombre</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Rol</th>
                  <th className="px-4 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-t">
                    <td className="px-4 py-2">{user.name}</td>
                    <td className="px-4 py-2">{user.email}</td>
                    <td className="px-4 py-2">{user.role}</td>
                    <td className="px-4 py-2 text-center">
                      <div className="flex justify-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleOpenEdit(user)}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Editar
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(user.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Eliminar
                        </Button>
                      </div>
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

export default UsuariosAdmin;
