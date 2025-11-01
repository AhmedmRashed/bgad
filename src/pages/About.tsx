import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import cncImage from '@/assets/cnc-technology.jpg';

const About = () => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="py-32 mt-20">
        <div className="container mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{t('about.title')}</h1>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="animate-slide-in-left">
              <img
                src={cncImage}
                alt="CNC Technology"
                className="rounded-3xl shadow-2xl w-full"
              />
            </div>
            <div className="space-y-6 animate-slide-in-right">
              <h2 className="text-3xl font-bold">
                {language === 'ar' ? 'قصتنا' : 'Our Story'}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('about.description')}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {language === 'ar'
                  ? 'نفخر بتقديم خدمات متكاملة من التصميم والتصنيع والتركيب، مع ضمان الجودة والمتابعة الدقيقة لكل مشروع. فريقنا المتخصص يعمل على تحويل رؤيتك إلى واقع ملموس.'
                  : 'We are proud to provide comprehensive services from design, manufacturing to installation, with quality assurance and precise follow-up for every project. Our specialized team works to turn your vision into tangible reality.'}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="text-center p-8 bg-card rounded-2xl shadow-lg animate-scale-in">
              <div className="text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-xl text-muted-foreground">{t('about.experience')}</div>
            </div>
            <div className="text-center p-8 bg-card rounded-2xl shadow-lg animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-xl text-muted-foreground">{t('about.projects')}</div>
            </div>
            <div className="text-center p-8 bg-card rounded-2xl shadow-lg animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-5xl font-bold text-primary mb-2">100%</div>
              <div className="text-xl text-muted-foreground">{t('about.clients')}</div>
            </div>
          </div>

          {/* Values */}
          <div className="bg-muted/30 rounded-3xl p-12">
            <h2 className="text-3xl font-bold mb-8 text-center">
              {language === 'ar' ? 'قيمنا' : 'Our Values'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'الجودة' : 'Quality'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'نلتزم بأعلى معايير الجودة' : 'Committed to highest quality standards'}
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">💡</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'الابتكار' : 'Innovation'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'نستخدم أحدث التقنيات' : 'Using latest technologies'}
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'الثقة' : 'Trust'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'نبني علاقات طويلة الأمد' : 'Building long-term relationships'}
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="font-bold mb-2">
                  {language === 'ar' ? 'السرعة' : 'Speed'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'التسليم في الوقت المحدد' : 'On-time delivery'}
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

export default About;
