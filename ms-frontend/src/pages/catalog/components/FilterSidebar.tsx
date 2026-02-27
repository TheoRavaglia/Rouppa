import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';

interface FilterSidebarProps {
  isThrift?: boolean;
  onFilterChange?: (filters: any) => void;
}

export function FilterSidebar({ isThrift = false, onFilterChange }: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedCondition, setSelectedCondition] = useState<string>('all');

  const categories = [
    'All',
    'Dresses',
    'Tops',
    'Bottoms',
    'Outerwear',
    'Accessories',
    'Shoes',
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const conditions = ['All', 'New', 'Like New', 'Good', 'Fair'];

  const toggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b">
        <h2 className="text-xl font-semibold" style={{ color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }}>
          Filters
        </h2>
        <button className="text-sm hover:underline text-gray-500 hover:text-gray-700">
          Clear All
        </button>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <h3 
          className="font-semibold mb-3" 
          style={{ 
            color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)',
            fontFamily: "var(--rouppa-title-font)",
          }}
        >
          Category
        </h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="category"
                value={category.toLowerCase()}
                checked={selectedCategory === category.toLowerCase()}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-4 h-4"
                style={{ accentColor: isThrift ? 'rgb(182,101,47)' : 'rgb(165,42,42)' }}
              />
              <span className="text-sm group-hover:transition" style={{ color: 'rgb(70, 38, 20)' }}>
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h3 
          className="font-semibold mb-3" 
          style={{ 
            color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)',
            fontFamily: "var(--rouppa-title-font)",
          }}
        >
          Price Range
        </h3>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="500"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
            className="w-full accent-[rgb(70,38,20)]"
          />
          <div className="flex justify-between text-sm">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Size Filter */}
      <div className="mb-6">
        <h3 
          className="font-semibold mb-3" 
          style={{ 
            color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)',
            fontFamily: "var(--rouppa-title-font)",
          }}
        >
          Size
        </h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className="px-4 py-2 text-sm rounded-md transition"
              style={{
                backgroundColor: selectedSizes.includes(size)
                  ? (isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)')
                  : 'white',
                color: selectedSizes.includes(size) ? 'white' : (isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)'),
                border: `1px solid ${isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)'}`,
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div className="mb-6">
        <h3 
          className="font-semibold mb-3" 
          style={{ 
            color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)',
            fontFamily: "var(--rouppa-title-font)",
          }}
        >
          Color
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            className="px-4 py-2 text-sm rounded-md transition"
            style={{
              backgroundColor: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)',
              color: 'white',
              border: `1px solid ${isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)'}`,
            }}
          >
            Red
          </button>
          <button
            className="px-4 py-2 text-sm rounded-md transition"
            style={{
              backgroundColor: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)',
              color: 'white',
              border: `1px solid ${isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)'}`,
            }}
          >
            Blue
          </button>
          <button
            className="px-4 py-2 text-sm rounded-md transition"
            style={{
              backgroundColor: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)',
              color: 'white',
              border: `1px solid ${isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)'}`,
            }}
          >
            Green
          </button>
        </div>
      </div>

      {/* Brand Filter - Only for Official Shop */}
      {!isThrift && (
        <div className="mb-6">
          <h3 
            className="font-semibold mb-3" 
            style={{ 
              color: 'var(--rouppa-primary)',
              fontFamily: "var(--rouppa-title-font)",
            }}
          >
            Brand
          </h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4"
                style={{ accentColor: 'rgb(165,42,42)' }}
              />
              <span className="text-sm group-hover:transition" style={{ color: 'rgb(70, 38, 20)' }}>
                Brand A
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4"
                style={{ accentColor: 'rgb(165,42,42)' }}
              />
              <span className="text-sm group-hover:transition" style={{ color: 'rgb(70, 38, 20)' }}>
                Brand B
              </span>
            </label>
          </div>
        </div>
      )}

      {/* Condition Filter - Only for Thrift */}
      {isThrift && (
        <div className="mb-6">
          <h3 
            className="font-semibold mb-3" 
            style={{ 
              color: 'var(--rouppa-accent-caramel)',
              fontFamily: "var(--rouppa-title-font)",
            }}
          >
            Condition
          </h3>
          <div className="space-y-2">
            {conditions.map((condition) => (
              <label key={condition} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="condition"
                  value={condition.toLowerCase()}
                  checked={selectedCondition === condition.toLowerCase()}
                  onChange={(e) => setSelectedCondition(e.target.value)}
                  className="w-4 h-4 accent-[rgb(182,101,47)]"
                />
                <span className="text-sm group-hover:text-[rgb(182,101,47)] transition">
                  {condition}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Apply Button */}
      <button
        className="w-full py-3 rounded-md font-semibold text-white transition hover:opacity-90"
        style={{ backgroundColor: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }}
      >
        Apply Filters
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 p-4 rounded-full shadow-lg z-40"
        style={{ backgroundColor: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)', color: 'white' }}
      >
        <SlidersHorizontal className="h-6 w-6" />
      </button>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50">
          <div
            className="absolute right-0 top-0 h-full w-80 p-6 overflow-y-auto"
            style={{ backgroundColor: 'rgb(254, 243, 213)' }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold" style={{ color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }}>
                Filters
              </h2>
              <button onClick={() => setMobileOpen(false)}>
                <X className="h-6 w-6" style={{ color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }} />
              </button>
            </div>
            <FilterContent />
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-20 bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <SlidersHorizontal className="h-5 w-5" style={{ color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }} />
            <h2 className="text-lg font-semibold" style={{ color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }}>
              Filters
            </h2>
          </div>
          <FilterContent />
        </div>
      </aside>
    </>
  );
}