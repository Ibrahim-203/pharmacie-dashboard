import React from 'react';
import { COLORS } from '../../constants/colors';

const SelectGroup = ({ label, onChange, defaultValue ,marginBottom = 0, data, ...props }) => {
    return (
        <div style={{ marginBottom: `${marginBottom}` }}>
            <label className='block text-xs font-medium mb-1.5' style={{ display: "block", fontSize: 12, fontWeight: 500, color: COLORS.textMuted, marginBottom: 6 }}>{label}</label>
            <select onChange={onChange} value={defaultValue || ""} className="w-full px-4 py-3 border border-[#e2e8f0] rounded-2xl focus:outline-none focus:border-[#1a56db]" {...props}>
                <option value="">Sélectionnez une option</option>
                {data.map((option) => (
                    <option key={option.value} selected = {defaultValue == option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default SelectGroup;