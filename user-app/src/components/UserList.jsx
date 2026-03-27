import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/userService";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/solid";
import toast from "react-hot-toast";
import UserModal from "./UserModal";

function UserList() {
  const [users, setUsers] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id) => {
  if (!window.confirm("¿Eliminar este usuario?")) return;

  try {
    await deleteUser(id);
    toast.success("Usuario eliminado");
    loadUsers();
  } catch {
    toast.error("Error al eliminar");
  }
};

  const openCreate = () => {
    setSelectedUser(null);
    setIsOpen(true);
  };

  const openEdit = (user) => {
    setSelectedUser(user);
    setIsOpen(true);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100">

      <div className="p-4 md:p-6 border-b flex justify-between items-center">
        <h2 className="text-lg md:text-xl font-semibold text-black">
          Listado de usuarios
        </h2>

        <button
          onClick={openCreate}
          className="bg-green-500 cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          + Nuevo
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-center">Nombre</th>
              <th className="px-4 py-3 text-center">Fecha de nacimiento</th>
              <th className="px-4 py-3 text-center">Profesión</th>
              <th className="px-4 py-3 text-center">Nacionalidad</th>
              <th className="px-4 py-3 text-center">Salario</th>
              <th className="px-4 py-3 text-center">Teléfono</th>
              <th className="px-4 py-3 text-center">Email</th>
              <th className="px-4 py-3 text-center">Ult. Actualización</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-left">{u.name}</td>
                <td className="px-4 py-3 text-left">{new Date(u.birthDate).toLocaleDateString("es-BO", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
})}</td>
                <td className="px-4 py-3 text-left">{u.profession}</td>
                <td className="px-4 py-3 text-left">{u.nationality}</td>
                <td className="px-4 py-3 text-rigt">Bs. {u.salary}</td>
                <td className="px-4 py-3 text-left">{u.phone}</td>
                <td className="px-4 py-3 text-left">{u.email}</td>
                <td className="px-4 py-3 text-left">{new Date(u.updatedAt).toLocaleString("es-BO")}</td>
                <td className="px-4 py-3 text-right">
  <div className="flex justify-end gap-2">

    <button
      onClick={() => openEdit(u)}
      className="p-2 cursor-pointer rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
      title="Editar"
    >
      <PencilIcon className="w-4 h-4" />
    </button>

    <button
      onClick={() => handleDelete(u.id)}
      className="p-2 cursor-pointer rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
      title="Eliminar"
    >
      <TrashIcon className="w-4 h-4" />
    </button>

  </div>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <UserModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSaved={loadUsers}
        selectedUser={selectedUser}
      />
    </div>
  );
}

export default UserList;