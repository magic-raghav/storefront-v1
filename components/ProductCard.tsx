import { Product } from '@/types';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.discount
    ? Math.round(product.price * (1 - product.discount.percentage / 100))
    : null;

  return (
    <Link href={`/products/${product._id}`}>
      <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-64 w-full overflow-hidden bg-gray-100">
          <Image
            src={product.images[0] || '/placeholder.png'}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.discount && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-bold">
              -{product.discount.percentage}%
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Out of Stock</span>
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-2">
            {product.name}
          </h3>
          
          <p className="text-sm text-gray-600 mb-2">{product.category}</p>
          
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center">
              <span className="text-yellow-400">★</span>
              <span className="text-sm ml-1">{product.ratings.average.toFixed(1)}</span>
            </div>
            <span className="text-sm text-gray-500">({product.ratings.count})</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {discount ? (
                <>
                  <span className="text-xl font-bold text-gray-900">${discount}</span>
                  <span className="text-sm text-gray-500 line-through">${product.price}</span>
                </>
              ) : (
                <span className="text-xl font-bold text-gray-900">${product.price}</span>
              )}
            </div>
            
            {product.stock > 0 && product.stock < 10 && (
              <span className="text-xs text-red-500">Only {product.stock} left</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
