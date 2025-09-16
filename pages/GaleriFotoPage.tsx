
import React, { useEffect } from 'react';
import { useData } from '../contexts/DataContext';

const GaleriFotoPage: React.FC = () => {
    const { galeriFoto } = useData();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-6 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-emerald-800 mb-2">Galeri Foto</h1>
                    <p className="text-lg text-gray-600">Momen dan kegiatan yang terabadikan di Tafaqquh Fiddin.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galeriFoto.map((foto, index) => (
                        <div key={foto.id} className="group relative overflow-hidden rounded-xl shadow-lg opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                            <img src={foto.path_file} alt={foto.judul_foto} className="w-full h-72 object-cover transform group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-all duration-500"></div>
                            <div className="absolute bottom-0 left-0 p-5 text-white w-full">
                                <h3 className="text-lg font-bold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">{foto.judul_foto}</h3>
                                <p className="text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">{new Date(foto.tanggal_upload).toLocaleDateString('id-ID')}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GaleriFotoPage;