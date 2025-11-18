import { Metadata } from 'next';
import Link from 'next/link';
import { ProductCard } from '@/components/ProductCard';
import { CategoryCard } from '@/components/CategoryCard';

export const metadata: Metadata = {
  title: 'Home | My Store',
  description: 'Shop the latest products at amazing prices',
};

async function getProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

async function getCategories() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export default async function Home() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  const featuredProducts = products.filter((p: any) => p.featured).slice(0, 8);
  const newArrivals = products.slice(0, 4);

  return (
    <main className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-purple-600 to-pink-600 text-white h-[500px]">
        <div className="container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-6xl font-bold mb-4">
              Summer Sale
            </h1>
            <p className="text-2xl mb-8">
              Up to 50% off on selected items
            </p>
            <Link
              href="/products"
              className="inline-block bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold mb-8 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category: any) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-bold">Featured Products</h2>
            <Link
              href="/products?featured=true"
              className="text-purple-600 hover:text-purple-700 font-semibold"
            >
              View All →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold mb-8 text-center">New Arrivals</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product: any) => (
            <ProductCard key={product.id} product={product} showBadge="NEW" />
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="text-2xl font-bold mb-2">Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div>
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-2xl font-bold mb-2">Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
            <div>
              <div className="text-5xl mb-4">↩️</div>
              <h3 className="text-2xl font-bold mb-2">30-Day Returns</h3>
              <p>Money-back guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Newsletter</h2>
          <p className="text-gray-600 mb-8">
            Get exclusive deals and early access to new products
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600"
              required
            />
            <button
              type="submit"
              className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
