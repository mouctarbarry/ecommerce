import { PRODUCTS, CATEGORIES } from '@/data/products';
import { ProductCard } from '@/components/product-card';
import { Footer } from '@/components/footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Produits — DevShop',
  description: 'Parcourez notre catalogue de materiel et accessoires pour developpeurs.',
};

export default function ProductsPage() {
  return (
    <>
      <main className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="mb-2 text-4xl font-bold tracking-tight">Tous les produits</h1>
        <p className="mb-10 text-muted-foreground">
          {PRODUCTS.length} produits dans {CATEGORIES.length} categories
        </p>

        {CATEGORIES.map((category) => {
          const categoryProducts = PRODUCTS.filter((p) => p.category === category);
          return (
            <section key={category} className="mb-12">
              <h2 className="mb-6 font-mono text-xl font-bold">{category}</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {categoryProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <Footer />
    </>
  );
}
