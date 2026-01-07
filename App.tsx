
import React, { useState, useEffect } from 'react';
import { Page, Property } from './types.ts';
import { PROPERTIES, CONTACT_INFO } from './constants.ts';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import PropertyCard from './components/PropertyCard.tsx';
import ChatAssistant from './components/ChatAssistant.tsx';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  // Simple Router
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setPage={setCurrentPage} onSelectProperty={(id) => {
          setSelectedPropertyId(id);
          setCurrentPage('property-details');
        }} />;
      case 'listings':
        return <Listings onSelectProperty={(id) => {
          setSelectedPropertyId(id);
          setCurrentPage('property-details');
        }} />;
      case 'property-details':
        return <PropertyDetails id={selectedPropertyId} setPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setPage={setCurrentPage} onSelectProperty={setSelectedPropertyId} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
      <ChatAssistant />
      
      {/* Floating WhatsApp CTA */}
      <a 
        href={CONTACT_INFO.whatsapp} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.031 6.172c-2.32 0-4.515.903-6.155 2.543-3.393 3.393-3.393 8.916 0 12.31l-1.094 3.993 4.09-.916c.15.086.305.163.464.232 1.543.666 3.2 1.018 4.887 1.018 6.514 0 11.815-5.3 11.815-11.815 0-3.155-1.228-6.12-3.458-8.349-2.23-2.229-5.194-3.456-8.549-3.456zm0 2.147c2.784 0 5.244 1.02 7.086 2.862 1.842 1.842 2.863 4.302 2.863 7.086 0 5.422-4.411 9.833-9.833 9.833-1.4 0-2.775-.296-4.048-.87l-2.618.587.7-2.553c-2.903-2.903-2.903-7.615 0-10.518 1.842-1.842 4.302-2.862 7.086-2.862z"/>
        </svg>
      </a>
    </div>
  );
};

// --- Page Components ---

