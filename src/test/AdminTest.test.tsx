import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Admin from "@/pages/Admin";

vi.mock("@/services/adminService", () => {
  return {
    getUsers: vi.fn().mockResolvedValue([
      { id: 1, name: "Usuario 1", email: "user1@test.com", role: "admin" },
    ]),
    deleteUser: vi.fn().mockResolvedValue({ success: true }),
    updateUser: vi.fn().mockResolvedValue({
      id: 1,
      name: "Usuario Actualizado",
      email: "updated@test.com",
      role: "user",
    }),
  };
});

describe("Admin page", () => {
  it("carga y muestra la lista de usuarios", async () => {
    render(<Admin />);

    await waitFor(() => {
      expect(screen.getByText(/Usuario 1/i)).toBeInTheDocument();
    });
  });

  it("permite eliminar un usuario desde la tabla", async () => {
    render(<Admin />);

    await waitFor(() => {
      expect(screen.getByText(/Usuario 1/i)).toBeInTheDocument();
    });

    const deleteButton = screen.getByRole("button", { name: /eliminar/i });
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(screen.queryByText(/Usuario 1/i)).not.toBeInTheDocument();
    });
  });

  it("permite editar los datos de un usuario", async () => {
    render(<Admin />);

    await waitFor(() => {
      expect(screen.getByText(/Usuario 1/i)).toBeInTheDocument();
    });

    const editButton = screen.getByRole("button", { name: /editar/i });
    fireEvent.click(editButton);

    fireEvent.change(screen.getByLabelText(/nombre/i), {
      target: { value: "Usuario Actualizado" },
    });

    const saveButton = screen.getByRole("button", { name: /guardar/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText(/Usuario Actualizado/i)).toBeInTheDocument();
    });
  });
});