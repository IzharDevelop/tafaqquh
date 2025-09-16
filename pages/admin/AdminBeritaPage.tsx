
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { Berita } from '../../types';

const BeritaForm: React.FC<{
    beritaItem: Berita | null;
    onSave: (item: Berita) => void;
    onCancel: () => void;
}> = ({ beritaItem, onSave, onCancel }) => {
    const { user } = useAuth();
    const [judul, setJudul] = useState(beritaItem?.judul || '');
    const [konten, setKonten] = useState(beritaItem?.konten || '');
    const [gambar, setGambar] = useState(beritaItem?.gambar_thumbnail || 'https://picsum.photos/400/300');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newItem: Berita = {
            id: beritaItem?.id || Date.now(),
            judul,
            konten,
            gambar_thumbnail: gambar,
            tanggal_post: new Date().toISOString().split('T')[0],
            author_id: user!.id,
        };
        onSave(newItem);
    };

    return (
         <div className="fixed inset-0 bg-black bg-opacity-60 z-40 flex justify-center items-center animate-fade-in">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">{beritaItem ? 'Edit Berita' : 'Tambah Berita'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Judul</label>
                        <input type="text" value={judul} onChange={e => setJudul(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Konten</label>
                        <textarea value={konten} onChange={e => setKonten(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 h-40" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">URL Gambar Thumbnail</label>
                        <input type="text" value={gambar} onChange={e => setGambar(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" required />
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onCancel} className="py-2 px-5 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium transition-colors">Batal</button>
                        <button type="submit" className="py-2 px-5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors shadow">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const AdminBeritaPage: React.FC = () => {
    const { berita, setBerita } = useData();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingBerita, setEditingBerita] = useState<Berita | null>(null);

    const handleSave = (item: Berita) => {
        if (editingBerita) {
            setBerita(berita.map(b => b.id === item.id ? item : b));
        } else {
            setBerita([item, ...berita]);
        }
        setIsFormOpen(false);
        setEditingBerita(null);
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus berita ini?')) {
            setBerita(berita.filter(b => b.id !== id));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Manajemen Berita</h1>
                <button onClick={() => { setEditingBerita(null); setIsFormOpen(true); }} className="py-2 px-4 bg-emerald-600 text-white rounded-lg shadow-md hover:bg-emerald-700 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-px">
                    + Tambah Berita
                </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b bg-gray-50">
                            <th className="p-4 font-semibold text-gray-600">Judul</th>
                            <th className="p-4 font-semibold text-gray-600">Tanggal Post</th>
                            <th className="p-4 font-semibold text-gray-600 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {berita.map(item => (
                            <tr key={item.id} className="border-b hover:bg-emerald-50/50 transition-colors">
                                <td className="p-4 text-gray-800">{item.judul}</td>
                                <td className="p-4 text-gray-600">{new Date(item.tanggal_post).toLocaleDateString('id-ID')}</td>
                                <td className="p-4 text-right">
                                    <button onClick={() => { setEditingBerita(item); setIsFormOpen(true); }} className="font-medium text-blue-600 hover:text-blue-800 mr-4">Edit</button>
                                    <button onClick={() => handleDelete(item.id)} className="font-medium text-red-600 hover:text-red-800">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isFormOpen && (
                <BeritaForm
                    beritaItem={editingBerita}
                    onSave={handleSave}
                    onCancel={() => { setIsFormOpen(false); setEditingBerita(null); }}
                />
            )}
        </div>
    );
};

export default AdminBeritaPage;