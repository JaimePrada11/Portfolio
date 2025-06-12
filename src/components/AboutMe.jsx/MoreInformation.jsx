import React from 'react';
import vision from '../../assets/vision.jpg';
import mision from '../../assets/mision.jpg';
import valores from '../../assets/valores.jpg';
import { values, mission, vission } from '../../local/Info';

const MoreInformation = () => {
    return (
        <div className="min-h-screen bg-black bg-[url('../../assets/bg.avif')] bg-cover bg-center bg-fixed text-white px-6 py-16">
            <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-4 max-w-7xl mx-auto">
                {/* Misión */}
                <div className="col-span-1 xl:col-span-2 flex flex-col items-center text-center xl:text-left">
                    <h2 className="text-3xl font-bold text-yellow-400 mb-4 font-handwriting">Mission</h2>
                    <p className="text-base leading-relaxed max-w-md">{mission}</p>
                </div>
                <div
                    className="h-64 bg-cover bg-center rounded-lg shadow-lg xl:col-span-2"
                    style={{ backgroundImage: `url(${mision})` }}
                />

                {/* Visión */}
                <div
                    className="h-64 bg-cover bg-center rounded-lg shadow-lg xl:col-span-2 order-last xl:order-none"
                    style={{ backgroundImage: `url(${vision})` }}
                />
                <div className="col-span-1 xl:col-span-2 flex flex-col items-center text-center xl:text-left">
                    <h2 className="text-3xl font-bold text-yellow-400 mb-4 font-handwriting">Vision</h2>
                    <p className="text-base leading-relaxed max-w-md">{vission}</p>
                </div>

                {/* Valores */}
                <div className="col-span-1 xl:col-span-2 flex flex-col items-center text-center xl:text-left">
                    <h2 className="text-3xl font-bold text-yellow-400 mb-4 font-handwriting">Values</h2>
                    <ul className="text-base leading-loose list-disc list-inside">
                        {Array.isArray(values) ? (
                            values.map((value, idx) => (
                                <li key={idx}>{value}</li>
                            ))
                        ) : (
                            <li>{values}</li>
                        )}
                    </ul>
                </div>
                <div
                    className="h-64 bg-cover bg-center rounded-lg shadow-lg xl:col-span-2"
                    style={{ backgroundImage: `url(${valores})` }}
                />
            </div>
        </div>
    );
};

export default MoreInformation;
