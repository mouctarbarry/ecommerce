import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PRODUCTS, getProductBySlug, formatPrice } from '@/data/products';
import { AddToCartButton } from '@/components/add-to-cart-button';
import { Footer } from '@/components/footer';
import { Check } from 'lucide-react';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} — DevShop`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-12">
        <nav className="mb-8">
          <Link
            href="/products"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            ← Tous les produits
          </Link>
        </nav>

        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex items-center justify-center rounded-2xl border border-border bg-card p-12">
            <span className="text-8xl">{product.image}</span>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
              {product.category}
            </p>
            <h1 className="mb-3 font-mono text-3xl font-bold">{product.name}</h1>
            <p className="mb-6 leading-relaxed text-muted-foreground">{product.description}</p>

            <p className="mb-6 font-mono text-4xl font-bold text-primary">
              {formatPrice(product.price)}
            </p>

            <div className="mb-8">
              <AddToCartButton product={product} />
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-4 font-mono text-sm font-bold uppercase tracking-wider">
                Caracteristiques
              </h3>
              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
