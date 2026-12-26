import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ProductsCatalogueClient } from '@/components/products/products-catalogue-client';

export default function ProductsCataloguePage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 transition-colors duration-300 dark:bg-[#0A0A0C] dark:text-white">
      <Navbar />
      <main className="pb-20 pt-28">
        <ProductsCatalogueClient />
      </main>
      <Footer />
    </div>
  );
}
