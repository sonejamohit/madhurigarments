import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { CartProvider } from '@/hooks/useCart';
import { HomePage } from '@/pages/HomePage';

const ShopPage = lazy(() =>
  import('@/pages/ShopPage').then((m) => ({ default: m.ShopPage }))
);
const ProductDetailPage = lazy(() =>
  import('@/pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const WholesalePage = lazy(() =>
  import('@/pages/WholesalePage').then((m) => ({ default: m.WholesalePage }))
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-24 space-y-6 animate-pulse">
      <div className="h-3 w-28 bg-stone/60" />
      <div className="h-10 w-72 bg-stone/50" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="aspect-[3/4] bg-stone/40" />
        ))}
      </div>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <CartProvider>
          <Layout>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/wholesale" element={<WholesalePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </CartProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
