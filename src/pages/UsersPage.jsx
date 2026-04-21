import { useEffect, useState } from "react";
import Avatar from "../components/ui/Avatar";
import StatusBadge from "../components/ui/StatusBadge";
import DataTable from "../components/ui/DataTable";

import { USERS } from "../constants/usersMockData.js";
import EyeIcon from "../components/icons/EyeIcon.jsx";
import EditIcon from "../components/icons/EditIcon.jsx";
import TrashIcon from "../components/icons/TrashIcon.jsx";
import PlusIcon from "../components/icons/PlusIcon.jsx";
import Modal from "../components/ui/Modal.jsx";
import ConfirmModal from "../components/ui/ConfirmModal.jsx";
import { useToast } from "../contexts/ToastContext.jsx";
import IconButton from "../components/ui/IconButton.jsx";
import { userService } from "../services/userService.js";
import TopPage from "../components/ui/TopPage.jsx";

export default function UsersPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { success } = useToast()
  const [users, setUsers] = useState(null);

  const getAllUsers = async () => {
    try {
      const response = await userService.getAllUsers();
      setUsers(response);
    }
    catch (error) {
      console.error("Erreur lors de la récupération des utilisateurs :", error);
    }
  }
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getAllUsers();
  }, [])

  useEffect(() => {
    console.log(users);
  }, [users])
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const columns = [
    {
      key: "nom",
      label: "Utilisateur",
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar initials={row.nom.slice(0, 2).toUpperCase()} index={row.id - 1} size={42} />
          <div>
            <p className="font-semibold text-gray-900">{row.nom}</p>
            <p className="text-sm text-gray-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      label: "Rôle",
      render: (row) => (
        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
          {row.role}
        </span>
      ),
    },

    {
      key: "status",
      label: "Statut",
      render: (row) => <StatusBadge status={row.status == 1 ? "Active" : "Pending"} />,
    },
    {
      key: "createdAt",
      label: "Date d'inscription",
      render: (row) => (
        <span>
          {new Date(row.createdAt).toISOString().split('T')[0]}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="flex gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg text-[#64748b] hover:text-[#0f172a]"><EyeIcon size={14} /></button>
          <button className="p-2 hover:bg-gray-100 rounded-lg text-[#64748b] hover:text-[#0f172a]"><EditIcon size={14} /></button>
          <button
            onClick={() => {
              setUserToDelete(row);
              setIsDeleteModalOpen(true);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg text-red-500 hover:text-red-600"><TrashIcon size={14} /></button>
        </div>
      ),
    },
  ];


  return (
    <div>
      <TopPage title="Utilisateurs" subTitle={`${users && users.length} utilisateurs au total`} addButon handleAdd={()=>setIsAddModalOpen(true)} />

      <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">

        {users && <DataTable
          columns={columns}
          data={users || USERS}
          keyField="id"
          itemsPerPage={5}
          searchable={true}
          searchPlaceholder="Rechercher par nom, email ou rôle..."
          onRowClick={(row) => console.log("Ligne cliquée :", row)}
        />}

      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Ajouter un nouvel utilisateur"
        size="md"
      >
        <div className="space-y-6 py-2">
          <div>
            <label className="block text-sm font-medium text-[#64748b] mb-2">Nom complet</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-[#e2e8f0] rounded-2xl focus:outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
              placeholder="Ex: Sophie Bernard"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#64748b] mb-2">Adresse email</label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-[#e2e8f0] rounded-2xl focus:outline-none focus:border-[#1a56db]"
              placeholder="sophie.bernard@example.com"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#64748b] mb-2">Rôle</label>
              <select className="w-full px-4 py-3 border border-[#e2e8f0] rounded-2xl focus:outline-none focus:border-[#1a56db]">
                <option>Viewer</option>
                <option>Editor</option>
                <option>Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#64748b] mb-2">Statut</label>
              <select className="w-full px-4 py-3 border border-[#e2e8f0] rounded-2xl focus:outline-none focus:border-[#1a56db]">
                <option>Active</option>
                <option>Pending</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-6">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="flex-1 py-3 border border-[#e2e8f0] rounded-2xl font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              onClick={() => {
                success("Utilisateur ajouté avec succès ! (simulation)");
                setIsAddModalOpen(false);
              }}
              className="flex-1 py-3 bg-[#1a56db] hover:bg-[#1e40af] text-white rounded-2xl font-medium transition-colors"
            >
              Créer l'utilisateur
            </button>
          </div>
        </div>
      </Modal>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setUserToDelete(null);
        }}
        onConfirm={() => {
          console.log("Suppression de l'utilisateur :", userToDelete?.name);
          // Ici tu feras plus tard l'appel API
          alert(`Utilisateur ${userToDelete?.name} supprimé !`);
          setIsDeleteModalOpen(false);
          setUserToDelete(null);
        }}
        title="Supprimer l'utilisateur"
        message={`Êtes-vous sûr de vouloir supprimer ${userToDelete?.name} ? Cette action est irréversible.`}
        confirmText="Oui, supprimer"
        type="danger"
      />

    </div>
  );
}