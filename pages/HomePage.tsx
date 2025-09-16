

import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { Berita } from '../types';

const Hero: React.FC = () => {
    const { pengumuman } = useData();
    const activeAnnouncement = pengumuman.find(p => p.status === 'aktif');

    return (
        <div className="bg-emerald-50 py-12">
            <div className="container mx-auto px-6 text-center">
                 <div className="relative mx-auto w-full max-w-5xl p-8 sm:p-12 bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200/50">
                    <div 
                        className="absolute inset-0 bg-cover bg-center opacity-10" 
                        style={{backgroundImage: "url('https://picsum.photos/seed/banner/1200/400')"}}>
                    </div>
                    <div className="relative z-10">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-800 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                            Selamat Datang di Tafaqquh Fiddin
                        </h1>
                        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                            Membentuk Generasi Qur'ani, Berakhlak Mulia, dan Berwawasan Global.
                        </p>
                    </div>
                    {activeAnnouncement && (
                        <div className="absolute bottom-0 left-0 right-0 bg-amber-400/95 text-emerald-900 p-2 overflow-hidden whitespace-nowrap">
                           <p className="ticker-text inline-block pl-full text-sm sm:text-base font-semibold">
                            <strong>Pengumuman:</strong> {activeAnnouncement.isi_pengumuman}
                           </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const BeritaCard: React.FC<{ berita: Berita, delay: number }> = ({ berita, delay }) => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl opacity-0 animate-fade-in-up" style={{ animationDelay: `${delay}ms`}}>
        <img className="w-full h-56 object-cover" src={berita.gambar_thumbnail} alt={berita.judul} />
        <div className="p-6">
            <p className="text-sm text-gray-500 mb-2">{new Date(berita.tanggal_post).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <h3 className="text-xl font-bold mb-3 text-emerald-800 h-24 overflow-hidden">{berita.judul}</h3>
            <p className="text-gray-600 mb-4 h-24 overflow-hidden text-ellipsis leading-relaxed">{berita.konten.substring(0, 100)}...</p>
            <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-800 transition-colors duration-200 group">
                Baca Selengkapnya <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
            </a>
        </div>
    </div>
);

const StatsSection: React.FC = () => {
    const stats = [
        { icon: '👥', count: 350, label: 'Total Santri' },
        { icon: '🧑‍🏫', count: 25, label: 'Total Pengajar' },
        { icon: '🎓', count: 1200, label: 'Total Alumni' },
        { icon: '🏢', count: 15, label: 'Fasilitas Unggulan' },
    ];

    return (
        <div className="bg-white py-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {stats.map((stat, index) => (
                        <div key={stat.label} className="bg-emerald-50/70 p-6 rounded-xl border border-emerald-100 opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                            <div className="text-5xl mb-3 transform transition-transform duration-300 group-hover:scale-110">{stat.icon}</div>
                            <div className="text-4xl font-extrabold text-emerald-800">{stat.count.toLocaleString()}</div>
                            <div className="text-gray-600 mt-1 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const QuickInfoSection: React.FC = () => {
    const items = [
        { label: 'Pendaftaran', link: '#', style: 'from-green-500 to-emerald-600' },
        { label: 'Survei Kepuasan', link: '#', style: 'from-cyan-500 to-blue-600' },
        { label: 'Agenda', link: '#', style: 'from-amber-500 to-orange-600' },
        { label: 'Dokumentasi', link: '/galeri/foto', style: 'from-purple-500 to-indigo-600' },
    ];
    
    return (
         <div className="bg-gray-50 py-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.map((item, index) => (
                        <Link key={item.label} to={item.link} className={`block p-8 text-white text-2xl font-bold rounded-xl shadow-lg bg-gradient-to-br ${item.style} transform hover:scale-105 hover:shadow-2xl transition-all duration-300 text-center opacity-0 animate-fade-in-up`} style={{ animationDelay: `${index * 100}ms` }}>
                            {item.label}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

const HomePage: React.FC = () => {
    const { berita } = useData();

    return (
        <>
            <Hero />
            
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                      <h2 className="text-4xl font-extrabold mb-2 text-emerald-800">Berita Terkini</h2>
                      <p className="text-lg text-gray-600">Ikuti perkembangan dan kegiatan terbaru dari lembaga kami.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {berita.slice(0, 6).map((item, index) => (
                            <BeritaCard key={item.id} berita={item} delay={300 + index * 150} />
                        ))}
                    </div>
                </div>
            </section>

            <StatsSection />

            <QuickInfoSection />
        </>
    );
};

export default HomePage;