import React from 'react';
import { Product } from '../types';
import { Button } from './Button';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  cartQuantity?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, cartQuantity = 0 }) => {
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock < 5 && product.stock > 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold uppercase">Out of Stock</span>
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="text-xs text-green-600 font-medium mb-1 uppercase tracking-wide">{product.category}</div>
        <h3 className="font-bold text-lg text-gray-800 mb-1 leading-tight">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-3">{product.unit}</p>
        
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-xl font-bold text-green-700">Rs. {product.price}</span>
          {isLowStock && <span className="text-xs text-orange-500 font-medium">Only {product.stock} left!</span>}
        </div>

        <div className="mt-4">
          <Button 
            fullWidth 
            onClick={() => onAddToCart(product)}
            disabled={isOutOfStock || cartQuantity >= product.stock}
            variant={cartQuantity > 0 ? "secondary" : "primary"}
          >
            <ShoppingCart size={18} />
            {cartQuantity > 0 ? `Added (${cartQuantity})` : "Add to Cart"}
          </Button>
        </div>
      </div>
    </div>
  );
};