import { Metadata } from 'next';
import Link from 'next/link';
import { BlogCard } from '@/components/BlogCard';
import { SearchBar } from '@/components/SearchBar';
import { TagCloud } from '@/components/TagCloud';

export const metadata: Metadata = {
  title: 'Home | My Blog',
  description: 'Welcome to my blog where I share insights about technology, coding, and more.',
};

async function getPosts() {
  // In production, fetch from database
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
}

export default async function Home() {
  const posts = await getPosts();
  const featuredPosts = posts.filter((post: any) => post.featured).slice(0, 3);
  const recentPosts = posts.slice(0, 6);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Welcome to My Blog</h1>
          <p className="text-xl mb-8">
            Insights about technology, coding, and everything in between
          </p>
          <SearchBar />
        </div>
      </section>

      {/* Featured Posts */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">
          Featured Posts
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredPosts.map((post: any) => (
            <BlogCard key={post.id} post={post} featured />
          ))}
        </div>
      </section>

      {/* Recent Posts */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            Recent Posts
          </h2>
          <Link
            href="/blog"
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            View All →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post: any) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Sidebar with Tags */}
      <section className="container mx-auto px-4 py-16 bg-white dark:bg-gray-800">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
          Popular Tags
        </h2>
        <TagCloud />
      </section>

      {/* Newsletter Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="mb-8">Get the latest posts delivered right to your inbox</p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
              required
            />
            <button
              type="submit"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
