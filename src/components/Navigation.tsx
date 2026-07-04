'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

const Navigation = () => {
  const { cart } = useCart();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-slate-900 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          AstroMerchant
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/" className="hover:text-blue-400 transition-colors">
            Products
          </Link>
          <Link href="/cart" className="relative hover:text-blue-400 transition-colors">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-4 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
