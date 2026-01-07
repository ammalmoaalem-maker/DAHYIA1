
import React from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <div className="text-primary font-bold text-2xl tracking-tighter flex items-center gap-2">
              <span className="bg-primary text-white p-2 rounded">عقارات</span>
              <span className="text-secondary">الضاحية</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-medium">
            <button 
              onClick={() => setPage('home')}
              className={`hover:text-secondary transition-colors ${currentPage === 'home' ? 'text-secondary' : 'text-primary'}`}
            >
              الرئيسية
            </button>
            <button 
              onClick={() => setPage('listings')}
              className={`hover:text-secondary transition-colors ${currentPage === 'listings' ? 'text-secondary' : 'text-primary'}`}
            >
              العقارات
            </button>
            <button 
              onClick={() => setPage('about')}
              className={`hover:text-secondary transition-colors ${currentPage === 'about' ? 'text-secondary' : 'text-primary'}`}
            >
              من نحن
            </button>
            <button 
              onClick={() => setPage('contact')}
              className={`hover:text-secondary transition-colors ${currentPage === 'contact' ? 'text-secondary' : 'text-primary'}`}
            >
              تواصل معنا
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setPage('contact')}
              className="hidden lg:block bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              اطلب استشارة
            </button>
            {/* Mobile Menu Icon (Simplified for this version) */}
            <div className="md:hidden">
               <button className="text-primary p-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
               </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
