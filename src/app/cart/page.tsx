'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/cart-provider';
import { formatPrice } from '@/data/products';
import { Footer } from '@/components/footer';

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <>
        <main className="mx-auto max-w-4xl px-4 py-20 text-center">
          <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
          <h1 className="mb-3 text-3xl font-bold">Votre panier est vide</h1>
          <p className="mb-8 text-muted-foreground">
            Parcourez nos produits et ajoutez vos articles preferes.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voir les produits
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold tracking-tight">Panier</h1>

        <div className="space-y-4">
          {items.map(({ product, quantity }) => (
            <div
              key={product.slug}
              className="flex items-center gap-6 rounded-xl border border-border bg-card p-6"
            >
              <span className="text-4xl">{product.image}</span>

              <div className="flex-1">
                <Link
                  href={`/products/${product.slug}`}
                  className="font-mono font-bold hover:text-primary"
                >
                  {product.name}
                </Link>
                <p className="text-sm text-muted-foreground">{product.category}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => { updateQuantity(product.slug, quantity - 1); }}
                  className="rounded-lg border border-border p-1.5 transition-colors hover:bg-secondary"
                  aria-label="Diminuer la quantite"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-mono font-bold">{quantity}</span>
                <button
                  onClick={() => { updateQuantity(product.slug, quantity + 1); }}
                  className="rounded-lg border border-border p-1.5 transition-colors hover:bg-secondary"
                  aria-label="Augmenter la quantite"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <p className="w-24 text-right font-mono font-bold">
                {formatPrice(product.price * quantity)}
              </p>

              <button
                onClick={() => { removeItem(product.slug); }}
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                aria-label="Supprimer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">Total</span>
            <span className="font-mono text-2xl font-bold text-primary">
              {formatPrice(totalPrice)}
            </span>
          </div>
          <button className="mt-4 w-full rounded-lg bg-primary py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Passer la commande
          </button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Demo — aucun paiement ne sera effectue
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
