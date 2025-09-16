
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { GaleriFoto, GaleriVideo } from '../../types';

type Tab = 'foto' | 'video';

const AdminGaleriPage: React.FC = () => {
    const { galeriFoto, setGaleriFoto, galeriVideo, setGaleriVideo } = useData();
    const [activeTab, setActiveTab] = useState<Tab>('foto');

    // Photo Management
    const handleAddFoto = () => {
        const judul_foto = prompt("Masukkan judul foto:");
        if (judul_foto) {
            const newFoto: GaleriFoto = {
                id: Date.now(),
                judul_foto,
                path_file: `https://picsum.photos/seed/${Date.now()}/600/400`,
                tanggal_upload: new Date().toISOString().split('T')[0]
            };
            setGaleriFoto([newFoto, ...galeriFoto]);
        }
    };
    const handleDeleteFoto = (id: number) => {
        if(window.confirm('Hapus foto ini?')) {
            setGaleriFoto(galeriFoto.filter(f => f.id !== id));
        }
    };
    
    // Video Management
    const handleAddVideo = () => {
        const judul_video = prompt("Masukkan judul video:");
        const url_embed_video = prompt("Masukkan URL embed video (e.g., https://www.youtube.com/embed/VIDEO_ID):");
        if (judul_video && url_embed_video) {
            const newVideo: GaleriVideo = {
                id: Date.now(),
                judul_video,
                url_embed_video,
                tanggal_upload: new Date().toISOString().split('T')[0]
            };
            setGaleriVideo([newVideo, ...galeriVideo]);
        }
    };
    const handleDeleteVideo = (id: number) => {
         if(window.confirm('Hapus video ini?')) {
            setGaleriVideo(galeriVideo.filter(v => v.id !== id));
        }
    };


    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Manajemen Galeri</h1>
            <div className="mb-6 border-b border-gray-200">
                <nav className="-mb-px flex space-x-6">
                    <button onClick={() => setActiveTab('foto')} className={`py-3 px-1 border-b-2 font-medium text-sm ${activeTab === 'foto' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        Galeri Foto
                    </button>
                    <button onClick={() => setActiveTab('video')} className={`py-3 px-1 border-b-2 font-medium text-sm ${activeTab === 'video' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        Galeri Video
                    </button>
                </nav>
            </div>
            
            {activeTab === 'foto' && (
                <div>
                    <button onClick={handleAddFoto} className="mb-4 py-2 px-4 bg-emerald-600 text-white rounded-lg shadow-md hover:bg-emerald-700 transition-colors">+ Tambah Foto</button>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {galeriFoto.map(foto => (
                            <div key={foto.id} className="relative group">
                                <img src={foto.path_file} alt={foto.judul_foto} className="rounded-lg shadow-md w-full h-40 object-cover"/>
                                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-between p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                    <p className="text-sm">{foto.judul_foto}</p>
                                    <button onClick={() => handleDeleteFoto(foto.id)} className="self-end text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Hapus</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'video' && (
                <div>
                    <button onClick={handleAddVideo} className="mb-4 py-2 px-4 bg-emerald-600 text-white rounded-lg shadow-md hover:bg-emerald-700 transition-colors">+ Tambah Video</button>
                     <div className="bg-white p-6 rounded-lg shadow-md">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-3">Judul Video</th>
                                    <th className="p-3">URL</th>
                                    <th className="p-3">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {galeriVideo.map(video => (
                                    <tr key={video.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{video.judul_video}</td>
                                        <td className="p-3 text-sm text-gray-600">{video.url_embed_video}</td>
                                        <td className="p-3">
                                            <button onClick={() => handleDeleteVideo(video.id)} className="text-red-600 hover:underline">Hapus</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminGaleriPage;
