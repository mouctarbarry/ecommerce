'use client';

import { ShoppingCart, Check } from 'lucide-react';
import { useState, useCallback } from 'react';
import { useCart } from '@/components/cart-provider';
import type { Product } from '@/data/products';

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = useCallback(() => {
    addItem(product);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 1500);
  }, [addItem, product]);

  return (
    <button
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
    >
      {added ? (
        <>
          <Check className="h-4 w-4" />
          Ajoute !
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4" />
          Ajouter au panier
        </>
      )}
    </button>
  );
}
