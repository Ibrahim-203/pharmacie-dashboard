import React from 'react';

const Card = ({children, header = ""}) => {
    return (
        <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
            {header && <div className="card-header mb-4 text-gray-800 text-2xl">
                <h2 className=''>{header}</h2>
                </div>}
                <hr className='text-gray-200 mb-4'/>
        <div>
            {children}
        </div>
        </div>
    );
};

export default Card;