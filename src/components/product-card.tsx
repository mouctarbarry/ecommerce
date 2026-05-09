import Link from 'next/link';
import type { Product } from '@/data/products';
import { formatPrice } from '@/data/products';
import { AddToCartButton } from '@/components/add-to-cart-button';

const BADGE_STYLES: Record<string, string> = {
  Populaire: 'bg-primary/10 text-primary',
  Nouveau: 'bg-green-500/10 text-green-600 dark:text-green-400',
  'Best-seller': 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <Link href={`/products/${product.slug}`} className="block p-6">
        <div className="mb-4 flex items-start justify-between">
          <span className="text-4xl">{product.image}</span>
          {product.badge ? (
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGE_STYLES[product.badge] ?? 'bg-secondary text-secondary-foreground'}`}
            >
              {product.badge}
            </span>
          ) : null}
        </div>

        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {product.category}
        </p>

        <h3 className="mb-2 font-mono text-lg font-bold tracking-tight group-hover:text-primary">
          {product.name}
        </h3>

        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <p className="font-mono text-2xl font-bold text-primary">
          {formatPrice(product.price)}
        </p>
      </Link>

      <div className="border-t border-border px-6 py-3">
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
