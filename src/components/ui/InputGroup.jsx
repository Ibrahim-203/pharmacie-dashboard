import React from 'react';
import { COLORS } from '../../constants/colors';

const InputGroup = ({label, value, onChange, marginBottom=0, textarea, rows=3 ,...props}) => {
    return (
        <div style={{marginBottom :`${marginBottom}`}}>
            <label className='block text-xs font-medium mb-1.5' style={{ display: "block", fontSize: 12, fontWeight: 500, color: COLORS.textMuted, marginBottom: 6 }}>{label}</label>
            {textarea ? <textarea className='w-full px-2.25 py-3 rounded-lg text-sm outline-none box-border' style={{ border: `1px solid ${COLORS.border}`, color: COLORS.text}} rows={rows}/> :<input defaultValue={value} value={value} onChange={onChange} className='w-full px-2.25 py-3 rounded-lg text-sm outline-none box-border' style={{ border: `1px solid ${COLORS.border}`, color: COLORS.text}} {...props}/>}
        </div>
    );
};

export default InputGroup;