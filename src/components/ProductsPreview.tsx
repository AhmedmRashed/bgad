import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import kitchenImage from '@/assets/kitchen-hero.jpg';
import dressingImage from '@/assets/dressing-hero.jpg';

const ProductsPreview = () => {
  const { t, language } = useLanguage();

  const products = [
    {
      title: t('products.kitchens'),
      image: kitchenImage,
      link: '/kitchens',
    },
    {
      title: t('products.dressing'),
      image: dressingImage,
      link: '/dressing',
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('products.title')}</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <Link
              key={index}
              to={product.link}
              className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 h-[500px] animate-scale-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="absolute inset-0">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-4">{product.title}</h3>
                <Button variant="secondary" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors rounded-full">
                  {t('products.view')}
                  <ArrowLeft className={`h-4 w-4 transition-transform group-hover:${language === 'ar' ? 'translate-x-1' : '-translate-x-1'} ${language === 'ar' ? 'mr-2' : 'ml-2'}`} />
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsPreview;
