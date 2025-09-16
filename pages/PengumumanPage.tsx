
import React, { useEffect } from 'react';
import { useData } from '../contexts/DataContext';

const PengumumanPage: React.FC = () => {
    const { pengumuman } = useData();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white">
            <div className="container mx-auto px-6 py-16">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold text-center text-emerald-800 mb-10">Papan Pengumuman</h1>
                    <div className="space-y-6">
                        {pengumuman.map((item) => (
                            <div key={item.id} className={`p-6 rounded-lg shadow-md border-l-4 ${item.status === 'aktif' ? 'bg-emerald-50 border-emerald-500' : 'bg-gray-100 border-gray-400'}`}>
                                <p className="text-lg text-gray-800">{item.isi_pengumuman}</p>
                                <span className={`mt-2 inline-block text-xs font-semibold px-2 py-1 rounded-full ${item.status === 'aktif' ? 'bg-emerald-200 text-emerald-800' : 'bg-gray-200 text-gray-700'}`}>
                                    {item.status === 'aktif' ? 'Aktif' : 'Arsip'}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PengumumanPage;
