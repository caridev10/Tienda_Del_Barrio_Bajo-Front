import { useState, useEffect } from 'react';
import { apiGet, apiPost, apiPut, apiDelete } from '@/services/api';
import { User } from '@/types';
import { Button } from '@/components/ui/button';

const UsuariosAdmin = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    apiGet("/users").then(setUsers);
  }, []);

  const handleDelete = (id: string) => {
    apiDelete(`/users/${id}`).then(() => {
      setUsers(prev => prev.filter(user => user.id !== id));
    });
  };

  const handleCreate = (newUser: User) => {
    apiPost("/users", newUser).then((createdUser) => {
      setUsers(prev => [...prev, createdUser]);
    });
  };

  const handleEdit = (id: string, updatedUser: User) => {
    apiPut(`/users/${id}`, updatedUser).then((updated) => {
      setUsers(prev => prev.map(user => user.id === id ? updated : user));
    });
  };

  return (
    <div>
      <h1>Admin Usuarios</h1>
      <div className="user-list">
        {users.map(user => (
          <div key={user.id}>
            <p>{user.name}</p>
            <Button onClick={() => handleDelete(user.id)}>Eliminar</Button>
            <Button onClick={() => handleEdit(user.id, { ...user, name: "Nuevo nombre" })}>Editar</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsuariosAdmin;
