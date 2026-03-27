import { useEffect, useState } from "react";
import { createUser, updateUser } from "../services/userService";

import toast from "react-hot-toast";

function UserModal({ isOpen, onClose, onSaved, selectedUser }) {
    const initialForm = {
  name: "",
  birthDate: "",
  profession: "",
  nationality: "",
  phone: "",
  email: "",
  salary: "",
};
  const [form, setForm] = useState(initialForm);
  useEffect(() => {
  if (isOpen) {
    if (selectedUser) {
      setForm({
        ...selectedUser,
        birthDate: selectedUser.birthDate?.split("T")[0] || "",
      });
    } else {
      setForm(initialForm);
    }
  }
}, [isOpen, selectedUser]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    ...form,
    birthDate: form.birthDate
      ? new Date(form.birthDate).toISOString()
      : null,
    salary: Number(form.salary),
  };

  try {
    if (form.id) {
      await updateUser(form.id, payload);
      toast.success("Usuario actualizado correctamente");
    } else {
      await createUser(payload);
      toast.success("Usuario creado correctamente");
    }

    onSaved();
    onClose();
  } catch (error) {
    const message =
    error.response?.data?.message ||
    "Ocurrió un error inesperado";

  toast.error(message);
  }
};

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">
          {form.id ? "Editar Usuario" : "Nuevo Usuario"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FloatingInput
            label="Nombre"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <FloatingInput
            label="Fecha de Nacimiento"
            name="birthDate"
            type="date"
            value={form.birthDate}
            onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}
            required
          />

          <FloatingInput
            label="Profesión"
            name="profession"
            value={form.profession}
            onChange={handleChange}
          />

          <FloatingInput
            label="Nacionalidad"
            name="nationality"
            value={form.nationality}
            onChange={handleChange}
          />

          <FloatingInput
  label="Salario"
  name="salary"
  type="text"
  value={form.salary}
  onChange={(e) => {
    let value = e.target.value;
    value = value.replace(/[^0-9.]/g, "");

    const parts = value.split(".");
    if (parts.length > 2) return;
    if (parts[1]?.length > 2) return;

    setForm({ ...form, salary: value });
  }}
  onBlur={(e) => {
    let value = e.target.value;
    if (!value) return;

    const number = parseFloat(value);
    if (!isNaN(number)) {
      setForm({ ...form, salary: number.toFixed(2) });
    }
  }}
  required
/>

          <FloatingInput
            label="Teléfono"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
          />

          <FloatingInput
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />

          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UserModal;

const FloatingInput = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
  max = null,
}) => (
  <div className="relative">
    <input
      type={type}
      name={name}
      value={value || ""}
      onChange={onChange}
      max={max}
      required={required}
      placeholder=" "
      className="peer w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
    />

    <label className="absolute left-3 top-2 text-xs text-gray-500 transition-all
      peer-placeholder-shown:top-3.5 
      peer-placeholder-shown:text-sm 
      peer-focus:top-2 
      peer-focus:text-xs 
      peer-focus:text-blue-500
      bg-white px-1">
      {label}
    </label>
  </div>
);