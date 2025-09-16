
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { User } from '../../types';

const UserForm: React.FC<{
    user: User | null;
    onSave: (user: User) => void;
    onCancel: () => void;
}> = ({ user, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        id: user?.id || Date.now(),
        username: user?.username || '',
        nama_lengkap: user?.nama_lengkap || '',
        role: user?.role || 'ADMIN',
        password: '' // Always start with empty password for security
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Create a copy to save, conditionally including password
        const userToSave: any = { ...formData };
        if (!userToSave.password) {
            delete userToSave.password; // Don't save empty password
        }
        onSave(userToSave as User);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-40 flex justify-center items-center animate-fade-in">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg animate-scale-in">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">{user ? 'Edit User' : 'Tambah User'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Username</label>
                        <input name="username" value={formData.username} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                        <input name="nama_lengkap" value={formData.nama_lengkap} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" placeholder={user ? "Kosongkan jika tidak ingin mengubah" : ""} required={!user} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <select name="role" value={formData.role} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500">
                            <option value="ADMIN">ADMIN</option>
                            <option value="MASTER">MASTER</option>
                        </select>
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


const AdminUsersPage: React.FC = () => {
    const { users, setUsers } = useData();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const handleSave = (user: User) => {
        if (editingUser) {
             // Find original user to keep password if new one is empty
            const originalUser = users.find(u => u.id === user.id);
            const updatedUser = { ...originalUser, ...user };
            if (!user.password) {
                updatedUser.password = originalUser?.password;
            }
            setUsers(users.map(u => (u.id === user.id ? updatedUser : u)));
        } else {
            setUsers([user, ...users]);
        }
        setIsFormOpen(false);
        setEditingUser(null);
    };

    const handleDelete = (id: number) => {
        if (users.length <= 1) {
            alert("Tidak dapat menghapus user terakhir.");
            return;
        }
        if (window.confirm('Apakah Anda yakin ingin menghapus user ini?')) {
            setUsers(users.filter(u => u.id !== id));
        }
    };
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Manajemen User</h1>
                <button onClick={() => { setEditingUser(null); setIsFormOpen(true); }} className="py-2 px-4 bg-emerald-600 text-white rounded-lg shadow-md hover:bg-emerald-700 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-px">
                    + Tambah User
                </button>
            </div>
             <div className="bg-white p-6 rounded-xl shadow-md overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b bg-gray-50">
                            <th className="p-4 font-semibold text-gray-600">Username</th>
                            <th className="p-4 font-semibold text-gray-600">Nama Lengkap</th>
                            <th className="p-4 font-semibold text-gray-600">Role</th>
                            <th className="p-4 font-semibold text-gray-600 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border-b hover:bg-emerald-50/50 transition-colors">
                                <td className="p-4 text-gray-800">{user.username}</td>
                                <td className="p-4 text-gray-800">{user.nama_lengkap}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${user.role === 'MASTER' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <button onClick={() => { setEditingUser(user); setIsFormOpen(true); }} className="font-medium text-blue-600 hover:text-blue-800 mr-4">Edit</button>
                                    <button onClick={() => handleDelete(user.id)} className="font-medium text-red-600 hover:text-red-800">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             {isFormOpen && (
                <UserForm
                    user={editingUser}
                    onSave={handleSave}
                    onCancel={() => { setIsFormOpen(false); setEditingUser(null); }}
                />
            )}
        </div>
    );
};

export default AdminUsersPage;