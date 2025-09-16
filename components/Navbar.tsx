
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NavItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block py-2 px-3 rounded-lg md:p-0 transition-colors duration-300 ${
        isActive
          ? 'text-white bg-emerald-600 md:bg-transparent md:text-emerald-600 font-semibold'
          : 'text-gray-600 hover:bg-gray-100 md:hover:bg-transparent md:hover:text-emerald-600'
      }`
    }
  >
    {children}
  </NavLink>
);

const DropdownItem: React.FC<{ to: string; children: React.ReactNode; onClick: () => void }> = ({ to, children, onClick }) => (
    <Link to={to} onClick={onClick} className="block px-4 py-2 text-sm text-gray-700 rounded-md hover:bg-emerald-50 transition-colors duration-200">{children}</Link>
);


const Navbar: React.FC = () => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    
    const closeAllDropdowns = () => {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
    };

    const handleDropdownToggle = (name: string) => {
        setOpenDropdown(openDropdown === name ? null : name);
    }

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200/80 shadow-sm sticky top-0 z-50">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse" onClick={closeAllDropdowns}>
          <span className="self-center text-2xl font-bold whitespace-nowrap text-emerald-800">Tafaqquh Fiddin</span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
          aria-controls="navbar-default"
          aria-expanded={isMobileMenuOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
          </svg>
        </button>
        <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`} id="navbar-default">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-transparent">
            <li><NavItem to="/">Home</NavItem></li>
            
            {/* Profile Dropdown */}
            <li className="relative">
              <button onClick={() => handleDropdownToggle('profile')} className="flex items-center justify-between w-full py-2 px-3 text-gray-600 hover:text-emerald-600 md:p-0 md:w-auto font-medium">
                Profile <svg className={`w-2.5 h-2.5 ms-2.5 transition-transform duration-200 ${openDropdown === 'profile' ? 'rotate-180' : ''}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/></svg>
              </button>
              {openDropdown === 'profile' && (
                <div className="absolute top-full mt-3 z-10 bg-white rounded-lg shadow-lg w-48 animate-scale-in origin-top-left">
                  <ul className="p-2 text-sm text-gray-700">
                    <li><DropdownItem to="/profil/sejarah" onClick={closeAllDropdowns}>Sejarah</DropdownItem></li>
                    <li><DropdownItem to="/profil/visi-misi" onClick={closeAllDropdowns}>Visi dan Misi</DropdownItem></li>
                    <li><DropdownItem to="/profil/biografi" onClick={closeAllDropdowns}>Biografi</DropdownItem></li>
                    <li><DropdownItem to="/profil/sambutan" onClick={closeAllDropdowns}>Sambutan</DropdownItem></li>
                    <li><DropdownItem to="/profil/struktural" onClick={closeAllDropdowns}>Struktural Anggota</DropdownItem></li>
                  </ul>
                </div>
              )}
            </li>

            {/* Akademik Dropdown */}
            <li className="relative">
              <button onClick={() => handleDropdownToggle('akademik')} className="flex items-center justify-between w-full py-2 px-3 text-gray-600 hover:text-emerald-600 md:p-0 md:w-auto font-medium">
                Akademik <svg className={`w-2.5 h-2.5 ms-2.5 transition-transform duration-200 ${openDropdown === 'akademik' ? 'rotate-180' : ''}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/></svg>
              </button>
              {openDropdown === 'akademik' && (
                 <div className="absolute top-full mt-3 z-10 bg-white rounded-lg shadow-lg w-44 animate-scale-in origin-top-left">
                  <ul className="p-2 text-sm text-gray-700">
                    <li><DropdownItem to="/akademik/ulya" onClick={closeAllDropdowns}>Ulya</DropdownItem></li>
                    <li><DropdownItem to="/akademik/wustho" onClick={closeAllDropdowns}>Wustho</DropdownItem></li>
                    <li><DropdownItem to="/akademik/ula" onClick={closeAllDropdowns}>Ula</DropdownItem></li>
                    <li><DropdownItem to="/akademik/idatz" onClick={closeAllDropdowns}>I'datz</DropdownItem></li>
                  </ul>
                </div>
              )}
            </li>

             {/* Galeri Dropdown */}
            <li className="relative">
              <button onClick={() => handleDropdownToggle('galeri')} className="flex items-center justify-between w-full py-2 px-3 text-gray-600 hover:text-emerald-600 md:p-0 md:w-auto font-medium">
                Galeri <svg className={`w-2.5 h-2.5 ms-2.5 transition-transform duration-200 ${openDropdown === 'galeri' ? 'rotate-180' : ''}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/></svg>
              </button>
              {openDropdown === 'galeri' && (
                 <div className="absolute top-full mt-3 z-10 bg-white rounded-lg shadow-lg w-44 animate-scale-in origin-top-left">
                  <ul className="p-2 text-sm text-gray-700">
                    <li><DropdownItem to="/galeri/foto" onClick={closeAllDropdowns}>Foto</DropdownItem></li>
                    <li><DropdownItem to="/galeri/video" onClick={closeAllDropdowns}>Video</DropdownItem></li>
                  </ul>
                </div>
              )}
            </li>

            <li><NavItem to="/bantuan">Bantuan</NavItem></li>
            <li><NavItem to="/pengumuman">Pengumuman</NavItem></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;