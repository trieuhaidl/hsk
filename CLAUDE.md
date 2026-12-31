# hsk.desk.ap.vn: app học từ vựng tiếng Trung (PWA)

HTML, CSS, JS thuần, không cần build, không cần máy chủ xử lý. Người học lưu bài và tiến độ trong `localStorage` của từng máy.

| Tệp | Việc |
|---|---|
| `lessons.js` | Bài có sẵn. Mỗi dòng: chữ Trung \| pinyin \| nghĩa. Cụm từ và câu dùng dấu cách để ngăn từ. `nhom` là cấp (HSK 1 đến HSK 4, Cơ bản), trang chủ chia theo đó |
| `app.js` | Hai nhóm học riêng: Từ vựng (`tu`, `cum`) và Bài khóa (`cau`), không xáo chung. Lật thẻ, Từng thẻ, Nghe (thẻ loa, đọc bằng giọng của máy), Nối cặp, Ghép câu, trộn nhiều bài, soạn bài, sao lưu. Danh sách ôn: Chưa thuộc (`tt-nho` = 0) và Hay quên (`tt-quen`, quên 3 lần thì vào, nhớ ngay 3 lượt liên tiếp thì ra), Nghe chưa rõ (`tt-nghelo`, đánh dấu tay) |
| `nghe.html`, `nghe.css`, `nghe.js` | Luyện nghe: tệp nghe lưu trong IndexedDB `tt-nghe` của máy, sóng âm, lặp câu. Lặp bằng luồng WAV ghép sẵn để vẫn chạy khi tắt màn hình, không điều khiển lặp bằng hẹn giờ |
| Thư viện chung (cuối `nghe.js`) | Đồng bộ bài nghe giữa các máy qua `nghe.desk.ap.vn`, không cần mã (người dùng chọn bỏ mã 25/12/2026). Ai mở app cũng nghe, thêm, xóa được; bài xóa còn giữ trên máy chủ |
| `nghe-chu.js` | Chia câu theo khoảng lặng, khớp chữ với tiếng, `timTuVung` tìm chỗ bắt đầu phần từ vựng trong tệp nghe |
| `nghe-moc.js` | Điểm chia bài khóa / từ vựng đã đo sẵn cho các tệp HSK 3, HSK 4 |
| `sw.js` | Chạy offline. Thêm tệp mới thì ghi vào `FILES` và tăng số ở `CACHE` |

- Chạy thử: `python3 -m http.server 8080 --bind 127.0.0.1`, mở http://localhost:8080
- Cài lên điện thoại bắt buộc phải có HTTPS.
- Không đổi `id` của bài có sẵn, vì tiến độ học lưu theo `id`.
