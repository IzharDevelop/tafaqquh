
import React from 'react';
import { Berita, GaleriFoto, GaleriVideo, Pengumuman, User, StaticContent } from '../types';

export const MOCK_USERS: User[] = [
  { id: 1, username: 'master', password: 'password123', nama_lengkap: 'Master Admin', role: 'MASTER' },
  { id: 2, username: 'admin', password: 'password123', nama_lengkap: 'Content Admin', role: 'ADMIN' },
];

export const MOCK_BERITA: Berita[] = [
  { id: 1, judul: 'Kajian Bulanan Kitab Ihya Ulumuddin', konten: 'Pembahasan mendalam tentang penyucian jiwa bersama Ustadz senior. Kajian ini rutin diadakan setiap awal bulan dan terbuka untuk umum. Mari bersama-sama memperdalam ilmu agama.', gambar_thumbnail: 'https://picsum.photos/seed/berita1/400/300', tanggal_post: '2023-10-26', author_id: 2 },
  { id: 2, judul: 'Peringatan Maulid Nabi Muhammad SAW 1445 H', konten: 'Lembaga Tafaqquh Fiddin menggelar acara peringatan Maulid Nabi dengan serangkaian kegiatan, termasuk pembacaan shalawat, ceramah, dan santunan anak yatim.', gambar_thumbnail: 'https://picsum.photos/seed/berita2/400/300', tanggal_post: '2023-10-25', author_id: 2 },
  { id: 3, judul: 'Program Tahfidz Quran Intensif Dibuka', konten: 'Pendaftaran untuk program tahfidz Quran intensif selama 3 bulan telah dibuka. Program ini bertujuan untuk mencetak hafidz dan hafidzah yang mutqin.', gambar_thumbnail: 'https://picsum.photos/seed/berita3/400/300', tanggal_post: '2023-10-24', author_id: 2 },
  { id: 4, judul: 'Kerja Bakti Membersihkan Lingkungan Pesantren', konten: 'Seluruh santri dan pengurus bergotong-royong membersihkan area lembaga sebagai bentuk kepedulian terhadap kebersihan dan kenyamanan lingkungan belajar.', gambar_thumbnail: 'https://picsum.photos/seed/berita4/400/300', tanggal_post: '2023-10-22', author_id: 2 },
  { id: 5, judul: 'Wisuda Santri Angkatan Ke-12', konten: 'Acara wisuda santri tingkat Ulya angkatan ke-12 berjalan dengan khidmat. Selamat kepada para wisudawan, semoga ilmunya bermanfaat.', gambar_thumbnail: 'https://picsum.photos/seed/berita5/400/300', tanggal_post: '2023-10-20', author_id: 2 },
  { id: 6, judul: 'Studi Banding ke Pesantren Modern Gontor', konten: 'Dalam rangka meningkatkan kualitas pendidikan, Tafaqquh Fiddin mengadakan studi banding ke Pondok Modern Darussalam Gontor untuk mempelajari sistem manajemen dan kurikulum.', gambar_thumbnail: 'https://picsum.photos/seed/berita6/400/300', tanggal_post: '2023-10-18', author_id: 2 },
];

export const MOCK_GALERI_FOTO: GaleriFoto[] = [
    { id: 1, judul_foto: 'Kegiatan Belajar Mengajar', path_file: 'https://picsum.photos/seed/galeri1/600/400', tanggal_upload: '2023-10-15' },
    { id: 2, judul_foto: 'Suasana Pagi di Asrama', path_file: 'https://picsum.photos/seed/galeri2/600/400', tanggal_upload: '2023-10-14' },
    { id: 3, judul_foto: 'Lomba Cerdas Cermat Islami', path_file: 'https://picsum.photos/seed/galeri3/600/400', tanggal_upload: '2023-10-12' },
    { id: 4, judul_foto: 'Momen Idul Adha Bersama', path_file: 'https://picsum.photos/seed/galeri4/600/400', tanggal_upload: '2023-10-10' },
    { id: 5, judul_foto: 'Kunjungan Tokoh Masyarakat', path_file: 'https://picsum.photos/seed/galeri5/600/400', tanggal_upload: '2023-10-09' },
    { id: 6, judul_foto: 'Pentas Seni Santri', path_file: 'https://picsum.photos/seed/galeri6/600/400', tanggal_upload: '2023-10-08' },
];