const Home: React.FC<{ setPage: (p: Page) => void, onSelectProperty: (id: string) => void }> = ({ setPage, onSelectProperty }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/id/122/1920/1080" 
            alt="Hero" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-lg">
            منزلك الجديد في <span className="text-secondary">قلب الضاحية</span> ينتظرك
          </h1>
          <p className="text-lg md:text-2xl mb-10 text-gray-200 font-light max-w-2xl mx-auto">
            نقدم لك أرقى العقارات والفرص الاستثمارية الموثوقة في بيروت والضاحية الجنوبية بخبرة تتجاوز الـ 20 عاماً.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setPage('listings')}
              className="bg-secondary text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-opacity-90 transition-all shadow-xl"
            >
              استعرض العقارات
            </button>
            <button 
              onClick={() => setPage('contact')}
              className="bg-white text-primary px-10 py-4 rounded-full text-lg font-bold hover:bg-accent transition-all shadow-xl"
            >
              اطلب استشارة مجانية
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-accent">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'عقار تم بيعه', val: '+500' },
            { label: 'عميل سعيد', val: '+1200' },
            { label: 'سنة خبرة', val: '20' },
            { label: 'مشروع قيد الإنجاز', val: '15' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.val}</div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">أحدث العروض العقارية</h2>
              <div className="h-1.5 w-24 bg-secondary rounded-full"></div>
            </div>
            <button 
              onClick={() => setPage('listings')}
              className="text-secondary font-bold flex items-center gap-2 hover:underline"
            >
              شاهد الكل
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-180" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROPERTIES.slice(0, 3).map(p => (
              <PropertyCard key={p.id} property={p} onViewDetails={onSelectProperty} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">لماذا عقارات الضاحية هي الخيار الأفضل؟</h2>
            <div className="space-y-8">
              {[
                { title: 'معرفة عميقة بالسوق المحلي', desc: 'نحن نعيش ونعمل في الضاحية منذ عقود، نعرف كل زاروب وكل بناية.' },
                { title: 'شفافية كاملة في التعامل', desc: 'عقود واضحة وصريحة تضمن حقوق البائع والمشتري في آن واحد.' },
                { title: 'دعم قانوني وفني', desc: 'فريقنا يرافقك في كافة إجراءات نقل الملكية والتراخيص المطلوبة.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center font-bold text-xl">{i+1}</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="https://picsum.photos/id/111/600/600" alt="About" className="rounded-3xl shadow-2xl grayscale" />
            <div className="absolute -bottom-8 -right-8 bg-secondary p-8 rounded-2xl shadow-xl hidden lg:block">
              <p className="text-3xl font-bold">+20 سنة</p>
              <p className="text-sm">من الثقة والنجاح</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">هل تبحث عن فرصة استثمارية ذهبية؟</h2>
          <p className="text-xl mb-10 font-light">تواصل معنا الآن وسيقوم مستشارونا بمساعدتك في اختيار العقار الأنسب لميزانيتك.</p>
          <button 
            onClick={() => setPage('contact')}
            className="bg-white text-secondary px-12 py-4 rounded-full text-lg font-bold hover:bg-opacity-90 transition-all shadow-xl"
          >
            تواصل معنا عبر واتساب
          </button>
        </div>
      </section>
    </div>
  );
};

const Listings: React.FC<{ onSelectProperty: (id: string) => void }> = ({ onSelectProperty }) => {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? PROPERTIES : PROPERTIES.filter(p => p.category === filter);

  return (
    <div className="py-20 bg-accent min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-primary mb-4">قائمة العقارات المتاحة</h1>
          <p className="text-gray-500">اختر من بين تشكيلة واسعة من الشقق والمكاتب والأراضي</p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['all', 'apartment', 'villa', 'commercial', 'land'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full font-bold transition-all ${filter === cat ? 'bg-primary text-white shadow-lg' : 'bg-white text-primary border border-gray-200 hover:border-secondary'}`}
            >
              {cat === 'all' ? 'الكل' : cat === 'apartment' ? 'شقق' : cat === 'villa' ? 'فلل' : cat === 'commercial' ? 'تجاري' : 'أراضي'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(p => (
            <PropertyCard key={p.id} property={p} onViewDetails={onSelectProperty} />
          ))}
        </div>
      </div>
    </div>
  );
};

const PropertyDetails: React.FC<{ id: string | null, setPage: (p: Page) => void }> = ({ id, setPage }) => {
  const property = PROPERTIES.find(p => p.id === id);
  if (!property) return <div className="p-20 text-center">عذراً، لم يتم العثور على العقار.</div>;

  return (
    <div className="py-12 bg-accent min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <button onClick={() => setPage('listings')} className="flex items-center gap-2 text-primary font-bold mb-8 hover:text-secondary transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          العودة للقائمة
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-2xl overflow-hidden shadow-xl bg-white">
              <img src={property.images[0]} alt={property.title} className="w-full h-[400px] object-cover" />
              <div className="grid grid-cols-4 gap-2 p-2">
                {property.images.map((img, i) => (
                  <img key={i} src={img} alt="Thumb" className="h-24 w-full object-cover rounded-lg cursor-pointer hover:opacity-75" />
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-accent">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-primary mb-2">{property.title}</h1>
                  <p className="text-gray-500 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {property.location}
                  </p>
                </div>
                <div className="text-3xl font-bold text-secondary">{property.price}</div>
              </div>

              <div className="grid grid-cols-3 gap-4 py-6 border-y border-accent mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-accent rounded-xl text-primary font-bold">🛏️ {property.beds}</div>
                  <span className="text-gray-500 text-sm">غرف نوم</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-accent rounded-xl text-primary font-bold">🛁 {property.baths}</div>
                  <span className="text-gray-500 text-sm">حمامات</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-accent rounded-xl text-primary font-bold">📐 {property.area}م²</div>
                  <span className="text-gray-500 text-sm">المساحة</span>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-primary mb-4">وصف العقار</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{property.description}</p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-primary mb-4">المميزات والخدمات</h3>
                <div className="grid grid-cols-2 gap-4">
                  {property.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-700">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Inquiry Form */}
          <div className="lg:col-span-1">
            <div className="bg-primary text-white p-8 rounded-2xl shadow-xl sticky top-24">
              <h3 className="text-2xl font-bold mb-6">مهتم بهذا العقار؟</h3>
              <p className="mb-8 text-gray-300">املأ النموذج وسنقوم بالرد عليك في أقل من 24 ساعة.</p>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('شكراً لاهتمامك! سنتواصل معك قريباً.'); }}>
                <div>
                  <label className="block text-sm font-medium mb-1">الاسم الكامل</label>
                  <input type="text" required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 outline-none focus:bg-white/20" placeholder="أدخل اسمك" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">رقم الهاتف</label>
                  <input type="tel" required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 outline-none focus:bg-white/20" placeholder="+961" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">رسالتك (اختياري)</label>
                  <textarea rows={3} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 outline-none focus:bg-white/20" placeholder="اكتب استفسارك هنا..."></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-secondary text-white font-bold rounded-lg hover:bg-opacity-90 transition-all">ارسال الاستفسار</button>
              </form>
              <div className="mt-8 pt-8 border-t border-white/10 flex flex-col items-center gap-4">
                <p className="text-sm text-gray-400">أو تواصل معنا مباشرة</p>
                <a href={CONTACT_INFO.whatsapp} className="flex items-center gap-2 text-secondary font-bold hover:underline">
                   تواصل عبر واتساب
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const About: React.FC = () => (
  <div className="py-24 bg-white">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8">عقارات الضاحية: قصة ثقة تمتد لعقود</h1>
      <p className="text-xl text-gray-600 leading-relaxed mb-12">
        نحن لسنا مجرد شركة عقارية، نحن شركاؤك في بناء المستقبل. تأسست عقارات الضاحية برؤية واضحة: تقديم خدمات عقارية احترافية وشفافة في منطقة الضاحية الجنوبية وبيروت، مع التركيز التام على مصلحة العميل والقيمة الاستثمارية.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-right">
        <div className="bg-accent p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-primary mb-4">رؤيتنا</h3>
          <p className="text-gray-600 italic">"أن نكون المرجع الأول والأكثر موثوقية لكل من يبحث عن التميز العقاري في لبنان."</p>
        </div>
        <div className="bg-accent p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-primary mb-4">رسالتنا</h3>
          <p className="text-gray-600">"توفير حلول سكنية واستثمارية تتسم بالجودة والأمان القانوني، مع تقديم استشارات مبنية على بيانات السوق الحقيقية."</p>
        </div>
      </div>
    </div>
  </div>
);

const Contact: React.FC = () => (
  <div className="py-24 bg-accent">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div>
        <h1 className="text-4xl font-bold text-primary mb-6">يسعدنا تواصلك معنا</h1>
        <p className="text-lg text-gray-600 mb-10">فريقنا جاهز للإجابة على جميع تساؤلاتك العقارية وتقديم الاستشارة الفنية اللازمة.</p>
        
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-secondary shadow-sm">📍</div>
            <div>
              <h4 className="font-bold text-primary">الموقع</h4>
              <p className="text-gray-500">{CONTACT_INFO.address}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-secondary shadow-sm">📞</div>
            <div>
              <h4 className="font-bold text-primary">الهاتف</h4>
              <p className="text-gray-500">{CONTACT_INFO.phone}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-secondary shadow-sm">✉️</div>
            <div>
              <h4 className="font-bold text-primary">البريد الإلكتروني</h4>
              <p className="text-gray-500">{CONTACT_INFO.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-10 rounded-3xl shadow-xl border border-accent">
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('تم استلام رسالتك بنجاح!'); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-primary mb-2">الاسم</label>
              <input type="text" className="w-full p-4 bg-accent/50 rounded-xl outline-none focus:ring-2 focus:ring-secondary border-none" placeholder="الاسم الكامل" />
            </div>
            <div>
              <label className="block text-sm font-bold text-primary mb-2">البريد الإلكتروني</label>
              <input type="email" className="w-full p-4 bg-accent/50 rounded-xl outline-none focus:ring-2 focus:ring-secondary border-none" placeholder="email@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-primary mb-2">الموضوع</label>
            <input type="text" className="w-full p-4 bg-accent/50 rounded-xl outline-none focus:ring-2 focus:ring-secondary border-none" placeholder="كيف يمكننا مساعدتك؟" />
          </div>
          <div>
            <label className="block text-sm font-bold text-primary mb-2">الرسالة</label>
            <textarea rows={5} className="w-full p-4 bg-accent/50 rounded-xl outline-none focus:ring-2 focus:ring-secondary border-none" placeholder="اكتب رسالتك هنا..."></textarea>
          </div>
          <button className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-opacity-95 transition-all shadow-lg text-lg">ارسال الرسالة</button>
        </form>
      </div>
    </div>
  </div>
);

export default App;
