// Nội dung tiếng Anh được lấy từ HTML; sửa bản dịch tiếng Việt trong đối tượng dưới đây.
(() => {
  "use strict";
  const vietnamese = {
    "skip": "Đến nội dung chính",
    "navAbout": "Giới thiệu",
    "navPublications": "Công bố",
    "contact": "Liên hệ",
    "role": "Học viên cao học · Trợ lý nghiên cứu",
    "affiliation": "Trường Đại học Công nghệ, ĐHQGHN · Trung tâm Nghiên cứu AI, VinUniversity",
    "cv": "Hồ sơ học thuật (CV)",
    "location": "Hà Nội, Việt Nam",
    "researchTitle": "Hướng nghiên cứu",
    "topic1": "SLAM thị giác và SLAM chủ động",
    "topic2": "Lập bản đồ và khám phá môi trường bằng LiDAR",
    "topic3": "Hợp nhất dữ liệu đa cảm biến",
    "topic4": "3D Gaussian splatting cho nội soi đại tràng",
    "publicationsTitle": "Các công trình tiêu biểu",
    "reviewPreprint": "Đang phản biện · Bản thảo",
    "review": "Đang phản biện",
    "code": "Mã nguồn",
    "awardsTitle": "Giải thưởng &amp; Hoạt động chuyên môn",
    "contactIntro": "Vui lòng liên hệ với tôi để trao đổi về hợp tác nghiên cứu hoặc các câu hỏi liên quan đến công việc của tôi.",
    "addressLabel": "Địa chỉ",
    "address": "Trường Đại học Công nghệ, ĐHQGHN, Hà Nội, Việt Nam",
    "backTop": "Về đầu trang",
    "award1": "<strong>2024</strong> — Thủ khoa ngành Kỹ thuật Robot, Trường Đại học Công nghệ, ĐHQGHN (GPA: 3.70/4.00).",
    "award2": "<strong>2024</strong> — Giải thưởng khóa luận tốt nghiệp xuất sắc, Trường Đại học Công nghệ, ĐHQGHN (điểm khóa luận: 9.4/10).",
    "bio1": "Tôi hiện là học viên cao học ngành Kỹ thuật Điện tử tại <a href=\"https://uet.vnu.edu.vn/en/\" target=\"_blank\" rel=\"noopener noreferrer\">Trường Đại học Công nghệ, Đại học Quốc gia Hà Nội (UET-VNU)</a>, Việt Nam, đồng thời là trợ lý nghiên cứu tại <a href=\"https://cair.vinuni.edu.vn/\" target=\"_blank\" rel=\"noopener noreferrer\">Trung tâm Nghiên cứu AI (CAIR)</a>, <a href=\"https://vinuni.edu.vn/\" target=\"_blank\" rel=\"noopener noreferrer\">VinUniversity</a>, Việt Nam.",
    "bio2": "Tại CAIR, tôi làm việc với <a href=\"https://vinuni.edu.vn/people/thai-mai-thanh-phd-2/\" target=\"_blank\" rel=\"noopener noreferrer\">TS. Thái Mai Thanh</a> từ năm 2025, nghiên cứu 3D Gaussian splatting trực tuyến và động để tái tạo đại tràng. Luận văn thạc sĩ của tôi tập trung vào SLAM chủ động cho nội soi đại tràng, dự kiến tốt nghiệp vào tháng 6 năm 2027.",
    "bio3": "Từ năm 2022, tôi là thành viên Bộ môn Kỹ thuật Robot tại UET-VNU, dưới sự hướng dẫn của <a href=\"https://sites.google.com/site/xiemhoang/home?authuser=0\" target=\"_blank\" rel=\"noopener noreferrer\">PGS. TS. Hoàng Văn Xiêm</a>, cùng sự dìu dắt trong nghiên cứu của <a href=\"https://thanhnguyencanh.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\">anh Nguyễn Cảnh Thanh</a>. Công việc của tôi bao gồm hợp nhất dữ liệu LiDAR, quán tính và encoder cho robot di động, cùng với khám phá môi trường bằng LiDAR cho UAV. Tôi nhận bằng kỹ sư ngành Kỹ thuật Robot tại VNU-UET vào tháng 12 năm 2024, <a href=\"https://vnexpress.net/nam-sinh-chuyen-hoa-tot-nghiep-thu-khoa-nganh-ky-thuat-robot-4840233.html\" target=\"_blank\" rel=\"noopener noreferrer\">tốt nghiệp thủ khoa ngành.</a>",
    "researchIntro": "Nghiên cứu của tôi tập trung vào SLAM và tái tạo 3D cho robot tự hành và nội soi đại tràng. Tôi nghiên cứu hợp nhất cảm biến và khám phá môi trường cho UAV và robot di động, cùng với SLAM thị giác đơn mắt và các phương pháp Gaussian splatting để tái tạo khung cảnh bên trong đại tràng.",
    "project": "Dự án",
    "accepted": "Đã được chấp nhận"
};
  const elements = [...document.querySelectorAll("[data-i18n]")];
  const english = new Map(elements.map(element => [element, element.innerHTML]));
  const buttons = [...document.querySelectorAll("[data-language]")];
  const description = document.querySelector('meta[name="description"]');
  const englishDescription = description.content;
  const englishTitle = document.title;
  const portrait = document.querySelector(".portrait img");
  const englishPortraitAlt = portrait.alt;
  const nav = document.querySelector("nav");
  const profileLinks = document.querySelector(".profile-links");

  function setLanguage(language) {
    const isVietnamese = language === "vi";
    document.documentElement.lang = language;
    elements.forEach(element => {
      element.innerHTML = isVietnamese
        ? (vietnamese[element.dataset.i18n] ?? english.get(element))
        : english.get(element);
    });
    document.title = isVietnamese ? "Duc Manh Do | Giới thiệu" : englishTitle;
    description.content = isVietnamese
      ? "Duc Manh Do — học viên cao học tại VNU-UET và trợ lý nghiên cứu tại CAIR, VinUniversity. Nghiên cứu SLAM, lập bản đồ robot và tái tạo 3D cho nội soi đại tràng."
      : englishDescription;
    portrait.alt = isVietnamese ? "Ảnh chân dung Đỗ Đức Mạnh" : englishPortraitAlt;
    nav.setAttribute("aria-label", isVietnamese ? "Điều hướng chính" : "Main navigation");
    profileLinks.setAttribute("aria-label", isVietnamese ? "Liên kết cá nhân" : "Profile links");
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    try { localStorage.setItem("site-language", language); } catch { /* Vẫn chuyển được ngôn ngữ khi trình duyệt chặn lưu trữ. */ }
  }

  let language = "en";
  try {
    const saved = localStorage.getItem("site-language");
    if (saved === "en" || saved === "vi") language = saved;
  } catch { /* Dùng tiếng Anh mặc định khi không truy cập được bộ nhớ. */ }
  buttons.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));
  setLanguage(language);
  document.querySelector(".language-switch").hidden = false;
})();
