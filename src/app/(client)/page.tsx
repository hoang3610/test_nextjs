import { Metadata } from 'next';
import { mockProducts } from '@/components/features/products/data/products'; // Sử dụng alias @ cho gọn
import ProductSection from '@/components/features/products/ProductSection';
import CategorySection from '@/components/features/products/CategorySection';
import { CategoryClient } from '@/components/features/categories/models/request';
import { Button } from '@/components/ui/button';
import dbConnect from '@/lib/db';
import Category from '@/models/Category';
import Product from '@/models/Product'; // Import Product model
import '@/models/Brand'; // Import Brand model for population return
import { unstable_noStore as noStore } from 'next/cache';

// 1. Cấu hình SEO cho trang chủ
export const metadata: Metadata = {
  title: 'NUVORA | Phong cách của bạn',
  description: 'Innovating Nutrition, Nurturing Nature.',
};

// 2. Fetch data from API
// 2. Fetch data directly from DB (Server Component pattern)
async function getData(): Promise<CategoryClient[]> {
  noStore(); // Opt out of static rendering if needed, or rely on revalidate
  await dbConnect();

  try {
    const categories = await Category.find({ is_active: true })
      .sort({ sort_order: 1 })
      .limit(6)
      .lean();

    // Map to plain object
    return categories.map((item: any) => ({
      id: item._id.toString(),
      name: item.name,
      slug: item.slug,
      is_active: item.is_active,
      image_url: item.image_url,
    }));
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

// 2b. Fetch New Products (Server Logic)
async function getNewProducts(days: number = 7, limit: number = 4) {
  try {
    noStore();
    await dbConnect();

    // Logic: Created within last 'days'
    const dateLimit = new Date();
    dateLimit.setDate(dateLimit.getDate() - days);

    const products = await Product.find({
      is_active: true,
      createdAt: { $gte: dateLimit }
    })
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('category_id', 'name slug')
      .lean();

    return JSON.parse(JSON.stringify(products)).map((item: any) => {
      const skus = item.skus || [];
      // SKU giá lớn nhất (fallback về skus[0] nếu chỉ có 1)
      const maxSku = skus.length > 0
        ? skus.reduce((prev: any, curr: any) => curr.price > prev.price ? curr : prev)
        : null;

      return {
        id: item._id,
        name: item.name,
        slug: item.slug,
        price: maxSku?.price || 0,
        originalPrice: maxSku?.original_price || undefined,
        regularPrice: maxSku?.regular_price || 0,
        imageUrl: maxSku?.image_url || item.thumbnail_url || item.image_urls?.[0] || '',
        isNew: true,
        isFeatured: false,
        isFlashSale: false,
        // Thông tin SKU để addToCart dùng
        sku_id: maxSku?._id || undefined,
        sku: maxSku?.sku || undefined,
      };
    });
  } catch (error) {
    console.error('Error fetching new products:', error);
    return [];
  }
}

// 2c. Fetch Featured Products (Server Logic)
async function getFeaturedProducts(limit: number = 4) {
  try {
    noStore();
    await dbConnect();

    const products = await Product.find({
      is_active: true,
      is_featured: true
    })
      .sort({ updatedAt: -1 })
      .limit(limit)
      .populate('category_id', 'name slug')
      .lean();

    return JSON.parse(JSON.stringify(products)).map((item: any) => {
      const skus = item.skus || [];
      const maxSku = skus.length > 0
        ? skus.reduce((prev: any, curr: any) => curr.price > prev.price ? curr : prev)
        : null;

      return {
        id: item._id,
        name: item.name,
        slug: item.slug,
        price: maxSku?.price || 0,
        originalPrice: maxSku?.original_price || undefined,
        regularPrice: maxSku?.regular_price || 0,
        imageUrl: maxSku?.image_url || item.thumbnail_url || item.image_urls?.[0] || '',
        isNew: false,
        isFeatured: true,
        isFlashSale: false,
        sku_id: maxSku?._id || undefined,
        sku: maxSku?.sku || undefined,
      };
    });
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return [];
  }
}

// 2d. Fetch Flash Sale Products (Server Logic - replicating API /api/products/flash-sale)
async function getFlashSaleProducts(limit: number = 4) {
  try {
    noStore();
    await dbConnect();

    // 1. Calculate Date Range (Current Month) - UTC Forced
    const now = new Date();
    const year = now.getUTCFullYear();
    const month = now.getUTCMonth(); // 0-based

    // Start of current month in UTC
    const start = new Date(Date.UTC(year, month, 1));
    // End of current month in UTC
    const end = new Date(Date.UTC(year, month + 1, 0, 23, 59, 59, 999));

    const products = await Product.find({
      is_active: true,
      sale_start_at: { $lte: end },
      sale_end_at: { $gte: start },
    })
      .sort({ sale_end_at: 1 })
      .limit(limit)
      .populate('category_id', 'name slug')
      .lean();

    return JSON.parse(JSON.stringify(products)).map((item: any) => {
      const skus = item.skus || [];
      const maxSku = skus.length > 0
        ? skus.reduce((prev: any, curr: any) => curr.price > prev.price ? curr : prev)
        : null;

      return {
        id: item._id,
        name: item.name,
        slug: item.slug,
        price: maxSku?.price || 0,
        originalPrice: maxSku?.original_price || undefined,
        regularPrice: maxSku?.regular_price || 0,
        imageUrl: maxSku?.image_url || item.thumbnail_url || item.image_urls?.[0] || '',
        isNew: false,
        isFeatured: false,
        isFlashSale: true,
        sku_id: maxSku?._id || undefined,
        sku: maxSku?.sku || undefined,
      };
    });
  } catch (error) {
    console.error('Error fetching flash sale products:', error);
    return [];
  }
}

// 3. Server Component (Async function)
export default async function HomePage() {
  const categories = await getData();
  const newProducts = await getNewProducts(7, 4);
  const featuredProducts = await getFeaturedProducts(4);
  const flashSaleProducts = await getFlashSaleProducts(4);

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700 pb-20">

      {/* Hero Banner */}
      <div className="bg-blue-900 text-center py-16 md:py-24 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
        <h1
          className="font-[var(--font-raleway)] font-light uppercase tracking-[10px] text-4xl md:text-6xl lg:text-7xl"
          style={{ color: '#274A2A', letterSpacing: '10px' }}
        >
          NUVORA
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">
          Innovating Nutrition, Nurturing Nature.
        </p>
      </div>

      {/* Danh mục */}
      <div className="container mx-auto px-4">
        {categories.length > 0 && (
          <CategorySection title="Danh mục nổi bật" categories={categories} />
        )}
      </div>

      {/* Các Product Section */}
      <div className="container mx-auto px-4 space-y-10">
        {featuredProducts.length > 0 && (
          <ProductSection title="Sản phẩm nổi bật" products={featuredProducts} />
        )}

        {newProducts.length > 0 && (
          <ProductSection title="Sản phẩm mới" products={newProducts} />
        )}

        {flashSaleProducts.length > 0 && (
          <ProductSection title="Sale Giảm Giá" products={flashSaleProducts} />
        )}
      </div>
    </div>
  );
}