# SVTrọ Đà Nẵng — Hệ Thống Tìm Kiếm & Quản Lý Phòng Trọ (NestJS + MongoDB)

Website tìm kiếm và quản lý phòng trọ toàn diện tại TP. Đà Nẵng dành cho **Người thuê (Sinh viên & Người lao động)**, **Chủ trọ** và **Quản trị viên (Admin)**, xây dựng theo kiến trúc **Full-stack** với **Backend NestJS (TypeScript)**, cơ sở dữ liệu **MongoDB (Mongoose + Geospatial `2dsphere` + Aggregation)**, **WebSocket (Socket.io)** và giao diện hiện đại hỗ trợ **Dark Mode & 4 ngôn ngữ**.

---

## 📁 Cấu Trúc Thư Mục Dự Án

```text
Ứng Dụng Nestjs vào Trang Web Tìm Kiếm Phòng Trọ/
│
├── backend/                     # 🚀 BACKEND NESTJS + MONGODB (11 Modules)
│   ├── src/
│   │   ├── auth/                # Đăng ký (Người thuê dùng ngay, Chủ trọ chờ duyệt), Đăng nhập JWT, Quên mật khẩu
│   │   ├── users/               # Phân quyền 3 vai trò, Hồ sơ cá nhân, Đổi mật khẩu, Nhật ký đăng nhập
│   │   ├── rooms/               # CRUD phòng, tách biệt chính chủ, Upload 5 ảnh thật, Geospatial 2dsphere
│   │   ├── appointments/        # Đặt lịch (kiểm tra ngày & phòng trống), Người thuê tự hủy, Chủ trọ duyệt theo chính chủ
│   │   ├── reviews/             # Đánh giá 1-5 sao & Báo cáo lừa đảo (JWT định danh, mỗi tài khoản 1 lần/phòng)
│   │   ├── room-requests/       # Group tìm phòng kiểu Facebook (Người thuê đăng yêu cầu ↔ Chủ trọ gửi đề xuất)
│   │   ├── billing/             # Theo dõi điện nước, hạn thanh toán, quá hạn > 7 ngày & Webhook VietQR (MongoDB)
│   │   ├── stats/               # Thống kê tổng hợp & giá TB theo quận (MongoDB Aggregation)
│   │   ├── chat/                # Chat thời gian thực WebSocket (Socket.io + xác thực JWT) & Hộp thư theo chủ trọ
│   │   ├── ai/                  # Trợ lý AI giải đáp & gợi ý phòng theo ngôn ngữ tự nhiên 24/7
│   │   ├── posts/               # Hệ thống Blog & Thông báo cập nhật (Like + Bình luận cộng đồng)
│   │   ├── common/              # Guards (JwtAuthGuard, RolesGuard) & Decorators
│   │   ├── seed/                # Script nạp dữ liệu mẫu ban đầu vào MongoDB
│   │   ├── app.module.ts        # Module gốc kết nối MongoDB
│   │   └── main.ts              # HTTP Security Headers, Auth Rate Limiter, CORS, Static Uploads, Swagger UI
│   ├── Dockerfile               # Đóng gói Backend NestJS chạy Production
│   ├── .env.example             # Mẫu cấu hình biến môi trường
│   └── package.json             # Danh sách thư viện & scripts
│
├── index.html                   # 🎨 FRONTEND (Tailwind CSS + Leaflet + Chart.js + Socket.io + SheetJS Excel)
├── css/style.css                # Giao diện tùy chỉnh & Chế độ Sáng/Tối (Dark Mode)
├── js/
│   ├── data.js                  # Danh mục Quận, Trường ĐH & 5 Khu Công Nghiệp Đà Nẵng
│   └── app.js                   # Logic gọi API, 3 Trang quản lý riêng, Group FB, Hóa đơn Excel, Chuông thông báo
├── server.js                    # Web server tĩnh Node.js phục vụ Frontend (cổng 3000)
├── start.bat                    # ⚡ File khởi động nhanh 1 chạm trên Windows
├── Dockerfile.frontend          # Đóng gói Frontend
├── docker-compose.yml           # 🐳 Chạy toàn bộ MongoDB + Backend + Frontend bằng 1 lệnh
├── LICENSE                      # Giấy phép Mã nguồn mở MIT
├── .gitignore                   # Bỏ qua node_modules, dist, .env khi đẩy Git
└── README.md                    # Tài liệu dự án
```

---

## 🚀 Cách Khởi Chạy Dự Án

