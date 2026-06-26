import React, { useEffect, useState } from 'react';
import TopPage from '../components/ui/TopPage';
import Card from '../components/ui/Card';
import { DragDropProvider } from '@dnd-kit/react';
import { useSortable, isSortable } from '@dnd-kit/react/sortable';
import { regionService } from '../services/regionService';
import InputGroup from '../components/ui/InputGroup';
import SelectGroup from '../components/ui/SelectGroup';
import { pharmacieService } from '../services/pharmacieService';
import DataTable from '../components/ui/DataTable';
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";
import logo from "../assets/app-logo.png";
import Modal from '../components/ui/Modal';
import { gardeService } from '../services/gardeService';
import { useToast } from '../contexts/ToastContext';

function SortableItem({ id, index }) {
    const { ref } = useSortable({ id, index });

    return <li className='bg-gray-50 text-center hover:bg-green-200 px-3 py-2 text-sm rounded-md cursor-grab' ref={ref}>{id}</li>;
}


const year = new Date().getFullYear();



const GardePage = () => {
    const [selectedRegion, setSelectedRegion] = useState("");
    const [regions, setRegions] = useState([]);
    const [pharmacies, setPharmacies] = useState([]);
    const [garde, setGarde] = useState([]);
    const [gardeDay, setGardeDay] = useState(14);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [gardesDB, setGardesDB] = useState([]);
    const { success, error } = useToast()
    
    const contentRef = useRef(null);
    const reactToPrintFn = useReactToPrint({ contentRef });


    const handlegenereteGarde = () => {
        setIsAddModalOpen(true);
        setGarde(generateGarde(year, pharmacies, gardeDay));
    }

    const generateGarde = (year, pharmacies, interval = 14) => {

        let currentDate = new Date(year, 0, 1)
        const endOfYear = new Date(year, 11, 31)
        let i = 0
        let garde = []

        while (currentDate < endOfYear) {

            let nextDate = new Date(currentDate)
            nextDate.setDate(nextDate.getDate() + interval)

            if (nextDate > endOfYear) {
                nextDate = endOfYear
            }
            const currentGarde = {
                id: pharmacies[i % pharmacies.length]["id"],
                regionId: selectedRegion,
                pharmacie: pharmacies[i % pharmacies.length]["nom"],
                startDate: currentDate.toLocaleDateString().split('/').reverse().join('-'),
                endDate: nextDate.toLocaleDateString().split('/').reverse().join('-')
            }
            garde.push(currentGarde)
            currentDate = new Date(nextDate)
            currentDate.setDate(currentDate.getDate() + 1)
            i++
        }
        return garde
    }

    const postGarde = async () => {
        const gardesToPost = garde.map((g) => ({
            regionId: g.regionId,
            pharmacieId: g.id,
            dateDebut: g.startDate,
            dateFin: g.endDate
        }));

        try{
            await gardeService.createManyGardes(gardesToPost);
            loadGardes(selectedRegion);
            success("Gardes enregistrées avec succès !");
        }catch(err){
            error("Erreur lors de l'enregistrement des gardes :");
            console.error("Erreur lors de l'enregistrement des gardes :", err);
        }
    }

    const getAllRegions = async () => {
        try {
            const response = await regionService.getAllRegions();
            setRegions(response.map(region => ({ value: region.id, label: region.nom })));
        }
        catch (error) {
            console.error("Erreur lors de la récupération des utilisateurs :", error);
        }
    }

    const loadPharmacies = async (regionId) => {
        const data = await pharmacieService.getPharmaciesByRegion(regionId);
        setPharmacies(data);
    };

    const loadGardes = async (regionId) => {
  const data = await gardeService.getGardesByRegionAndYear(regionId, 2026);
  setGardesDB(data.map(garde => ({
    id: garde.id,
    regionId: garde.regionId,
    pharmacie: garde.pharmacie.nom,
    startDate: garde.dateDebut.split('T')[0],
    endDate: garde.dateFin.split('T')[0]
  })));
};

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getAllRegions();
    }, []);

    useEffect(() => {
        console.log("Garde state updated:", garde);
    }, [garde]);

    useEffect(() => {
        if (selectedRegion) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            loadPharmacies(selectedRegion);
            loadGardes(selectedRegion);

        }

    }, [selectedRegion]);


    useEffect(() => {
        // This is just to log the current state of the items after every render
        console.log("Current items:", pharmacies);
    }, [pharmacies]);

    const handleDragEnd = (event) => {
        console.log(event);
        if (event.canceled) return;

        const { source } = event.operation;

        if (isSortable(source)) {
            const { initialIndex, index } = source;

            if (initialIndex !== index) {
                setPharmacies((items) => {
                    const newItems = [...items];
                    const [removed] = newItems.splice(initialIndex, 1);
                    newItems.splice(index, 0, removed);
                    return newItems;
                });
            }
        }
    }


    const columns = [
        {
            key: "pharmacie",
            label: "Pharmacie",
        },
        {
            key: "startDate",
            label: "Debut de garde",
        },
        {
            key: "endDate",
            label: "Fin de garde",
        }
    ];

    return (
        <div>
            <TopPage title="Gardes" subTitle="Gestion de garde" />
            <Card header="Générer une garde">
                <div>
                    <h3>
                        Information de garde
                    </h3>
                    <div className='grid grid-cols-2 gap-4 mt-4 mb-4'>
                        <InputGroup label="Jour pour chaque garde" onChange={(e) => setGardeDay(parseInt(e.target.value))} placeholder="Jour de garde" />
                        <SelectGroup label="choisir un region" defaultValue={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)} data={regions} />
                    </div>
                </div>
                <div>
                    {!selectedRegion && <p className='text-gray-500'>Veuillez sélectionner une région pour afficher les pharmacies disponible.</p>}
                    {selectedRegion && pharmacies.length === 0 && <p className='text-gray-500'>Aucune pharmacie trouvée pour cette région.</p>}
                    {pharmacies.length > 0 ?
                        <div>
                            <h3 className='mb-2 text-xs text-gray-500'>Ordonnée selon la liste de garde</h3>
                            <DragDropProvider onDragEnd={handleDragEnd}>
                                <ul className='flex flex-wrap gap-4'>
                                    {pharmacies.map((item, index) => (
                                        <SortableItem key={item.id} id={item.nom} index={index} />
                                    ))}
                                </ul>
                            </DragDropProvider>
                        </div> : ""}
                </div>
                <div className='flex justify-end'>
                    {garde.length > 0 && gardesDB.length <= 0 && <button className='bg-blue-500 text-white px-4 py-2 rounded-md mt-4 mr-2' onClick={() => setIsAddModalOpen(true)}>Voir la liste de garde</button>}
                    {selectedRegion && <button className='bg-green-500 text-white px-4 py-2 rounded-md mt-4' onClick={handlegenereteGarde}>Générer la garde</button>}
                </div>
            </Card>
            {gardesDB.length > 0 && <div className='mt-6'>
                <div className='flex justify-end'>
                    <button className='bg-green-500 rounded-md px-2 py-1 mb-2 text-white' onClick={reactToPrintFn}>Imprimer</button>
                </div>
                <DataTable
                    columns={columns}
                    data={gardesDB || []}
                    keyField="id"
                    itemsPerPage={5}
                    searchable={true}
                    searchPlaceholder="Rechercher par pharmacie..."
                    onRowClick={(row) => console.log("Ligne cliquée :", row)}
                />
            </div>}
            <div style={{ display: "none" }}>
                <div ref={contentRef}>
                    <div className='flex items-center text-blue-950 justify-between mb-4 bg-green-500 px-4'>
                        <div className='py-4 mb-4  flex items-center justify-center'>
                            <img src={logo} className='w-16 h-16' alt="" />
                            <div>
                                <h1 className='text-4xl font-bold px-4'>PharmacieApp</h1>
                                <h1 className='text-2xl font-bold px-4'>Gestion de garde</h1>
                            </div>
                        </div>
                        <div className=' py-4 mb-4  flex items-center justify-center'>
                            <p>Tour de garde {selectedRegion && regions.find((it) => it.value == selectedRegion)?.label} {year}</p>

                        </div>
                    </div>
                    <div className='p-4 mt-4'>
                        <DataTable
                            searchable={false}
                            columns={columns}
                            data={gardesDB || []}
                            itemsPerPage={gardesDB.length} // 🔥 toutes les lignes
                        />
                    </div>
                </div>
            </div>
            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Liste de garde"
                size="xl"
            >
                <div className="space-y-6 py-2">
                    <DataTable
                        columns={columns}
                        data={garde || []}
                        keyField="id"
                        itemsPerPage={5}
                        searchable={true}
                        searchPlaceholder="Rechercher par pharmacie..."
                        onRowClick={(row) => console.log("Ligne cliquée :", row)}
                    />

                    <div className="flex justify-end gap-3 pt-6">
                        <div>
                        <button
                            onClick={() => setIsAddModalOpen(false)}
                            className="flex-1 py-3 px-2 border border-[#e2e8f0] rounded-2xl font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                            Annuler
                        </button>
                        </div>
                        <div>
                        <button
                            onClick={postGarde}
                            className="flex-1 py-3 px-2 bg-[#1a56db] hover:bg-[#1e40af] text-white rounded-2xl font-medium transition-colors"
                        >
                            Enregistrer
                        </button>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default GardePage;