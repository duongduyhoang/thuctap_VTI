# Internship Backend

REST API sử dụng Node.js, Express, MongoDB/Mongoose và kiến trúc phân tầng.

## Cấu trúc

```text
client/             # Frontend React + Vite
src/
├── config/       # Biến môi trường và kết nối MongoDB
├── models/       # Schema dữ liệu Mongoose
├── services/     # Nghiệp vụ và truy vấn dữ liệu
├── controllers/  # Xử lý request/response HTTP
├── routes/       # Khai báo endpoint
├── middlewares/  # Validation và xử lý lỗi
├── utils/        # Tiện ích dùng chung
├── app.ts        # Cấu hình ứng dụng Express
└── server.ts     # Kết nối DB và khởi động server
```

## Chạy dự án

Yêu cầu Node.js 20+ và MongoDB đang hoạt động.

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Kiểm tra TypeScript và build bản production:

```powershell
npm run check
npm run build
npm start
```

Frontend và API được phục vụ chung tại `http://localhost:5000`:

- Frontend: `/` và `/dashboard`
- API: `/api/v1/*`

## Endpoint

| Method | URL | Mô tả |
|---|---|---|
| GET | `/api/v1/health` | Kiểm tra API |
| GET | `/api/v1/users?page=1&limit=10&search=&role=` | Danh sách user |
| GET | `/api/v1/users/:id` | Chi tiết user |
| POST | `/api/v1/users` | Tạo user |
| PATCH | `/api/v1/users/:id` | Cập nhật user |
| DELETE | `/api/v1/users/:id` | Xóa user |

Body mẫu khi tạo user:

```json
{
  "name": "Nguyen Van A",
  "email": "vana@example.com",
  "role": "student",
  "isActive": true
}
```
