import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create demo users
  const password = await bcrypt.hash('password123', 10);

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@moneybuilder.app' },
    update: {},
    create: {
      email: 'demo@moneybuilder.app',
      name: 'Demo User',
      password,
      tier: 'PRO',
    },
  });

  const freeUser = await prisma.user.upsert({
    where: { email: 'free@moneybuilder.app' },
    update: {},
    create: {
      email: 'free@moneybuilder.app',
      name: 'Free User',
      password,
      tier: 'FREE',
    },
  });

  console.log('✅ Created demo users');

  // Create templates
  const ecommerceTemplate = await prisma.template.upsert({
    where: { id: 'ecommerce-starter' },
    update: {},
    create: {
      id: 'ecommerce-starter',
      name: 'E-commerce Starter',
      description: '완전한 온라인 쇼핑몰 - 상품 목록, 장바구니, 결제 시스템',
      category: 'ecommerce',
      price: 0,
      featured: true,
      authorId: demoUser.id,
    },
  });

  const saasTemplate = await prisma.template.upsert({
    where: { id: 'saas-dashboard' },
    update: {},
    create: {
      id: 'saas-dashboard',
      name: 'SaaS Dashboard Pro',
      description: '분석 대시보드, 구독 관리, API 키 관리',
      category: 'saas',
      price: 2900,
      featured: true,
      authorId: demoUser.id,
    },
  });

  const blogTemplate = await prisma.template.upsert({
    where: { id: 'blog-cms' },
    update: {},
    create: {
      id: 'blog-cms',
      name: 'Blog & CMS',
      description: 'SEO 최적화된 블로그 및 CMS 시스템',
      category: 'blog',
      price: 0,
      featured: false,
      authorId: demoUser.id,
    },
  });

  console.log('✅ Created templates');

  // Create template files
  await prisma.templateFile.createMany({
    data: [
      {
        templateId: ecommerceTemplate.id,
        path: 'app/page.tsx',
        content: `export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Welcome to Our Store</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Product grid */}
      </div>
    </div>
  );
}`,
        language: 'typescript',
      },
      {
        templateId: ecommerceTemplate.id,
        path: 'app/products/page.tsx',
        content: `export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Products</h1>
    </div>
  );
}`,
        language: 'typescript',
      },
    ],
  });

  console.log('✅ Created template files');

  // Create demo project
  const demoProject = await prisma.project.create({
    data: {
      name: 'My First App',
      description: 'AI로 생성한 첫 번째 프로젝트',
      template: 'ecommerce',
      status: 'READY',
      userId: demoUser.id,
    },
  });

  await prisma.file.createMany({
    data: [
      {
        projectId: demoProject.id,
        path: 'app/page.tsx',
        content: `export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-5xl font-bold mb-4 text-center">
          Welcome to My App
        </h1>
        <p className="text-xl text-gray-600 text-center">
          Built with AI in minutes
        </p>
      </div>
    </div>
  );
}`,
        language: 'typescript',
        size: 300,
      },
      {
        projectId: demoProject.id,
        path: 'app/layout.tsx',
        content: `export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}`,
        language: 'typescript',
        size: 150,
      },
    ],
  });

  console.log('✅ Created demo project');

  console.log('🎉 Seed completed successfully!');
  console.log('\nDemo accounts:');
  console.log('  📧 demo@moneybuilder.app (PRO)');
  console.log('  📧 free@moneybuilder.app (FREE)');
  console.log('  🔑 Password: password123');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
