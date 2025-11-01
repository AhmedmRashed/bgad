import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import dressingImage from '@/assets/dressing-hero.jpg';

const Dressing = () => {
  const { language } = useLanguage();

  const dressingTypes = [
    {
      title: language === 'ar' ? 'دريسينج مودرن' : 'Modern Dressing',
      description:
        language === 'ar'
          ? 'تصاميم عصرية مع إضاءة مخفية'
          : 'Modern designs with hidden lighting',
    },
    {
      title: language === 'ar' ? 'دريسينج كلاسيك' : 'Classic Dressing',
      description:
        language === 'ar'
          ? 'فخامة تقليدية بلمسة عصرية'
          : 'Traditional luxury with modern touch',
    },
    {
      title: language === 'ar' ? 'دريسينج مخصص' : 'Custom Dressing',
      description:
        language === 'ar'
          ? 'تصميم خاص حسب المساحة والذوق'
          : 'Custom design based on space and taste',
    },
    {
      title: language === 'ar' ? 'دريسينج منزلق' : 'Sliding Dressing',
      description:
        language === 'ar'
          ? 'أبواب منزلقة لتوفير المساحة'
          : 'Sliding doors for space saving',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0">
          <img
            src={dressingImage}
            alt="Dressing Rooms"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            {language === 'ar' ? 'غرف الدريسينج' : 'Dressing Rooms'}
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            {language === 'ar'
              ? 'مساحات تخزين أنيقة ومنظمة'
              : 'Elegant and organized storage spaces'}
          </p>
        </div>
      </section>

      {/* Dressing Types */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dressingTypes.map((type, index) => (
              <div
                key={index}
                className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dressingImage}
                    alt={type.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{type.title}</h3>
                  <p className="text-muted-foreground">{type.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">
              {language === 'ar' ? 'مميزات غرف الدريسينج' : 'Dressing Room Features'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">📐</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'تصميم ذكي' : 'Smart Design'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'استغلال أمثل للمساحة' : 'Optimal space utilization'}
                </p>
              </div>
              <div className="bg-card p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">💡</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'إضاءة مدمجة' : 'Built-in Lighting'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'إضاءة LED موفرة للطاقة' : 'Energy-efficient LED lighting'}
                </p>
              </div>
              <div className="bg-card p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'تنظيم مثالي' : 'Perfect Organization'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'أدراج وأرفف متعددة' : 'Multiple drawers and shelves'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dressing;
