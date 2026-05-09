import Link from 'next/link';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/product-card';
import { Footer } from '@/components/footer';

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.badge);

  return (
    <>
      <main>
        <section className="mx-auto max-w-6xl px-4 py-20 text-center">
          <h1 className="mb-4 text-5xl font-bold tracking-tight">
            Le materiel que les
            <span className="text-primary"> devs </span>
            meritent
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Claviers mecaniques, ecrans ultrawide, peripheriques ergonomiques — tout ce qu&apos;il
            faut pour coder confortablement et efficacement.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Voir les produits
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-8">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <Truck className="mx-auto mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-1 font-mono text-sm font-bold">Livraison gratuite</h3>
              <p className="text-xs text-muted-foreground">A partir de 100€ d&apos;achat</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <Shield className="mx-auto mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-1 font-mono text-sm font-bold">Garantie 2 ans</h3>
              <p className="text-xs text-muted-foreground">Tous les produits garantis</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <Zap className="mx-auto mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-1 font-mono text-sm font-bold">Paiement securise</h3>
              <p className="text-xs text-muted-foreground">Stripe, carte, Apple Pay</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tight">Produits populaires</h2>
            <Link
              href="/products"
              className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Tout voir <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
