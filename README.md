# 🏬 Campus E-Commerce Platform 2026

**วิชา 24-40901-2103 การพัฒนาเว็บแอพพลิเคชันขั้นสูง**  
**วิทยาลัยอาชีวศึกษาอุดรธานี (UDVC)**

---

### 👨‍💻 ข้อมูลผู้พัฒนา
- **ชื่อ-สกุล:** นายธนกร กลีบใบ
- **รหัสนักศึกษา:** 69409010902
- **ระดับการศึกษา:** ปริญญาตรี เทคโนโลยีสารสนเทศ

---

### 🚀 ฟีเจอร์ที่พัฒนาสำเร็จ (สัปดาห์ที่ 1 - 9)
1. ✅ **API Setup & Environment Config (Week 1):** เชื่อมต่อบัญชีและรับสิทธิ์ API Token จาก `api.kruoh.dev` พร้อมแยกค่าความลับไว้ใน `.env` (`week1-evidence/`)
2. ✅ **Modern Web Setup (Week 2):** พัฒนาบน Vite 8 + React 19 + TypeScript 7 (`week2-evidence/`)
3. ✅ **Cloudflare Edge Deployment (Week 3):** ตั้งค่า `wrangler.toml` (`not_found_handling = "single-page-application"`) และ deploy ขึ้น Cloudflare Workers
4. ✅ **Component-Based UI (Week 4):** แยกชิ้นส่วน `ProductCard` พร้อม CSS Variables และระบบ Image Fallback เมื่อโหลดภาพไม่สำเร็จ
5. ✅ **Interactive State (Week 5):** สร้าง `QuantityCounter` จัดการจำนวนสินค้า คำนวณราคารวมแบบเรียลไทม์ และอัปเดตตะกร้าสินค้า
6. ✅ **Real API Integration (Week 6):** ดึงข้อมูลสินค้าจริง 21 รายการและหมวดหมู่ 5 หมวดหมู่จาก `https://api.kruoh.dev` ด้วย `useEffect` พร้อม Loading และ Error Retry UI
7. ✅ **Type-Safe Contracts & Generics (Week 7):** ออกแบบ Generic `ApiResponse<T>` และ `productService` โดยปราศจาก `any`
8. ✅ **JWT Authentication (Week 8):** สร้าง `LoginPage` เชื่อม `POST /api/auth/login` จัดเก็บ Session ใน `localStorage` และสลับสถานะบน `Navbar`
9. ✅ **Midterm Code Audit & Refactoring (Week 9):** ตรวจสอบ Type-Checking (`tsc -b --noEmit`) และ Linting (`oxlint`) ให้ผ่าน 0 Error / 0 Warning พร้อมรองรับการแสดงผลบนมือถือ

---

### 🌐 ลิงก์ระบบใช้งานจริง (Live Demo)
- **Live Website:** https://campus-ecommerce.campus-ecommerce.workers.dev
- **GitHub Repository:** https://github.com/tanakonkleebbai-del/Tanakon
- **API Source:** https://api.kruoh.dev

---

### 📁 โครงสร้างโปรเจกต์
```text
campus-ecommerce/
├── dist/                     # ไฟล์ Production Build
├── public/                   # ไฟล์ Static Assets
├── src/
│   ├── components/           # Navbar, ProductCard, QuantityCounter
│   ├── pages/                # LoginPage
│   ├── services/             # api.ts (Type-safe REST client)
│   ├── types/                # product.ts (Product, Category, ApiResponse<T>)
│   ├── App.tsx               # Main application & state orchestration
│   └── main.tsx              # React entry point
├── wrangler.toml             # Cloudflare Workers & Assets config
├── package.json              # Scripts: dev, check, lint, build
└── README.md                 # เอกสารสรุปโครงงานกลางภาค
```

---

### 🛠️ คำสั่งตรวจสอบและ Deploy
```bash
npm run lint
npm run check
npm run build
npx wrangler deploy
```
