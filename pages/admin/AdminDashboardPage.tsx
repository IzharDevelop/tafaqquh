
import React from 'react';
import { useData } from '../../contexts/DataContext';

const StatCard: React.FC<{ title: string, value: number | string, icon: React.ReactNode, delay: number }> = ({ title, value, icon, delay }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center border border-gray-200/80 opacity-0 animate-fade-in-up" style={{ animationDelay: `${delay}ms`}}>
        <div className="p-4 bg-emerald-100 text-emerald-600 rounded-full mr-5">
            {icon}
        </div>
        <div>
            <p className="text-md text-gray-500">{title}</p>
            <p className="text-3xl font-extrabold text-gray-800">{value}</p>
        </div>
    </div>
);

const AdminDashboardPage: React.FC = () => {
    const { berita, galeriFoto, galeriVideo, users } = useData();

    return (
        <div>
            <h1 className="text-4xl font-extrabold text-gray-800 mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    title="Total Berita" 
                    value={berita.length} 
                    icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 12h6M7 8h6"></path></svg>}
                    delay={100}
                />
                <StatCard 
                    title="Total Foto Galeri" 
                    value={galeriFoto.length} 
                    icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>}
                    delay={200}
                />
                 <StatCard 
                    title="Total Video Galeri" 
                    value={galeriVideo.length} 
                    icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>}
                    delay={300}
                />
                <StatCard 
                    title="Total User" 
                    value={users.length} 
                    icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 100-6 3 3 0 000 6z"></path></svg>}
                    delay={400}
                />
            </div>
            
            <div className="mt-8 bg-white p-8 rounded-xl shadow-md border border-gray-200/80 opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms'}}>
                 <h2 className="text-2xl font-bold text-gray-800 mb-4">Selamat Datang di Panel Admin</h2>
                 <p className="text-gray-600 leading-relaxed">
                    Gunakan menu di samping untuk mengelola konten website Tafaqquh Fiddin. Anda dapat menambah, mengubah, atau menghapus berita, item galeri, dan pengumuman.
                 </p>
            </div>
        </div>
    );
};

export default AdminDashboardPage;