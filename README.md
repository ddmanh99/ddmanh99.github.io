# Trang About — Duc Manh Do

Website tĩnh cho GitHub Pages, dùng HTML và CSS, không cần cài thư viện hoặc build.
Giao diện tham khảo https://thanhnguyencanh.github.io/index.html.
Không có mục Recent News hoặc Scholarships & Fellowships.

## Nội dung đã điền

Tiểu sử, hướng nghiên cứu, 5 công trình, giải thưởng, hoạt động nghiên cứu,
email và Google Scholar được tổng hợp từ `assets/files/CV_Do_Duc_Manh.pdf`.
Trạng thái công trình được giữ theo CV; chưa xác minh cập nhật bên ngoài.
Tên tác giả bài ICMAEE 2024 được giữ nguyên cách ghi `M. D. Duc` trong CV.

## Xem trang trên máy

Mở `index.html` bằng trình duyệt. Sau khi sửa và lưu, tải lại trang.
Có thể dùng tiện ích Live Server trong VS Code.

## Những chỗ còn cần bạn bổ sung

- **Ảnh chân dung:** chép ảnh vào `assets/images/`, thay `src` và `alt` tại `TODO 06` trong `index.html`. Đổi width/height theo kích thước thật của ảnh.
- **GitHub cá nhân:** CV chỉ có URL website cá nhân (bạn cho biết đang sai), không có URL hồ sơ GitHub. Khi có URL đúng, thêm vào khối `profile-links`, ví dụ `<a href="https://github.com/USERNAME">GitHub</a>`.
- **Website cá nhân trong PDF:** tự sửa file CV gốc, rồi thay `assets/files/CV_Do_Duc_Manh.pdf`. Bản PDF hiện tại được giữ nguyên. URL website sai không được đưa vào HTML; các URL Project của bài báo vẫn giữ theo CV.
- **Cập nhật công trình:** sửa tên, tác giả, trạng thái và URL trong các khối `<article class="publication">`. Nhân bản khối này khi thêm công trình; chỉ thêm liên kết Paper/Code khi có URL thật.

Tên, vai trò và tiểu sử nằm trong phần `id="about"`; hướng nghiên cứu tại `id="research"`;
ấn phẩm tại `id="publications"`; thành tích tại `id="awards"`; liên hệ tại `id="contact"`.

## Chỉnh giao diện

Mở `assets/css/style.css`. Các biến đầu file điều khiển màu liên kết (`--accent`), màu chữ (`--text`) và chiều rộng trang (`--page-width`).
Giao diện tự chuyển sang một cột trên màn hình nhỏ, không cần JavaScript.

## Đưa lên GitHub Pages khi đã điền xong

1. Đưa các file trong thư mục này lên repository GitHub của bạn.
2. Trong repository, mở **Settings → Pages**, chọn **Deploy from a branch**.
3. Chọn nhánh chứa mã nguồn (thường là `main`) và thư mục **/(root)**, rồi lưu.
4. Dùng URL được GitHub hiển thị sau khi triển khai.

Repository tên `USERNAME.github.io` thường dùng URL `https://USERNAME.github.io/`.
Repository tên khác thường dùng URL `https://USERNAME.github.io/TEN_REPOSITORY/`.
Các đường dẫn tài nguyên trong trang dùng đường dẫn tương đối để hỗ trợ cả hai dạng.

Trước khi đăng công khai: thêm ảnh chân dung, sửa URL website trong PDF, kiểm tra email/CV và mở trang ở màn hình điện thoại.
