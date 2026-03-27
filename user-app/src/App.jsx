import { useState } from "react";
import UserList from "./components/UserList";
import { Toaster } from "react-hot-toast";

function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleSaved = () => {
    setSelectedUser(null);
    setRefresh(!refresh);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 md:px-8 lg:px-12">
      <Toaster position="top-right" />
      <div className="max-w-6xl mx-auto">

        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Gestión de Usuarios
        </h1>

        {/* Layout responsive */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lista */}
          <div className="lg:col-span-3">
            <UserList 
              onEdit={setSelectedUser} 
              key={refresh} 
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;