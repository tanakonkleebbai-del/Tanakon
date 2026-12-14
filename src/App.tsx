import { useEffect, useState } from 'react';
import type { Category, Product } from './types/product';
import { productService } from './services/api';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { LoginPage } from './pages/LoginPage';

const fetchCatalogData = () =>
  Promise.all([productService.getProducts(), productService.getCategories()]);

export default function App() {
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    const token = localStorage.getItem('user_token');
    const email = localStorage.getItem('user_email');
    return token && email ? email : null;
  });
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [cartCount, setCartCount] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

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

  const handleLoginSuccess = (token: string, email: string) => {
    localStorage.setItem('user_token', token);
    localStorage.setItem('user_email', email);
    setUserEmail(email);
    setShowLoginModal(false);
    setStatusMessage(`เข้าสู่ระบบสำเร็จ ยินดีต้อนรับ ${email}`);
  };

  const handleLogout = () => {
    localStorage.removeItem('user_token');
    localStorage.removeItem('user_email');
    setUserEmail(null);
    setStatusMessage('ออกจากระบบเรียบร้อยแล้ว');
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartCount((prev) => prev + quantity);
    setTotalSpent((prev) => prev + product.price * quantity);
    setStatusMessage(
      `เพิ่ม "${product.name}" จำนวน ${quantity} ชิ้น (฿${(product.price * quantity).toLocaleString('th-TH')}) ลงในตะกร้าแล้ว`
    );
  };

  return (
    <div>
      <Navbar
        userEmail={userEmail}
        cartCount={cartCount}
        totalSpent={totalSpent}
        onOpenLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
      />

      <main style={{ maxWidth: '1040px', margin: '0 auto', padding: '24px' }}>
        {showLoginModal ? (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onCancel={() => setShowLoginModal(false)}
          />
        ) : (
          <>
            <section
              style={{
                background: '#ffffff',
                padding: '18px 22px',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                marginBottom: '22px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <div>
                <h2 style={{ color: '#1e3a8a', margin: 0, fontSize: '1.35rem' }}>
                  ยินดีต้อนรับสู่ Campus Shop Portal
                </h2>
                <p style={{ color: '#64748b', margin: '6px 0 0', fontSize: '0.9rem' }}>
                  พบสินค้าทั้งสิ้น {products.length} รายการ
                  {categories.length > 0 &&
                    ` จากหมวดหมู่: ${categories.map((c) => c.name).join(', ')}`}
                </p>
              </div>
              <div style={{ fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
                สถานะปัจจุบัน:{' '}
                {userEmail
                  ? `เข้าสู่ระบบในชื่อ ${userEmail} ✅`
                  : 'ยังไม่ได้เข้าสู่ระบบ (Guest)'}
              </div>
            </section>

            {statusMessage && (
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
                {statusMessage}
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
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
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
            )}
          </>
        )}
      </main>
    </div>
  );
}