export const MOCK_GALERI_VIDEO: GaleriVideo[] = [
    { id: 1, judul_video: 'Profil Lembaga Tafaqquh Fiddin', url_embed_video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', tanggal_upload: '2023-10-01' },
    { id: 2, judul_video: 'Ceramah Inspiratif Pimpinan', url_embed_video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', tanggal_upload: '2023-09-28' },
    { id: 3, judul_video: 'Kompilasi Murottal Santri', url_embed_video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', tanggal_upload: '2023-09-25' },
    { id: 4, judul_video: 'Dokumentasi Haflah Akhirussanah', url_embed_video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', tanggal_upload: '2023-09-20' },
];

export const MOCK_PENGUMUMAN: Pengumuman[] = [
    { id: 1, isi_pengumuman: 'Pendaftaran Santri Baru Tahun Ajaran 2024/2025 telah dibuka! Klik di sini untuk informasi lebih lanjut.', status: 'aktif' },
    { id: 2, isi_pengumuman: 'Jadwal Ujian Akhir Semester akan diumumkan pada tanggal 1 Desember 2023.', status: 'nonaktif' },
];

export const STATIC_PAGES_CONTENT: { [key: string]: StaticContent } = {
    sejarah: {
        title: "Sejarah Tafaqquh Fiddin",
        content: <p>Lembaga Pengajian Diniah Tafaqquh Fiddin didirikan pada tahun 1995 oleh KH. Ahmad Dahlan dengan tujuan mulia untuk mencetak generasi Qur'ani yang berakhlak mulia dan berwawasan luas. Berawal dari sebuah surau kecil, lembaga ini terus berkembang dan kini menjadi rujukan pendidikan Islam di wilayah ini.</p>
    },
    visiMisi: {
        title: "Visi dan Misi",
        content: (
            <div>
                <h3 className="text-2xl font-semibold text-emerald-700 mb-2">Visi</h3>
                <p className="mb-4">Menjadi lembaga pendidikan Islam terdepan dalam mencetak generasi Rabbani yang menguasai ilmu agama, berakhlak karimah, dan mampu berkontribusi positif bagi masyarakat.</p>
                <h3 className="text-2xl font-semibold text-emerald-700 mb-2">Misi</h3>
                <ul className="list-disc list-inside space-y-2">
                    <li>Menyelenggarakan pendidikan berbasis Al-Quran dan As-Sunnah.</li>
                    <li>Mengembangkan kurikulum yang integratif antara ilmu agama dan ilmu umum.</li>
                    <li>Membina santri agar memiliki karakter Islami yang kuat.</li>
                    <li>Menciptakan lingkungan belajar yang kondusif, aman, dan nyaman.</li>
                </ul>
            </div>
        )
    },
    biografi: {
        title: "Biografi Pimpinan",
        content: <p>KH. Muhammad Al-Fatih, lahir di Mekah, 1 Januari 1970. Beliau menempuh pendidikan di berbagai pesantren ternama di Jawa dan melanjutkan studi di Universitas Al-Azhar, Kairo. Dengan bekal ilmu dan pengalaman, beliau kini memimpin Tafaqquh Fiddin dengan penuh dedikasi.</p>
    },
    sambutan: {
        title: "Sambutan Pimpinan",
        content: <p>Assalamualaikum Wr. Wb. Selamat datang di portal resmi Tafaqquh Fiddin. Kami berkomitmen untuk memberikan pendidikan Islam terbaik bagi putra-putri Anda. Mari bersama-sama kita wujudkan generasi penerus yang sholeh dan sholehah.</p>
    },
    struktural: {
        title: "Struktural Anggota",
        content: <p>Struktur organisasi kami terdiri dari dewan pembina, pimpinan lembaga, kepala bidang akademik, kepala bidang kesantrian, dan jajaran ustadz/ustadzah yang kompeten di bidangnya masing-masing. Detail bagan akan segera kami tampilkan.</p>
    },
    ulya: { title: "Akademik: Tingkat Ulya", content: <p>Tingkat Ulya adalah jenjang tertinggi di lembaga kami, setara dengan tingkat Aliyah. Kurikulum berfokus pada pendalaman kitab-kitab kuning klasik, tafsir, hadits, dan fiqh perbandingan. Lulusan dipersiapkan untuk melanjutkan ke perguruan tinggi Islam ternama.</p> },
    wustho: { title: "Akademik: Tingkat Wustho", content: <p>Tingkat Wustho setara dengan jenjang Tsanawiyah. Santri akan mempelajari dasar-dasar ilmu nahwu, shorof, fiqh, dan aqidah secara lebih mendalam sebagai bekal untuk melanjutkan ke tingkat Ulya.</p> },
    ula: { title: "Akademik: Tingkat Ula", content: <p>Tingkat Ula adalah jenjang dasar setara Ibtidaiyah. Fokus utama pada program ini adalah membaca Al-Quran dengan tartil, hafalan juz amma, serta pengenalan dasar-dasar aqidah, fiqh, dan akhlak.</p> },
    idatz: { title: "Akademik: Tingkat I'datz", content: <p>Program I'datz adalah kelas persiapan bagi santri baru yang belum memiliki dasar ilmu agama yang cukup. Program ini berjalan selama satu tahun untuk menyamakan standar kemampuan sebelum masuk ke jenjang Ula atau Wustho.</p> },
    bantuan: {
        title: "Bantuan & FAQ",
        content: (
            <div>
                <h3 className="text-2xl font-semibold text-emerald-700 mb-2">Frequently Asked Questions (FAQ)</h3>
                <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold">Bagaimana cara mendaftar?</h4>
                        <p>Pendaftaran dapat dilakukan secara online melalui tombol 'Pendaftaran' di halaman utama, atau datang langsung ke sekretariat kami.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold">Berapa biaya pendidikannya?</h4>
                        <p>Untuk rincian biaya, silakan hubungi bagian administrasi kami melalui kontak yang tertera di bagian bawah halaman ini.</p>
                    </div>
                </div>
            </div>
        )
    },
};
