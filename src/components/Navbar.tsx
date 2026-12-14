import type React from 'react';

interface NavbarProps {
  userEmail: string | null;
  cartCount: number;
  totalSpent: number;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  userEmail,
  cartCount,
  totalSpent,
  onOpenLogin,
  onLogout
}) => {
  return (
    <header
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '12px 24px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '1.6rem' }}>🏬</span>
        <h1 style={{ margin: 0, fontSize: '1.25rem', color: '#1e3a8a' }}>Campus Shop</h1>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            background: '#eff6ff',
            padding: '7px 14px',
            borderRadius: '10px',
            border: '1px solid #bfdbfe',
            color: '#1e3a8a',
            fontSize: '0.88rem'
          }}
        >
          🛒 ตะกร้า: <strong>{cartCount}</strong> ชิ้น | รวม:{' '}
          <strong>฿{totalSpent.toLocaleString('th-TH')}</strong>
        </div>

        {userEmail ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.85rem', color: '#334155', fontWeight: 600 }}>
              👤 {userEmail}
            </span>
            <button
              type="button"
              onClick={onLogout}
              style={{
                background: '#fee2e2',
                color: '#dc2626',
                border: 'none',
                padding: '7px 12px',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              ออกจากระบบ
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenLogin}
            style={{
              background: '#1e3a8a',
              color: '#ffffff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            🔐 เข้าสู่ระบบ
          </button>
        )}
      </div>
    </header>
  );
};
