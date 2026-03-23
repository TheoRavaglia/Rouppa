import { Header } from '../../components/common/Header';
import { Footer } from '../../components/common/Footer';
import { Store, Sparkles, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { StatsBar } from './components/StatsBar';
import { FeatureList } from './components/FeatureList';
import { CategoryCard } from './components/CategoryCard';
import { useAuth } from '../../contexts/AuthContext';

interface HomePageProps {
  onNavigate?: (path: string) => void;
  currentPage?: string;
}

export default function HomePage({ onNavigate, currentPage = '/' }: HomePageProps) {
  const { user } = useAuth();

  const handleNavigation = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    }
  };

  // Auto-scroll carousel with groups
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentGroup, setCurrentGroup] = useState(0);
  const IMAGES_PER_GROUP = 3;
  
  const collections = [
    {
      title: 'Spring Collection 2026',
      description: 'Vibrant colors and fresh styles for the new season',
      image: 'https://theimpression.com/wp-content/uploads/2024/05/ILLIT-scaled.jpg',
      color: 'var(--rouppa-primary)',
    },
    {
      title: 'Urban Streetwear',
      description: 'Contemporary designs for the modern fashion lover',
      image: 'https://images.squarespace-cdn.com/content/v1/61effef73220bd6c2c8053d5/388a47f5-f0f0-4d90-bb12-13b1c00ef70f/Acne_People_Bladee_1x19.jpg',
      color: 'var(--rouppa-accent-caramel)',
    },
    {
      title: 'Vintage Classics',
      description: 'Timeless pieces with character and history',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200',
      color: 'var(--rouppa-accent-caramel)',
    },
    {
      title: 'Premium Essentials',
      description: 'Quality basics for your everyday wardrobe',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200',
      color: 'var(--rouppa-primary)',
    },
    {
      title: 'Summer Vibes',
      description: 'Light fabrics and bright colors for sunny days',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200',
      color: 'var(--rouppa-accent-caramel)',
    },
    {
      title: 'Winter Collection',
      description: 'Cozy and warm pieces for the cold season',
      image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=1200',
      color: 'var(--rouppa-primary)',
    },
  ];

  const totalGroups = Math.ceil(collections.length / IMAGES_PER_GROUP);
  
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let scrollInterval: ReturnType<typeof setInterval>;

    const startAutoScroll = () => {
      scrollInterval = setInterval(() => {
        setCurrentGroup((prev) => {
          const nextGroup = (prev + 1) % totalGroups;
          return nextGroup;
        });
      }, 5000);
    };

    startAutoScroll();

    return () => {
      clearInterval(scrollInterval);
    };
  }, [totalGroups]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    
    // Scroll to the current group
    const scrollPosition = currentGroup * carousel.clientWidth;
    carousel.scrollTo({
      left: scrollPosition,
      behavior: 'smooth'
    });
  }, [currentGroup]);

  const scrollToGroup = (groupIndex: number) => {
    setCurrentGroup(groupIndex);
  };

  const nextGroup = () => {
    setCurrentGroup((prev) => (prev + 1) % totalGroups);
  };

  const prevGroup = () => {
    setCurrentGroup((prev) => (prev === 0 ? totalGroups - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--rouppa-background-beige)' }}>
      <Header 
        user={user} 
        notificationsCount={3} 
        currentPage={currentPage}
        onNavigate={onNavigate}
      />

      {/* Hero Section - Centered and Improved */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920"
            alt="Fashion Hero"
            className="w-full h-full object-cover"
          />
          {/* Simple Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
          <div className="max-w-3xl text-center">
            <div className="mb-6 flex justify-center">
              <span 
                className="inline-block px-6 py-2 rounded-full text-sm uppercase tracking-widest font-semibold text-white"
                style={{ backgroundColor: 'rgba(213, 52, 52, 0.3)', backdropFilter: 'blur(10px)' }}
              >
                New Season
              </span>
            </div>
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white drop-shadow-2xl leading-tight"
              style={{
                fontFamily: "var(--rouppa-title-font)",
              }}
            >
              Rouppa
            </h1>
            <p className="text-2xl md:text-3xl mb-4 text-white/95 font-light">
              Fashion Redefined
            </p>
            <p className="text-lg md:text-xl mb-8 text-white/85 max-w-2xl leading-relaxed mx-auto">
              Discover the perfect blend of premium fashion and sustainable style. Your destination for authentic designer pieces and unique vintage finds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => handleNavigation('/catalog')}
                className="px-8 py-4 rounded-lg font-semibold text-lg transition hover:opacity-90 flex items-center justify-center gap-2 shadow-xl"
                style={{ backgroundColor: 'var(--rouppa-primary)', color: 'white' }}
              >
                Explore Shop
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => handleNavigation('/thrift')}
                className="px-8 py-4 rounded-lg font-semibold text-lg transition border-2 hover:bg-white/10 flex items-center justify-center gap-2 text-white border-white backdrop-blur-sm"
              >
                Thrift Store
                <Sparkles className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[rgb(254,243,213)] to-transparent"></div>
      </section>

      {/* Official Shop Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image */}
              <div className="relative h-80 lg:h-[500px]">
                <img
                  src="https://images.unsplash.com/photo-1764779169348-353c6d99dbd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwc3tvcnUlMjBpbnRlcmlvcnxlbnwxfHx8fDE3Njg3NTIxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Official Shop"
                  className="w-full h-full object-cover"
                />
                <div 
                  className="absolute top-6 left-6 px-4 py-2 rounded-full font-semibold flex items-center gap-2"
                  style={{ backgroundColor: 'var(--rouppa-primary)', color: 'white' }}
                >
                  <Store className="h-5 w-5" />
                  <span style={{ color: 'white' }}>Official Shop</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 
                  className="text-3xl md:text-4xl font-bold mb-4"
                  style={{ 
                    color: 'var(--rouppa-earthy-red)',
                    fontFamily: "var(--rouppa-title-font)",
                  }}
                >
                  Premium Fashion Collection
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Discover the finest selection from verified premium brands and boutiques. 
                  Each store is carefully curated to bring you authentic, high-quality fashion pieces.
                </p>
                
                {/* Stats Bar */}
                <StatsBar
                  stats={[
                    { value: '500+', label: 'Brands', color: 'var(--rouppa-primary)' },
                    { value: '50K+', label: 'Products', color: 'var(--rouppa-primary)' },
                    { value: '100%', label: 'Verified', color: 'var(--rouppa-primary)' },
                  ]}
                />
                
                <FeatureList
                  features={[
                    { color: 'var(--rouppa-primary)', text: 'Authentic designer brands' },
                    { color: 'var(--rouppa-primary)', text: 'Latest fashion trends' },
                    { color: 'var(--rouppa-primary)', text: 'Premium quality guarantee' },
                    { color: 'var(--rouppa-primary)', text: 'Verified official stores' },
                  ]}
                />

                <button
                  onClick={() => handleNavigation('/catalog')}
                  className="px-8 py-4 rounded-lg font-semibold text-lg transition hover:opacity-90 flex items-center justify-center gap-2 self-start"
                  style={{ backgroundColor: 'var(--rouppa-primary)', color: 'white' }}
                >
                  Explore Shop
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thrift Store Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Content - Order First on Mobile, Second on Desktop */}
              <div className="p-8 lg:p-12 flex flex-col justify-center order-2 lg:order-1">
                <h2 
                  className="text-3xl md:text-4xl font-bold mb-4"
                  style={{ 
                    color: 'var(--rouppa-accent-caramel)',
                    fontFamily: "var(--rouppa-title-font)",
                  }}
                >
                  Sustainable Thrift Marketplace
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Find unique vintage pieces and pre-loved fashion from individual sellers. 
                  Shop sustainably while discovering one-of-a-kind items with character and history.
                </p>
                
                {/* Stats Bar */}
                <StatsBar
                  stats={[
                    { value: '10K+', label: 'Sellers', color: 'var(--rouppa-accent-caramel)' },
                    { value: '30K+', label: 'Items', color: 'var(--rouppa-accent-caramel)' },
                    { value: '-70%', label: 'CO₂ Saved', color: 'var(--rouppa-accent-caramel)' },
                  ]}
                />
                
                <FeatureList
                  features={[
                    { color: 'var(--rouppa-accent-caramel)', text: 'Unique vintage finds' },
                    { color: 'var(--rouppa-accent-caramel)', text: 'Eco-friendly shopping' },
                    { color: 'var(--rouppa-accent-caramel)', text: 'Affordable prices' },
                    { color: 'var(--rouppa-accent-caramel)', text: 'Support individual sellers' },
                  ]}
                />

                <button
                  onClick={() => handleNavigation('/thrift')}
                  className="px-8 py-4 rounded-lg font-semibold text-lg transition hover:opacity-90 flex items-center justify-center gap-2 self-start"
                  style={{ backgroundColor: 'var(--rouppa-accent-caramel)', color: 'white' }}
                >
                  Browse Thrift Store
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>

              {/* Image - Order Second on Mobile, First on Desktop */}
              <div className="relative h-80 lg:h-[500px] order-1 lg:order-2">
                <img
                  src="https://images.unsplash.com/photo-1713261749235-901031087be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb24lMjBjb25jZXB0fGVufDF8fHx8MTc2ODg1ODM2Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Thrift Store"
                  className="w-full h-full object-cover"
                />
                <div 
                  className="absolute top-6 right-6 px-4 py-2 rounded-full text-white font-semibold flex items-center gap-2"
                  style={{ backgroundColor: 'var(--rouppa-accent-caramel)' }}
                >
                  <Sparkles className="h-5 w-5" />
                  Thrift Store
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 
              className="text-4xl font-bold mb-4" 
              style={{ 
                color: 'var(--rouppa-earthy-red)',
                fontFamily: "var(--rouppa-title-font)",
              }}
            >
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our diverse collection across different fashion categories
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400' },
              { name: 'Outerwear', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400' },
              { name: 'Tops', image: 'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=400' },
              { name: 'Bottoms', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400' },
            ].map((category, index) => (
              <CategoryCard
                key={index}
                name={category.name}
                image={category.image}
                onClick={() => handleNavigation('/catalog')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Collections Carousel - Grouped Display */}
      <section className="py-16 overflow-hidden relative">
        <div className="container mx-auto px-4 mb-8">
          <div className="text-center mb-12">
            <h2 
              className="text-4xl font-bold mb-4" 
              style={{ 
                color: 'var(--rouppa-accent-caramel)',
                fontFamily: "var(--rouppa-title-font)",
              }}
            >
              Featured Collections
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our curated collections and latest fashion trends
            </p>
          </div>
        </div>

        {/* Carousel Navigation Buttons */}
        <button
          onClick={prevGroup}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 rounded-full p-3 hover:opacity-80 transition shadow-lg border-2"
          style={{ 
            backgroundColor: 'rgba(70, 38, 20, 0.5)',
            borderColor: 'rgb(70, 38, 20)',
            color: 'rgb(70, 38, 20)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextGroup}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 rounded-full p-3 hover:opacity-80 transition shadow-lg border-2"
          style={{ 
            backgroundColor: 'rgba(70, 38, 20, 0.5)',
            borderColor: 'rgb(70, 38, 20)',
            color: 'rgb(70, 38, 20)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div 
          ref={carouselRef}
          className="overflow-x-hidden"
        >
          <div className="flex transition-transform duration-500">
            {Array.from({ length: totalGroups }).map((_, groupIndex) => (
              <div 
                key={groupIndex}
                className="w-full flex-shrink-0 flex gap-6 px-4 justify-center"
              >
                {collections.slice(groupIndex * IMAGES_PER_GROUP, (groupIndex + 1) * IMAGES_PER_GROUP).map((collection, index) => (
                  <div
                    key={groupIndex * IMAGES_PER_GROUP + index}
                    className="w-[85vw] md:w-[400px] lg:w-[450px]"
                  >
                    <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden group cursor-pointer shadow-xl bg-white">
                      <div className="w-full h-full flex items-center justify-center p-4">
                        <img
                          src={collection.image}
                          alt={collection.title}
                          className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div 
                        className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
                        style={{ 
                          background: `linear-gradient(to top, ${collection.color}, transparent)`,
                          opacity: 0.3,
                        }}
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-8 text-white bg-gradient-to-t from-black/80 to-transparent">
                        <h3 
                          className="text-3xl font-bold mb-2"
                          style={{ fontFamily: "var(--rouppa-title-font)" }}
                        >
                          {collection.title}
                        </h3>
                        <p className="text-lg text-white/90 mb-4">{collection.description}</p>
                        <button
                          onClick={() => handleNavigation('/catalog')}
                          className="px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
                          style={{ backgroundColor: collection.color, color: 'white' }}
                        >
                          Explore Collection
                          <ArrowRight className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Indicators - Only 2 dots for 2 groups */}
        <div className="flex justify-center gap-3 mt-8">
          {Array.from({ length: totalGroups }).map((_, groupIndex) => (
            <button
              key={groupIndex}
              onClick={() => scrollToGroup(groupIndex)}
              className="w-3 h-3 rounded-full transition-all cursor-pointer hover:scale-125"
              style={{ 
                backgroundColor: 'var(--rouppa-earthy-red)',
                opacity: groupIndex === currentGroup ? 1 : 0.3,
              }}
            />
          ))}
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}