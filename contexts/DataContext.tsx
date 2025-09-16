
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Berita, GaleriFoto, GaleriVideo, Pengumuman, User } from '../types';
import { MOCK_BERITA, MOCK_GALERI_FOTO, MOCK_GALERI_VIDEO, MOCK_PENGUMUMAN, MOCK_USERS, STATIC_PAGES_CONTENT } from '../data/mockData';

interface DataContextType {
  berita: Berita[];
  setBerita: React.Dispatch<React.SetStateAction<Berita[]>>;
  galeriFoto: GaleriFoto[];
  setGaleriFoto: React.Dispatch<React.SetStateAction<GaleriFoto[]>>;
  galeriVideo: GaleriVideo[];
  setGaleriVideo: React.Dispatch<React.SetStateAction<GaleriVideo[]>>;
  pengumuman: Pengumuman[];
  setPengumuman: React.Dispatch<React.SetStateAction<Pengumuman[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  staticContent: typeof STATIC_PAGES_CONTENT;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [berita, setBerita] = useState<Berita[]>(MOCK_BERITA);
  const [galeriFoto, setGaleriFoto] = useState<GaleriFoto[]>(MOCK_GALERI_FOTO);
  const [galeriVideo, setGaleriVideo] = useState<GaleriVideo[]>(MOCK_GALERI_VIDEO);
  const [pengumuman, setPengumuman] = useState<Pengumuman[]>(MOCK_PENGUMUMAN);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  
  const staticContent = STATIC_PAGES_CONTENT;

  return (
    <DataContext.Provider value={{
      berita, setBerita,
      galeriFoto, setGaleriFoto,
      galeriVideo, setGaleriVideo,
      pengumuman, setPengumuman,
      users, setUsers,
      staticContent
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
