
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { Pengumuman } from '../../types';

const AdminPengumumanPage: React.FC = () => {
    const { pengumuman, setPengumuman } = useData();

    const handleAdd = () => {
        const isi_pengumuman = prompt("Masukkan isi pengumuman baru:");
        if (isi_pengumuman) {
            const newItem: Pengumuman = {
                id: Date.now(),
                isi_pengumuman,
                status: 'nonaktif'
            };
            setPengumuman([newItem, ...pengumuman]);
        }
    };

    const handleToggleStatus = (id: number) => {
        setPengumuman(pengumuman.map(p => {
            if (p.id === id) {
                // If we are activating this one, deactivate all others
                if (p.status === 'nonaktif') {
                    return { ...p, status: 'aktif' };
                }
                return { ...p, status: 'nonaktif' };
            }
            // If another one was active, deactivate it
            if (p.status === 'aktif') {
                 return { ...p, status: 'nonaktif' };
            }
            return p;
        }));
    };

    const handleDelete = (id: number) => {
        if(window.confirm("Yakin ingin menghapus pengumuman ini?")) {
            setPengumuman(pengumuman.filter(p => p.id !== id));
        }
    };
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Manajemen Pengumuman</h1>
                <button onClick={handleAdd} className="py-2 px-4 bg-emerald-600 text-white rounded-lg shadow-md hover:bg-emerald-700 transition-colors">
                    + Tambah Pengumuman
                </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-sm text-gray-600 mb-4">Hanya satu pengumuman yang bisa berstatus 'aktif' pada satu waktu. Mengaktifkan satu pengumuman akan menonaktifkan yang lainnya. Pengumuman aktif akan tampil di ticker halaman utama.</p>
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="p-3">Isi Pengumuman</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pengumuman.map(item => (
                            <tr key={item.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 w-2/3">{item.isi_pengumuman}</td>
                                <td className="p-3">
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${item.status === 'aktif' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="p-3 space-x-3">
                                    <button onClick={() => handleToggleStatus(item.id)} className="text-blue-600 hover:underline">
                                       {item.status === 'aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                                    </button>
                                     <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:underline">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminPengumumanPage;
