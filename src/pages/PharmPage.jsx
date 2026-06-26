import React, { useEffect, useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import IconButton from '../components/ui/IconButton';
import InputGroup from '../components/ui/InputGroup';
import ImageUpload from '../components/ui/ImageUpload';
import { EditIcon, EyeIcon, PlusIcon, TrashIcon } from '../components/icons';
import Modal from '../components/ui/Modal';
import ConfirmModal from '../components/ui/ConfirmModal';
import DataTable from '../components/ui/DataTable';
import SelectGroup from '../components/ui/SelectGroup';
import { regionService } from '../services/regionService';
import { pharmacieService } from '../services/pharmacieService';
import StatusBadge from "../components/ui/StatusBadge";
import TopPage from '../components/ui/TopPage';


const PharmPage = () => {

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [pharmacieSelected, setPharmacieSelected] = useState(null);
    const { success, error } = useToast()
    const [pharmacies, setPharmacies] = useState([])
    const [regions, setRegions] = useState([])
    const [isEditedPharmacie, setIsEditedPharmacie] = useState(false)
    const [progress, setProgress] = useState(0);
    const [loading, setLoading] = useState(false);
    const [pharmacieData, setPharmacieData] = useState({
        nom: '',
        adresse: '',
        latitude: '',
        longitude: '',
        telephone: '',
        regionId: '',
        isPermanentGarde: false,
        image: null
    })
    const handleChange = (e) => {
        setPharmacieData({
            ...pharmacieData,
            [e.target.name]: e.target.value
        })
    }
    useEffect(() => {
        console.log(pharmacieData);
    }, [pharmacieData])

    const getAllRegions = async () => {
        try {
            const response = await regionService.getAllRegions();
            setRegions(response.map(region => ({ value: region.id, label: region.nom })));
        }
        catch (error) {
            console.error("Erreur lors de la récupération des utilisateurs :", error);
        }
    }

    const postPharmacie = async () => {
        setLoading(true);
        setProgress(0)
        try {
            if (isEditedPharmacie) {
                const response = await pharmacieService.updatePharmacie(
                    pharmacieSelected.id,
                    pharmacieData,
                    (percent) => setProgress(percent)
                );
                console.log(response);
                success("Pharmacie ajoutée avec succès !");
            } else {
                const response = await pharmacieService.createPharmacie(
                    pharmacieData,
                    (percent) => setProgress(percent)
                );
                console.log(response);
                success("Pharmacie modifiée avec succès !");
            }
            setIsAddModalOpen(false);
            getAllPharmacies();
        } catch (err) {
            error("Erreur lors de la création du pharmacie.")
            console.error("Erreur lors de la création de l'utilisateur :", err);
        } finally {
            setLoading(false);
        }

    }

    const handleDeletePharmacie = async (id) => {
        try {
            const response = await pharmacieService.deletePharmacie(id)
            success(response.message)
            setIsDeleteModalOpen(false);
            setPharmacieSelected(null);
            getAllPharmacies()
        } catch (err) {
            error("Erreur lors de la suppression du region.")
            console.log(err);
        }
    }

    const getPharmacieById = async (id) => {
        try {
            const response = await pharmacieService.getPharmacieById(id);
            return response
        }
        catch (error) {
            console.error("Erreur lors de la récupération des utilisateurs :", error);
        }
    }

    const handleEditPharmacie = async (data) => {
        setIsEditedPharmacie(true)
        setIsAddModalOpen(true)
        setPharmacieSelected(data)
        const selectedPharmacie = await getPharmacieById(data.id)
        setPharmacieData({
            nom: selectedPharmacie.nom,
            adresse: selectedPharmacie.adresse,
            latitude: selectedPharmacie.latitude,
            longitude: selectedPharmacie.longitude,
            telephone: selectedPharmacie.telephone,
            regionId: selectedPharmacie.region.id,
            isPermanentGarde: selectedPharmacie.isPermanentGarde,
            image: null,
            initialPreview: selectedPharmacie.image != "null" ? selectedPharmacie.image : null
        })
    }

    const getAllPharmacies = async () => {
        try {
            const response = await pharmacieService.getAllPharmacies();
            setPharmacies(response);
        }
        catch (error) {
            console.error("Erreur lors de la récupération des utilisateurs :", error);
        }
    }

    const handleOpenModalPharmacie = () => {
        setIsEditedPharmacie(false)
        setPharmacieData({
            nom: '',
            adresse: '',
            latitude: '',
            longitude: '',
            telephone: '',
            regionId: '',
            isPermanentGarde: false,
            image: null
        })
        setIsAddModalOpen(true)
    }


    useEffect(() => {
        getAllRegions();
        getAllPharmacies()
    }, [])

    const columns = [
        {
            key: "nom",
            label: "Libelle",
            render: (row) => (
                <div>
                    <p className="font-semibold text-gray-900">{row.nom}</p>
                    <p className="text-sm text-gray-500">{row.region.nom}</p>
                </div>
            ),
        },
        {
            key: "adresse",
            label: "Adresse",
        },
        {
            key: "status",
            label: "Statut",
            render: (row) => <StatusBadge status={row.status == 1 ? "Active" : "Pending"} />,
        },
        {
            key: "createdAt",
            label: "Date de création",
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
                    <button onClick={() => handleEditPharmacie(row)} className="p-2 hover:bg-gray-100 rounded-lg text-[#64748b] hover:text-[#0f172a]"><EditIcon size={14} /></button>
                    <button
                        onClick={() => {
                            setPharmacieSelected({ ...row, regionId: row.region.id });
                            setIsDeleteModalOpen(true);
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg text-red-500 hover:text-red-600"><TrashIcon size={14} /></button>
                </div>
            ),
        },
    ];


    return (
        <div>
            <TopPage title="Pharmacies" subTitle="Gestion de pharmacie" addButon handleAdd={handleOpenModalPharmacie} />

            <DataTable
                columns={columns}
                data={pharmacies || []}
                keyField="id"
                itemsPerPage={5}
                searchable={true}
                searchPlaceholder="Rechercher par nom, adresse..."
                onRowClick={(row) => console.log("Ligne cliquée :", row)}
            />

            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title={isEditedPharmacie ? `Modifier ${pharmacieData.nom}` : "Ajouter un nouvel pharmacie"}
                size="md"
            >
                <div className="space-y-6 py-2">
                    <div className="space-y-6 py-2 max-h-[65vh] overflow-y-auto">
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <InputGroup
                                label="Libelle"
                                type="text"
                                placeholder="Pharmacie..."
                                name="nom"
                                onChange={handleChange}
                                value={pharmacieData.nom}
                            />
                            <InputGroup
                                label="Adresse"
                                type="text"
                                name="adresse"
                                onChange={handleChange}
                                value={pharmacieData.adresse}
                            />
                        </div>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <InputGroup
                                label="Latitude"
                                type="text"
                                onChange={handleChange}
                                name="latitude"
                                value={pharmacieData.latitude}
                            />
                            <InputGroup
                                label="Longitude"
                                type="text"
                                onChange={handleChange}
                                name="longitude"
                                value={pharmacieData.longitude}
                            />
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <InputGroup
                                label="Telephone"
                                type="text"
                                onChange={handleChange}
                                name="telephone"
                                value={pharmacieData.telephone}
                            />
                            <SelectGroup defaultValue={isEditedPharmacie && pharmacieData.regionId} label="Region" type="text" data={regions} value={pharmacieData.regionId} onChange={handleChange} name="regionId" />
                        </div>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={pharmacieData.isPermanentGarde}
                                onChange={(e) =>
                                    setPharmacieData(prev => ({
                                        ...prev,
                                        isPermanentGarde: e.target.checked
                                    }))
                                }
                            />

                            Garde permanente
                        </label>

                        <div>
                            <ImageUpload
                                onChange={(e) => setPharmacieData({ ...pharmacieData, image: e })}
                                onDelete={() =>
                                    setPharmacieData((prev) => ({
                                        ...prev,
                                        image: null,
                                        imagePreview: null
                                    }))

                                }
                                uploadProgress={progress}
                                loading={loading}
                                initialPreview={isEditedPharmacie ? pharmacieData.initialPreview : null}
                            />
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
                            onClick={postPharmacie}
                            className="flex-1 py-3 bg-[#1a56db] hover:bg-[#1e40af] text-white rounded-2xl font-medium transition-colors"
                        >
                            {isEditedPharmacie ? "Modifer la pharmacie" : "Créer la pharmacie"}
                        </button>
                    </div>
                </div>
            </Modal>

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => {
                    setIsDeleteModalOpen(false);
                    setPharmacieSelected(null);
                }}
                onConfirm={() => handleDeletePharmacie(pharmacieSelected?.id)}
                title="Supprimer la pharmacie"
                message={`Êtes-vous sûr de vouloir supprimer ${pharmacieSelected?.nom} ? Cette action est irréversible.`}
                confirmText="Oui, supprimer"
                type="danger"
            />

        </div>
    );
};

export default PharmPage;