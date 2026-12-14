import { useEffect, useState } from 'react';
import type { Category, Product } from './types/product';
import { productService } from './services/api';
import { ProductCard } from './components/ProductCard';

const fetchCatalogData = () =>
  Promise.all([productService.getProducts(), productService.getCategories()]);

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);
  const [lastAddedMessage, setLastAddedMessage] = useState<string | null>(null);

  const runCatalogLoad = (isCancelled: () => boolean = () => false) => {
    fetchCatalogData()
      .then(([prods, cats]) => {
        if (!isCancelled()) {
          setProducts(prods);
          setCategories(cats);
        }
      })
      .catch((err) => {
        if (!isCancelled()) {
          const message = err instanceof Error ? err.message : 'ไม่สามารถโหลดข้อมูลสินค้าได้';
          setError(message);
        }
      })
      .finally(() => {
        if (!isCancelled()) {
          setLoading(false);
        }
      });
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    runCatalogLoad();
  };

  useEffect(() => {
    let cancelled = false;
    runCatalogLoad(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, []);

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartCount((prev) => prev + quantity);
    setTotalSpent((prev) => prev + product.price * quantity);
    setLastAddedMessage(
      `เพิ่ม "${product.name}" จำนวน ${quantity} ชิ้น (฿${(product.price * quantity).toLocaleString('th-TH')}) ลงในตะกร้าแล้ว`
    );
  };

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '24px' }}>
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          borderBottom: '2px solid #dbeafe',
          paddingBottom: '18px',
          marginBottom: '24px'
        }}
      >
        <div>
          <h1 style={{ color: '#1e3a8a', margin: 0, fontSize: '1.75rem' }}>
            🏬 สินค้าจริงจาก api.kruoh.dev
          </h1>
          <p style={{ color: '#64748b', margin: '6px 0 0', fontSize: '0.92rem' }}>
            พบสินค้าทั้งสิ้น {products.length} รายการ
            {categories.length > 0 && ` จากหมวดหมู่: ${categories.map((c) => c.name).join(', ')}`}
          </p>
        </div>

        <div
          style={{
            background: '#eff6ff',
            padding: '10px 16px',
            borderRadius: '12px',
            border: '1px solid #bfdbfe',
            color: '#1e3a8a',
            fontSize: '0.95rem'
          }}
        >
          🛒 ตะกร้า: <strong>{cartCount}</strong> ชิ้น | รวม:{' '}
          <strong>฿{totalSpent.toLocaleString('th-TH')}</strong>
        </div>
      </header>

      {lastAddedMessage && (
        <div
          style={{
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            color: '#065f46',
            padding: '10px 14px',
            borderRadius: '10px',
            marginBottom: '18px',
            fontSize: '0.9rem'
          }}
        >
          {lastAddedMessage}
        </div>
      )}

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#64748b' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>⏳</div>
          <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>
            กำลังเชื่อมต่อ api.kruoh.dev และดึงข้อมูลสินค้า...
          </p>
        </div>
      )}

      {error && (
        <div
          style={{
            background: '#fef2f2',
            border: '1px solid #fecaca',
            padding: '16px 20px',
            borderRadius: '10px',
            color: '#dc2626',
            marginBottom: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <span>
            <strong>เกิดข้อผิดพลาด:</strong> {error}
          </span>
          <button
            type="button"
            onClick={handleRetry}
            style={{
              padding: '8px 16px',
              background: '#dc2626',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            ลองใหม่อีกครั้ง
          </button>
        </div>
      )}

      {!loading && !error && (
        <main>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '22px'
            }}
          >
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </main>
      )}
    </div>
  );
}
