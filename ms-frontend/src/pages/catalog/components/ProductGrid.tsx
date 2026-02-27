import { Heart, ShoppingCart, Tag } from 'lucide-react';
import { useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  seller: string;
  condition?: string;
  isThrift?: boolean;
}

interface ProductGridProps {
  products: Product[];
  isThrift?: boolean;
}

export function ProductGrid({ products, isThrift = false }: ProductGridProps) {
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
        >
          {/* Product Image */}
          <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Thrift Badge */}
            {isThrift && product.condition && (
              <div
                className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: 'rgb(90, 29, 0)', color: 'white' }}
              >
                {product.condition}
              </div>
            )}

            {/* Discount Badge */}
            {product.originalPrice && product.originalPrice > product.price && (
              <div
                className="absolute top-3 right-3 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                style={{ backgroundColor: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }}
              >
                <Tag className="h-3 w-3" />
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </div>
            )}

            {/* Favorite Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleFavorite(product.id);
              }}
              className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                ...(isThrift && product.originalPrice
                  ? { top: '3.5rem' }
                  : {}),
              }}
            >
              <Heart
                className={`h-5 w-5 transition-colors ${
                  favorites.includes(product.id)
                    ? 'fill-red-500 text-red-500'
                    : 'text-gray-600'
                }`}
              />
            </button>

            {/* Quick Add to Cart */}
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                className="w-full py-3 rounded-md font-semibold flex items-center justify-center gap-2 hover:bg-opacity-90 transition"
                style={{ backgroundColor: 'rgb(90, 29, 0)', color: 'white' }}
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            <p className="text-xs text-gray-500 mb-1">{product.seller}</p>
            <h3 className="font-semibold mb-2 line-clamp-2 min-h-[2.5rem]">
              {product.name}
            </h3>

            <div className="flex items-center gap-2">
              <span
                className="text-lg font-bold"
                style={{ color: isThrift ? 'var(--rouppa-accent-caramel)' : 'var(--rouppa-primary)' }}
              >
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-xs text-gray-500 mt-1">{product.category}</p>
          </div>
        </div>
      ))}
    </div>
  );
}