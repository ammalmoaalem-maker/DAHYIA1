
import React from 'react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-700 pb-12 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="text-white font-bold text-2xl mb-6 flex items-center gap-2">
              <span className="bg-white text-primary px-2 py-1 rounded">عقارات</span>
              <span className="text-secondary">الضاحية</span>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md">
              الوجهة الأولى للعقارات الفاخرة والاستثمار الموثوق في الضاحية وبيروت. نحن نجمع بين الخبرة المحلية والمعايير العالمية لنقدم لك أفضل الخيارات العقارية.
            </p>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-6 text-secondary">روابط سريعة</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">عقارات للبيع</a></li>
              <li><a href="#" className="hover:text-white transition-colors">عقارات للايجار</a></li>
              <li><a href="#" className="hover:text-white transition-colors">الأسئلة الشائعة</a></li>
              <li><a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-secondary">اتصل بنا</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {CONTACT_INFO.phone}
              </li>
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {CONTACT_INFO.email}
              </li>
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {CONTACT_INFO.address}
              </li>
            </ul>
          </div>
        </div>
        
        <div className="text-center text-gray-500 text-sm">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} عقارات الضاحية. صمم بفخر في لبنان.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
