
import React, { useEffect } from 'react';
import { useData } from '../contexts/DataContext';

const GaleriVideoPage: React.FC = () => {
    const { galeriVideo } = useData();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-6 py-16">
                <h1 className="text-4xl font-bold text-center text-emerald-800 mb-2">Galeri Video</h1>
                <p className="text-center text-gray-600 mb-10">Dokumentasi video kegiatan dan profil lembaga kami.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {galeriVideo.map((video) => (
                        <div key={video.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <div className="aspect-w-16 aspect-h-9">
                                <iframe 
                                    src={video.url_embed_video}
                                    title={video.judul_video}
                                    frameBorder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen
                                    className="w-full h-full">
                                </iframe>
                            </div>
                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-emerald-800">{video.judul_video}</h3>
                                <p className="text-sm text-gray-500 mt-1">{new Date(video.tanggal_upload).toLocaleDateString('id-ID')}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GaleriVideoPage;
