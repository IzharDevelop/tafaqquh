// FIX: Add import for React to use React.ReactNode type.
import React from 'react';

export interface User {
  id: number;
  username: string;
  password?: string; // Should not be exposed on the frontend in a real app
  nama_lengkap: string;
  role: 'MASTER' | 'ADMIN';
}

export interface Berita {
  id: number;
  judul: string;
  konten: string;
  gambar_thumbnail: string;
  tanggal_post: string;
  author_id: number;
}

export interface GaleriFoto {
  id: number;
  judul_foto: string;
  path_file: string; // URL or path to image
  tanggal_upload: string;
}

export interface GaleriVideo {
  id: number;
  judul_video: string;
  url_embed_video: string; // e.g., https://www.youtube.com/embed/VIDEO_ID
  tanggal_upload: string;
}

export interface Pengumuman {
    id: number;
    isi_pengumuman: string;
    status: 'aktif' | 'nonaktif';
}

export interface StaticContent {
    title: string;
    content: React.ReactNode;
}