### Cách 1: Khởi chạy nhanh trên Windows (1 chạm)
1. Đảm bảo **MongoDB** đang chạy trên máy (`mongodb://localhost:27017`).
2. Nhấp đúp file **`start.bat`** → tự bật Backend (`:5000`), Frontend (`:3000`) và mở trình duyệt.

### Cách 2: Chạy thủ công bằng 2 cửa sổ PowerShell
* **Cửa sổ 1 — Backend NestJS (cổng `5000`):**
  ```powershell
  cd backend
  npm install
  npm run start:dev
  ```
* **Cửa sổ 2 — Frontend Web (cổng `3000`):**
  ```powershell
  node server.js
  ```

### Cách 3: Chạy bằng Docker Compose (Chuẩn triển khai Production)
```powershell
docker compose up -d --build
```

### Đường dẫn truy cập
* **Trang web chính:** http://localhost:3000
* **Tài liệu Swagger API:** http://localhost:5000/api/docs
* **Nạp dữ liệu mẫu (nếu cần):** `cd backend && npm run seed`

---

## 🔐 Tài Khoản Phân Quyền Mẫu (3 Vai Trò Thống Nhất — Mật khẩu chung: `123456`)

| Vai trò | Email | Quyền hạn chính |
| :--- | :--- | :--- |
| **👑 Admin** (Phù Quốc Đạt — `0359433923`) | `admin@svtro.vn` | **Trang Quản Trị Admin riêng (Sidebar trái):** Thống kê hệ thống, DS Chủ trọ & Sửa phòng hộ, DS Người thuê & Hỗ trợ, Duyệt đăng ký Chủ trọ, quản lý 2 nhóm tài khoản riêng biệt, Xử lý báo cáo lừa đảo, viết Blog. |
| **🏠 Chủ trọ** (`landlord`) | `chutro@svtro.vn` | **Trang Quản Lý Chủ Trọ riêng (Sidebar trái):** Tách biệt phòng, lịch hẹn và hộp thư chat hoàn toàn với chủ trọ khác; Đăng tin + upload 5 ảnh thật; Tính hóa đơn điện nước + mã VietQR + Cảnh báo quá hạn > 1 tuần + **Xuất Excel (`.xlsx`)**; Gửi đề xuất phòng trong Group. |
| **👤 Người thuê** (`tenant` — Gộp SV & NLĐ) | `nguoithue@svtro.vn` | **Trang Quản Lý Người Thuê riêng (Sidebar trái):** Đăng ký **kích hoạt dùng ngay** không cần chờ duyệt; Tìm phòng + Bản đồ + Quanh tôi 3km; Trang Yêu thích riêng có ghi chú; Đặt & tự hủy lịch hẹn; Đăng tin tìm phòng trong Group kiểu Facebook; Đánh giá định danh chống spam; Tạo hợp đồng mẫu PDF. |

---

## ✨ Điểm Nổi Bật & Bảo Mật

1. **3 Không gian quản lý riêng toàn màn hình (Sidebar trái):** Tách biệt rành mạch cho **Admin**, **Chủ trọ** và **Người thuê**.
2. **Group Tìm Phòng kiểu Facebook (2 chiều):** Người thuê đăng nhu cầu kèm lịch chọn ngày dọn vào; Chủ trọ vào bình luận đề xuất phòng phù hợp kèm link phòng & Zalo/SĐT chốt hợp đồng.
3. **Hóa đơn điện nước thông minh (MongoDB + Excel + VietQR):** Theo dõi chỉ số điện nước theo hợp đồng, cảnh báo **quá hạn thanh toán > 1 tuần (≥ 7 ngày)**, copy tin nhắc đóng tiền gửi Zalo, xuất file Excel (`.xlsx`) từng phòng / tổng hợp và hỗ trợ endpoint Webhook VietQR (`POST /api/billing/webhook/vietqr`).
4. **Chuông Thông Báo 🔔 theo từng tài khoản:** Tự động tổng hợp tin nhắn mới, cập nhật hệ thống, lịch hẹn, đề xuất phòng và cảnh báo quá hạn chưa xem.
5. **Bảo mật & Chống lỗi:** JWT + Bcrypt, Quên mật khẩu xác minh Email + SĐT, HTTP Security Headers + Rate Limiting chống brute-force `/api/auth/*`, chống XSS (`escapeHtml`), kiểm soát quyền sở hữu chặt chẽ ở mọi API phòng/lịch hẹn/chat/hóa đơn, chia sẻ link trực tiếp từng phòng (`?room=<id>`) và phân trang danh sách phòng.

---

## 📄 Giấy Phép

Dự án phát hành theo giấy phép **[MIT License](./LICENSE)** — tự do sử dụng, học tập và phát triển mở rộng.
