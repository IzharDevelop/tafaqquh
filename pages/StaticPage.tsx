
import React, { useEffect } from 'react';
import { useData } from '../contexts/DataContext';

interface StaticPageProps {
  pageKey: string;
}

const StaticPage: React.FC<StaticPageProps> = ({ pageKey }) => {
  const { staticContent } = useData();
  const pageData = staticContent[pageKey];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pageKey]);

  if (!pageData) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-4xl font-bold text-red-600">Halaman Tidak Ditemukan</h1>
        <p className="mt-4 text-lg">Maaf, konten yang Anda cari tidak tersedia.</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-xl shadow-lg border border-gray-200/80">
          <h1 className="text-4xl font-extrabold text-emerald-800 mb-6 border-b-2 border-emerald-100 pb-4">
            {pageData.title}
          </h1>
          <div className="prose lg:prose-xl max-w-none text-gray-700 leading-relaxed">
            {pageData.content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaticPage;