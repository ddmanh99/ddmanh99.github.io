## Nội dung đã điền

Tiểu sử, hướng nghiên cứu, 5 công trình, giải thưởng, hoạt động nghiên cứu,
email và Google Scholar được tổng hợp từ `assets/files/CV_Do_Duc_Manh.pdf`.
Trạng thái công trình được giữ theo CV; chưa xác minh cập nhật bên ngoài.
Tên tác giả bài ICMAEE 2024 được giữ nguyên cách ghi `M. D. Duc` trong CV.

## Xem trang trên máy

Mở `index.html` bằng trình duyệt. Sau khi sửa và lưu, tải lại trang.
Có thể dùng tiện ích Live Server trong VS Code.

## Những chỗ còn cần bạn bổ sung

- **Ảnh chân dung:** đã dùng `assets/images/4x6.jpg`. Muốn đổi ảnh, thay `src`, `alt` và kích thước trong thẻ `<img>` ở phần About.
- **GitHub cá nhân:** CV có URL website `https://ddmanh99.github.io/`, chưa có URL hồ sơ GitHub. Khi có URL đúng, thêm vào khối `profile-links`, ví dụ `<a href="https://github.com/USERNAME">GitHub</a>`.
- **Website cá nhân:** CV mới đã sửa đúng URL `https://ddmanh99.github.io/`. Trang dùng URL này trong thẻ canonical. Liên kết Curriculum vitae trỏ trực tiếp đến PDF mới; không cần đổi đường dẫn khi thay PDF cùng tên.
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

Trước khi đăng công khai: kiểm tra email/CV và mở trang ở màn hình điện thoại.

## Ảnh minh họa bài báo

Đã thêm ảnh nhỏ bên trái mỗi bài báo. Xem [hướng dẫn thêm ảnh](assets/images/publications/README.md) để thay 5 ảnh giữ chỗ bằng JPG/PNG/WebP của bạn.

## Chế độ EN / VI

Nút EN / VI nằm trên thanh điều hướng. Mặc định là tiếng Anh; lựa chọn được lưu trên trình duyệt.
Sửa nội dung tiếng Anh trong `index.html`; sửa bản dịch tiếng Việt tương ứng trong `assets/js/language.js` (đối tượng `vietnamese`).
Thuộc tính `data-i18n` nối nội dung HTML với bản dịch. Khi thêm đoạn mới, gắn khóa mới và thêm bản dịch cùng khóa.
Tên bài báo, tên hội nghị và tên tác giả giữ nguyên để thuận tiện tra cứu. File CV vẫn là bản PDF bạn cung cấp.
Nếu JavaScript bị tắt, nội dung tiếng Anh vẫn hiển thị bình thường.
