import React, { useEffect, useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import IconButton from '../components/ui/IconButton';
import { EditIcon, EyeIcon, PlusIcon, TrashIcon } from '../components/icons';
import Modal from '../components/ui/Modal';
import ConfirmModal from '../components/ui/ConfirmModal';
import InputGroup from '../components/ui/InputGroup';
import { regionService } from '../services/regionService';
import DataTable from '../components/ui/DataTable';
import StatusBadge from '../components/ui/StatusBadge';
import TopPage from '../components/ui/TopPage';


const RegionPage = () => {

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [regionSelected, setRegionSelected] = useState(null);
    const { success, error } = useToast()
    const [label, setLabel] = useState('')
    const [regions, setRegions] = useState([])
    const [postal, setPostal] = useState('')
    const [isEditedRegion, setIsEditedRegion] = useState(false)

    const columns = [
        {
            key: "nom",
            label: "Libelle region",
        },
        {
            key: "codePostal",
            label: "Code postal"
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
                    <button onClick={() => handleEditRegion(row)} className="p-2 hover:bg-gray-100 rounded-lg text-[#64748b] hover:text-[#0f172a]"><EditIcon size={14} /></button>
                    <button
                        onClick={() => {
                            setRegionSelected(row);
                            setIsDeleteModalOpen(true);
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg text-red-500 hover:text-red-600"><TrashIcon size={14} /></button>
                </div>
            ),
        },
    ];


    const getAllRegions = async () => {
        try {
            const response = await regionService.getAllRegions();
            setRegions(response);
        }
        catch (error) {
            console.error("Erreur lors de la récupération des utilisateurs :", error);
        }
    }
    const getRegionsById = async (id) => {
        try {
            const response = await regionService.getRegionById(id);
            return response
        }
        catch (error) {
            console.error("Erreur lors de la récupération des utilisateurs :", error);
        }
    }

    const handleDeleteRegion = async (id) => {
        try {
            const response = await regionService.deleteRegion(id)
            success(response.message)
            setIsDeleteModalOpen(false);
            setRegionSelected(null);
            getAllRegions()
        } catch (err) {
            error("Erreur lors de la suppression du region.")
            console.log(err);
        }
    }
    const handleEditRegion = async (data) => {
        setIsEditedRegion(true)
        setIsAddModalOpen(true)
        setRegionSelected(data)
        const selectedRegion = await getRegionsById(data.id)
        setLabel(selectedRegion ? selectedRegion?.nom : '')
        setPostal(selectedRegion ? selectedRegion?.codePostal : '')
    }

    const handleOpenModalRegion = () => {
        setLabel('')
        setPostal('')
        setIsEditedRegion(false)
        setIsAddModalOpen(true)
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getAllRegions();
    }, [])

    const postRegion = async () => {
        try {
            if (isEditedRegion) {
                await regionService.updateRegion(regionSelected.id, { nom: label, codePostal: postal })
            } else {
                await regionService.createRegion({ nom: label, codePostal: postal })
            }
            success("Region ajouté avec succès !");
            setIsAddModalOpen(false);
            getAllRegions()
        } catch (err) {
            error("Erreur lors de la création.")
            console.log("Erreur lors de la création : ", err);
        }
    }




    return (
        <div>
            <TopPage title="Regions" subTitle="Gestion de region" addButon handleAdd={handleOpenModalRegion} />
            {/* <div className="flex justify-between items-center md:items-start mb-8">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-[#0f172a]">Regions</h1>
                    <p className="text-[#64748b] mt-1">Gestion de region</p>
                </div>
                <IconButton handleClick={handleOpenModalRegion} label="Ajouter une region" icon={<PlusIcon />} />
            </div> */}
            <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">

                {regions && <DataTable
                    columns={columns}
                    data={regions || []}
                    keyField="id"
                    itemsPerPage={5}
                    searchable={true}
                    searchPlaceholder="Rechercher par nom, code postal"
                    onRowClick={(row) => console.log("Ligne cliquée :", row)}
                />}

            </div>

            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title={isEditedRegion ? "Modifier la region" : "Ajouter une nouvelle Region"}
                size="md"
            >
                <div className="space-y-6 py-2">
                    <div>
                        <InputGroup label="Libellé" value={label} onChange={(e) => setLabel(e.target.value)} />
                    </div>
                    <div>
                        <InputGroup label="Code postal" value={postal} onChange={(e) => setPostal(e.target.value)} />
                    </div>
                    <div className="flex gap-3 pt-6">
                        <button
                            onClick={() => setIsAddModalOpen(false)}
                            className="flex-1 py-3 border border-[#e2e8f0] rounded-2xl font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                            Annuler
                        </button>
                        <button
                            onClick={postRegion}
                            className="flex-1 py-3 bg-[#1a56db] hover:bg-[#1e40af] text-white rounded-2xl font-medium transition-colors"
                        >
                            {isEditedRegion ? "Modifier" : "Enregistrer"}
                        </button>
                    </div>
                </div>
            </Modal>

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => {
                    setIsDeleteModalOpen(false);
                    setRegionSelected(null);
                }}
                onConfirm={() => handleDeleteRegion(regionSelected?.id)}
                title="Supprimer la region"
                message={`Êtes-vous sûr de vouloir supprimer ${regionSelected?.nom} ? Cette action est irréversible.`}
                confirmText="Oui, supprimer"
                type="danger"
            />

        </div>
    );
};

export default RegionPage;