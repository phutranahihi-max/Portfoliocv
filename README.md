# Digital Portfolio

Website Digital Portfolio cá nhân dành cho sinh viên, được xây dựng cho học phần **Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo**.

Dự án sử dụng React, Vite, TypeScript và CSS thuần (Design Tokens, Glassmorphism).

## 1. Giới thiệu dự án
Đây là một Single Page Application (SPA) giúp sinh viên tổng hợp kiến thức, kỹ năng và kết quả của 6 bài tập thành phần trong học phần. Giao diện được thiết kế theo phong cách "Liquid Glass" hiện đại, tối giản và chuyên nghiệp.

## 2. Cách cài đặt
Đảm bảo bạn đã cài đặt Node.js (phiên bản 18+).
1. Mở terminal tại thư mục dự án.
2. Chạy lệnh:
   ```bash
   npm install
   ```

## 3. Cách chạy local
Để chạy dự án trên máy tính cá nhân:
```bash
npm run dev
```
Sau đó truy cập đường dẫn hiển thị trên terminal (thường là http://localhost:5173).

## 4. Cách build
Để tạo phiên bản production tối ưu:
```bash
npm run build
```
Kết quả sẽ nằm trong thư mục `dist`.

## 5. Cách thay thông tin cá nhân
1. Mở file `src/data/portfolio.ts`.
2. Tìm đối tượng `owner`.
3. Thay thế các giá trị có định dạng `[HỌ_VÀ_TÊN]`, `[MSSV]`,... bằng thông tin thật của bạn.

## 6. Cách thay ảnh đại diện
1. Lưu ảnh đại diện của bạn vào thư mục `public/assets/` (ví dụ: `avatar.jpg`). Nếu thư mục chưa có, hãy tạo nó.
2. Mở file `src/data/portfolio.ts`.
3. Cập nhật giá trị `avatarUrl`:
   ```typescript
   avatarUrl: '/assets/avatar.jpg',
   ```

## 7. Cách thêm link Google Drive
1. Mở file `src/data/portfolio.ts`.
2. Thay thế `[GOOGLE_DRIVE_URL]` bằng link thư mục Google Drive của bạn.

## 8. Cách chỉnh nội dung sáu bài tập
1. Mở file `src/data/projects.ts`.
2. Tìm mảng `projects`.
3. Trong mỗi bài tập, thay thế các giá trị placeholder bằng nội dung thực tế của bạn.
4. Cập nhật `status` thành `'completed'` nếu đã hoàn thành bài đó.

## 9. Cách thêm tài liệu tham khảo
1. Mở file `src/data/portfolio.ts`.
2. Tìm mảng `references`.
3. Thêm các object theo định dạng đã được hướng dẫn trong file.

## 10. Cách xuất PDF
1. Chạy dự án (`npm run dev`).
2. Mở website trên trình duyệt.
3. Cuộn xuống cuối trang và nhấn nút **Xuất Portfolio thành PDF** (hoặc nhấn Ctrl+P / Cmd+P).
4. Chọn máy in là "Save as PDF" và lưu lại.

## 11. Cách triển khai lên hosting tĩnh
Bạn có thể triển khai thư mục `dist` (sau khi chạy `npm run build`) lên các dịch vụ hosting tĩnh miễn phí như:
- **Vercel**: Liên kết trực tiếp với GitHub repo của bạn.
- **Netlify**: Kéo thả thư mục `dist` hoặc liên kết GitHub.
- **GitHub Pages**: Đẩy thư mục `dist` lên nhánh `gh-pages`.

## 12. Danh sách file quan trọng
- `src/data/portfolio.ts`: Thông tin cá nhân, tổng kết, tài liệu tham khảo.
- `src/data/projects.ts`: Nội dung 6 bài tập.
- `src/styles/tokens.css`: Các biến màu sắc và kích thước (để đổi màu chủ đạo).
- `src/styles/print.css`: Giao diện khi in PDF.

## 13. Checklist trước khi nộp bài
- [ ] Đã điền đầy đủ thông tin cá nhân.
- [ ] Đã hoàn thành và cập nhật nội dung 6 bài tập (`status: 'completed'`).
- [ ] Các link minh chứng, Google Drive hoạt động tốt.
- [ ] Đã thêm đầy đủ tài liệu tham khảo.
- [ ] Đã kiểm tra lại lỗi chính tả và định dạng.
- [ ] Đã xuất thử file PDF để kiểm tra giao diện in.
