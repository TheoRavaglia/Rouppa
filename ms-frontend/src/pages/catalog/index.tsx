import { Header } from '../../components/common/Header';
import { Footer } from '../../components/common/Footer';
import { FilterSidebar } from './components/FilterSidebar';
import { ProductGrid } from './components/ProductGrid';
import { Grid, List, ArrowUpDown, Store as StoreIcon, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface CatalogPageProps {
  isThrift?: boolean;
  onNavigate?: (path: string) => void;
  currentPage?: string;
}

export default function CatalogPage({ isThrift = false, onNavigate, currentPage }: CatalogPageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');

  // Mock user
  const mockUser = {
    role: 'user' as const,
    name: 'João Silva',
  };

  // Mock products data
  const mockProducts = isThrift
    ? [
        {
          id: '1',
          name: 'Vintage Leather Jacket',
          price: 89.99,
          originalPrice: 150.00,
          image: 'https://images.unsplash.com/photo-1760533091973-1262bf57d244?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwamFja2V0JTIwc3R5bGV8ZW58MXx8fHwxNzY4ODU3MjUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Outerwear',
          seller: 'Vintage Vibes Store',
          condition: 'Good',
          isThrift: true,
        },
        {
          id: '2',
          name: 'Classic Denim Jeans',
          price: 45.00,
          originalPrice: 80.00,
          image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3Njg4NTcyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Bottoms',
          seller: 'RetroThread',
          condition: 'Like New',
          isThrift: true,
        },
        {
          id: '3',
          name: 'Vintage Band T-Shirt',
          price: 25.00,
          image: 'https://images.unsplash.com/photo-1637228393246-c38a4b3d2011?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwdGhyaWZ0JTIwY2xvdGhlc3xlbnwxfHx8fDE3Njg4NTcyNDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Tops',
          seller: 'Second Chance Fashion',
          condition: 'Good',
          isThrift: true,
        },
        {
          id: '4',
          name: 'Retro Floral Dress',
          price: 55.00,
          originalPrice: 95.00,
          image: 'https://images.unsplash.com/photo-1761574028262-6d834741bfd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9ufGVufDF8fHx8MTc2ODc5Njk3NXww&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Dresses',
          seller: 'Vintage Vibes Store',
          condition: 'Like New',
          isThrift: true,
        },
        {
          id: '5',
          name: 'Classic Blazer',
          price: 65.00,
          image: 'https://images.unsplash.com/photo-1599012307530-d163bd04ecab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjBzdG9yZXxlbnwxfHx8fDE3Njg3MzQ2NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Outerwear',
          seller: 'RetroThread',
          condition: 'Good',
          isThrift: true,
        },
        {
          id: '6',
          name: 'Casual Striped Shirt',
          price: 30.00,
          originalPrice: 50.00,
          image: 'https://images.unsplash.com/photo-1651592440650-2c1dfddf3573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzaGlydCUyMHN0eWxlfGVufDF8fHx8MTc2ODg1NzI0OXww&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Tops',
          seller: 'Second Chance Fashion',
          condition: 'Like New',
          isThrift: true,
        },
        {
          id: '7',
          name: 'Vintage Wool Coat',
          price: 120.00,
          originalPrice: 200.00,
          image: 'https://images.unsplash.com/photo-1760533091973-1262bf57d244?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwamFja2V0JTIwc3R5bGV8ZW58MXx8fHwxNzY4ODU3MjUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Outerwear',
          seller: 'Vintage Vibes Store',
          condition: 'Good',
          isThrift: true,
        },
        {
          id: '8',
          name: 'Retro Summer Dress',
          price: 40.00,
          image: 'https://images.unsplash.com/photo-1761574028262-6d834741bfd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9ufGVufDF8fHx8MTc2ODc5Njk3NXww&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Dresses',
          seller: 'RetroThread',
          condition: 'Fair',
          isThrift: true,
        },
      ]
    : [
        {
          id: '11',
          name: 'Modern Elegant Dress',
          price: 129.99,
          image: 'https://images.unsplash.com/photo-1761574028262-6d834741bfd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9ufGVufDF8fHx8MTc2ODc5Njk3NXww&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Dresses',
          seller: 'Elegant Boutique',
        },
        {
          id: '12',
          name: 'Premium Casual Shirt',
          price: 79.99,
          originalPrice: 99.99,
          image: 'https://images.unsplash.com/photo-1651592440650-2c1dfddf3573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzaGlydCUyMHN0eWxlfGVufDF8fHx8MTc2ODg1NzI0OXww&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Tops',
          seller: 'Urban Style Co.',
        },
        {
          id: '13',
          name: 'Designer Denim Collection',
          price: 149.99,
          image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3Njg4NTcyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Bottoms',
          seller: 'Premium Denim',
        },
        {
          id: '14',
          name: 'Luxury Leather Jacket',
          price: 299.99,
          image: 'https://images.unsplash.com/photo-1760533091973-1262bf57d244?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwamFja2V0JTIwc3R5bGV8ZW58MXx8fHwxNzY4ODU3MjUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Outerwear',
          seller: 'Luxury Fashion House',
        },
        {
          id: '15',
          name: 'Contemporary Blazer',
          price: 189.99,
          originalPrice: 249.99,
          image: 'https://images.unsplash.com/photo-1599012307530-d163bd04ecab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjBzdG9yZXxlbnwxfHx8fDE3Njg3MzQ2NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Outerwear',
          seller: 'Elegant Boutique',
        },
        {
          id: '16',
          name: 'Sophisticated Evening Gown',
          price: 349.99,
          image: 'https://images.unsplash.com/photo-1761574028262-6d834741bfd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9ufGVufDF8fHx8MTc2ODc5Njk3NXww&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Dresses',
          seller: 'Luxury Fashion House',
        },
        {
          id: '17',
          name: 'Modern Fit Trousers',
          price: 119.99,
          image: 'https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGplYW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3Njg4NTcyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Bottoms',
          seller: 'Urban Style Co.',
        },
        {
          id: '18',
          name: 'Classic White Shirt',
          price: 89.99,
          originalPrice: 110.00,
          image: 'https://images.unsplash.com/photo-1651592440650-2c1dfddf3573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzaGlydCUyMHN0eWxlfGVufDF8fHx8MTc2ODg1NzI0OXww&ixlib=rb-4.1.0&q=80&w=1080',
          category: 'Tops',
          seller: 'Premium Denim',
        },
      ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'rgb(254, 243, 213)' }}>
      <Header 
        user={mockUser} 
        notificationsCount={3} 
        currentPage={currentPage}
        onNavigate={onNavigate}
      />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header - Centered and Elegant */}
        <div className="mb-12 text-center">
          {/* Icon Badge */}
          <div className="flex justify-center mb-4">
            {isThrift ? (
              <div
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-medium shadow-md"
                style={{ backgroundColor: 'var(--rouppa-accent-caramel)' }}
              >
                <Sparkles className="h-4 w-4" />
                <span className="text-sm uppercase tracking-wider">Thrift Collection</span>
              </div>
            ) : (
              <div
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-medium shadow-md"
                style={{ backgroundColor: 'var(--rouppa-primary)' }}
              >
                <StoreIcon className="h-4 w-4" />
                <span className="text-sm uppercase tracking-wider">Official Store</span>
              </div>
            )}
          </div>

          {/* Main Title */}
          <h1 
            className="text-5xl font-bold mb-4"
            style={{ 
              color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-earthy-red)',
              fontFamily: "var(--rouppa-title-font)",
            }}
          >
            {isThrift ? 'Thrift Store' : 'Official Shop'}
          </h1>

          {/* Subtitle */}
          <p 
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'rgb(70, 38, 20, 0.7)' }}
          >
            {isThrift
              ? 'Discover unique pre-loved fashion from individual sellers'
              : 'Premium fashion from verified stores and boutiques'}
          </p>

          {/* Decorative Line */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <div 
              className="h-px w-20" 
              style={{ backgroundColor: isThrift ? 'rgba(182, 101, 47, 0.3)' : 'rgba(165, 42, 42, 0.3)' }}
            />
            <div 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }}
            />
            <div 
              className="h-px w-20" 
              style={{ backgroundColor: isThrift ? 'rgba(182, 101, 47, 0.3)' : 'rgba(165, 42, 42, 0.3)' }}
            />
          </div>
        </div>

        {/* Toolbar */}
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-semibold" style={{ color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }}>
              {mockProducts.length}
            </span>
            products found
          </div>

          <div className="flex items-center gap-4">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4 text-gray-500" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {/* View Toggle */}
            <div className="hidden sm:flex items-center gap-1 border rounded-md p-1" style={{ borderColor: 'rgb(182, 101, 47, 0.3)' }}>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition ${
                  viewMode === 'grid' 
                    ? 'text-white' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                style={viewMode === 'grid' ? { backgroundColor: 'rgb(70, 38, 20)' } : {}}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition ${
                  viewMode === 'list' 
                    ? 'text-white' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                style={viewMode === 'list' ? { backgroundColor: 'rgb(70, 38, 20)' } : {}}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex gap-8">
          <FilterSidebar isThrift={isThrift} />

          <main className="flex-1">
            <ProductGrid products={mockProducts} isThrift={isThrift} />

            {/* Pagination */}
            <div className="mt-12 flex justify-center gap-2">
              <button
                className="px-4 py-2 rounded-md border transition hover:bg-opacity-10"
                style={{ 
                  borderColor: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)', 
                  color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' 
                }}
              >
                Previous
              </button>
              {[1, 2, 3, 4].map((page) => (
                <button
                  key={page}
                  className="px-4 py-2 rounded-md transition"
                  style={{
                    backgroundColor: page === 1 
                      ? (isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)')
                      : 'white',
                    color: page === 1 ? 'white' : (isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)'),
                    border: `1px solid ${isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)'}`,
                  }}
                >
                  {page}
                </button>
              ))}
              <button
                className="px-4 py-2 rounded-md border transition hover:bg-opacity-10"
                style={{ 
                  borderColor: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)', 
                  color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' 
                }}
              >
                Next
              </button>
            </div>
          </main>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}