import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  ar: {
    // Navbar
    'nav.home': 'الرئيسية',
    'nav.kitchens': 'المطابخ',
    'nav.dressing': 'الدريسينج',
    'nav.about': 'من نحن',
    'nav.contact': 'تواصل معنا',
    'nav.shop': 'المتجر',
    
    // Hero
    'hero.title': 'بجاد للأخشاب والألومنيوم',
    'hero.subtitle': 'رائدة في صناعة المطابخ والأثاث، نقدم حلولًا مبتكرة بتقنيات حديثة وماكينة CNC لضمان جودة ودقة عالية',
    'hero.cta': 'اطلب تصميمك الآن',
    'hero.contact': 'تواصل معنا',
    
    // Features
    'features.title': 'لماذا بجاد؟',
    'features.quality.title': 'جودة عالية',
    'features.quality.desc': 'نستخدم أفضل الخامات المحلية والمستوردة',
    'features.technology.title': 'تقنية CNC',
    'features.technology.desc': 'دقة متناهية في التصنيع والتشطيب',
    'features.design.title': 'تصاميم مبتكرة',
    'features.design.desc': 'فريق متخصص في التصميم العصري والكلاسيكي',
    'features.service.title': 'خدمة متميزة',
    'features.service.desc': 'متابعة دقيقة من التصميم حتى التركيب',
    
    // Products
    'products.title': 'منتجاتنا',
    'products.kitchens': 'المطابخ',
    'products.dressing': 'الدريسينج',
    'products.furniture': 'الأثاث المكتبي',
    'products.view': 'عرض المزيد',
    
    // About
    'about.title': 'من نحن',
    'about.description': 'شركة بجاد للأخشاب والألومنيوم، رائدة في مجال تصنيع وتركيب المطابخ والدريسينج والأثاث المكتبي في الإسكندرية. نستخدم أحدث تقنيات CNC لضمان الدقة والجودة العالية في جميع منتجاتنا.',
    'about.experience': 'سنوات من الخبرة',
    'about.projects': 'مشروع منجز',
    'about.clients': 'عميل راضٍ',
    
    // Contact
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'نحن هنا للإجابة على استفساراتك',
    'contact.name': 'الاسم',
    'contact.phone': 'رقم الهاتف',
    'contact.message': 'الرسالة',
    'contact.send': 'إرسال',
    'contact.address': 'العنوان',
    'contact.addressValue': 'الإسكندرية - المعمورة - وصلة المحمودية الجديدة',
    'contact.phoneLabel': 'الهاتف',
    'contact.email': 'البريد الإلكتروني',
    
    // Footer
    'footer.about': 'شركة بجاد متخصصة في تصميم وتنفيذ المطابخ والدريسينج والأثاث باستخدام أحدث التقنيات.',
    'footer.links': 'روابط سريعة',
    'footer.contactUs': 'تواصل معنا',
    'footer.rights': 'جميع الحقوق محفوظة',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.kitchens': 'Kitchens',
    'nav.dressing': 'Dressing Rooms',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.shop': 'Shop',
    
    // Hero
    'hero.title': 'BEGAD Wood & Aluminum',
    'hero.subtitle': 'Leader in kitchen and furniture manufacturing, offering innovative solutions with modern CNC technology for high quality and precision',
    'hero.cta': 'Request Your Design',
    'hero.contact': 'Contact Us',
    
    // Features
    'features.title': 'Why BEGAD?',
    'features.quality.title': 'High Quality',
    'features.quality.desc': 'Using the finest local and imported materials',
    'features.technology.title': 'CNC Technology',
    'features.technology.desc': 'Ultimate precision in manufacturing and finishing',
    'features.design.title': 'Innovative Designs',
    'features.design.desc': 'Specialized team in modern and classic design',
    'features.service.title': 'Premium Service',
    'features.service.desc': 'Precise follow-up from design to installation',
    
    // Products
    'products.title': 'Our Products',
    'products.kitchens': 'Kitchens',
    'products.dressing': 'Dressing Rooms',
    'products.furniture': 'Office Furniture',
    'products.view': 'View More',
    
    // About
    'about.title': 'About Us',
    'about.description': 'BEGAD Wood & Aluminum Company, leader in manufacturing and installing kitchens, dressing rooms, and office furniture in Alexandria. We use the latest CNC technology to ensure precision and high quality in all our products.',
    'about.experience': 'Years of Experience',
    'about.projects': 'Completed Projects',
    'about.clients': 'Satisfied Clients',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We are here to answer your inquiries',
    'contact.name': 'Name',
    'contact.phone': 'Phone Number',
    'contact.message': 'Message',
    'contact.send': 'Send',
    'contact.address': 'Address',
    'contact.addressValue': 'Alexandria - El Maamora - New El Mahmodia Link',
    'contact.phoneLabel': 'Phone',
    'contact.email': 'Email',
    
    // Footer
    'footer.about': 'BEGAD Company specializes in designing and implementing kitchens, dressing rooms, and furniture using the latest technologies.',
    'footer.links': 'Quick Links',
    'footer.contactUs': 'Contact Us',
    'footer.rights': 'All Rights Reserved',
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
