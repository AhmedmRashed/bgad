import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import kitchenImage from '@/assets/kitchen-hero.jpg';

const Kitchens = () => {
  const { language } = useLanguage();

  const kitchenTypes = [
    {
      title: language === 'ar' ? 'مطابخ مودرن' : 'Modern Kitchens',
      description:
        language === 'ar'
          ? 'تصاميم عصرية بخطوط أنيقة وألوان جريئة'
          : 'Contemporary designs with sleek lines and bold colors',
    },
    {
      title: language === 'ar' ? 'مطابخ كلاسيك' : 'Classic Kitchens',
      description:
        language === 'ar'
          ? 'أناقة الماضي مع جودة الحاضر'
          : 'Timeless elegance with modern quality',
    },
    {
      title: language === 'ar' ? 'مطابخ PVC' : 'PVC Kitchens',
      description:
        language === 'ar'
          ? 'مقاومة للرطوبة وسهلة التنظيف'
          : 'Moisture resistant and easy to clean',
    },
    {
      title: language === 'ar' ? 'مطابخ أكريليك' : 'Acrylic Kitchens',
      description:
        language === 'ar'
          ? 'لمعان عالي وألوان زاهية'
          : 'High gloss finish with vibrant colors',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0">
          <img
            src={kitchenImage}
            alt="Kitchens"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            {language === 'ar' ? 'المطابخ' : 'Kitchens'}
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto">
            {language === 'ar'
              ? 'تصاميم مبتكرة تجمع بين الجمال والعملية'
              : 'Innovative designs combining beauty and functionality'}
          </p>
        </div>
      </section>

      {/* Kitchen Types */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {kitchenTypes.map((type, index) => (
              <div
                key={index}
                className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={kitchenImage}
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
              {language === 'ar' ? 'مميزات مطابخنا' : 'Our Kitchen Features'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'تصاميم متنوعة' : 'Diverse Designs'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'مئات التصاميم للاختيار' : 'Hundreds of designs to choose from'}
                </p>
              </div>
              <div className="bg-card p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">⚙️</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'تقنية CNC' : 'CNC Technology'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'دقة متناهية في التنفيذ' : 'Ultimate precision in execution'}
                </p>
              </div>
              <div className="bg-card p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'جودة عالية' : 'High Quality'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'خامات مستوردة ومحلية' : 'Imported and local materials'}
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

export default Kitchens;
