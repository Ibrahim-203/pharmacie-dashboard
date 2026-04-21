import React from 'react';
import { PlusIcon } from '../icons';
import IconButton from './IconButton';

const TopPage = ({title, subTitle,addButon, handleAdd}) => {
    return (
        <div className="flex justify-between items-center md:items-start mb-4">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-[#0f172a]">{title}</h1>
                <p className="text-[#64748b] mt-1">{subTitle}</p>
            </div>
            {addButon && <IconButton handleClick={handleAdd} label={`Ajouter une ${title.toLowerCase()}`} icon={<PlusIcon />} />}
        </div>
    );
};

export default TopPage;