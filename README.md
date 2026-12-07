# Sổ tay AI — GitHub Pages

Website học từ vựng tiếng Anh dành cho mọi lứa tuổi, có intro, sách hướng dẫn theo chặng, ghép prompt, bài tập, flashcard, ôn tập và dịch thuật.

## Dữ liệu

Flashcard có thêm 10.000 từ Anh–Việt có thể học ngay. Bộ lọc trình độ dùng nhãn gợi ý A1–C2 từ danh sách tham chiếu và mô hình ước tính. Mục **Hôm nay** tiếp tục mở 3 từ mỗi ngày theo giờ Việt Nam từ danh sách đã chuẩn bị. Mã thẻ đã có được giữ để khớp với tiến độ và lịch ôn. Nguồn và giấy phép nằm trong `vocabulary-credits.txt`.

Tài khoản đăng ký bằng tên và mật khẩu trên GitHub Pages lưu hồ sơ, thẻ từ, tiến độ và lịch sử chat theo tài khoản. Hồ sơ cũ tự đồng bộ khi người dùng đăng nhập đúng mật khẩu trên trình duyệt đã tạo hồ sơ. Sau đó, người dùng có thể đăng nhập trên máy khác bằng cùng tên và mật khẩu. Nếu tên đã trùng, chọn tên khác trong mục **Tài khoản**. Bản sao trên máy của hồ sơ cũ được lưu bằng IndexedDB.

Bảng xếp hạng trên trình duyệt hiển thị các hồ sơ có XP và đã chọn tham gia trên cùng trình duyệt. Bảng trực tuyến dùng XP đã lưu của các tài khoản đã bật chia sẻ tên hiển thị và điểm với những người học khác. Bảng xếp hạng có thêm hồ sơ minh họa với điểm mẫu và một ghi chú trong phần tính điểm. Biểu đồ tiến độ minh họa nằm ở trang xem mẫu.

Tài khoản được mời xuất hiện với trạng thái chờ kích hoạt và 0 XP. Mỗi người đặt mật khẩu qua link riêng `kich-hoat.html` dùng một lần, rồi chọn chia sẻ tên và tiến độ trên bảng.

Trang `tao-tai-khoan-kiem-thu.html` tạo các hồ sơ đăng nhập thử trong trình duyệt hiện tại. Trang `xep-hang-mau.html` cho xem bảng mẫu và biểu đồ tiến độ trong 7 hoặc 30 ngày mà không cần đăng nhập.

Agen AI mặc định chạy Gemma 4 qua Cloudflare Workers AI. Khi gửi, trình duyệt chuyển câu hỏi và tối đa bốn lượt hỏi đáp gần nhất tới Worker. Khi bật Tìm trên web, trình duyệt gửi từ khóa của câu hỏi tới Wikimedia để tìm nguồn.

Chế độ Nhẹ (Qwen 1.5B, tải khoảng 870 MB) và Mạnh hơn (Qwen 3B, khoảng 1,74 GB) chạy bằng WebLLM trên thiết bị có WebGPU. Dịch thuật gửi câu người dùng nhập đến Google/MyMemory khi bấm Dịch.

## Xuất bản

Trong Settings → Pages, chọn Deploy from a branch, nhánh main, thư mục /(root), rồi Save. Các đường dẫn đều tương đối để chạy dưới /so-tay-ai/.

Mở website bằng HTTPS; không mở index.html trực tiếp bằng file://.

## Worker Agen AI

Worker `may-ai` dùng `may-ai-cloud-worker.mjs` cùng mô-đun `may-ai-prompt.mjs`. Nó cần hai binding trên Cloudflare: `AI` (Workers AI) và `CHAT_RATE` (giới hạn 8 yêu cầu mỗi 60 giây theo địa chỉ IP). Endpoint công khai dùng Cloudflare Workers Free để giới hạn sử dụng theo hạn mức miễn phí. Khi đổi địa chỉ Worker, cập nhật endpoint trong `may-ai-cloud.mjs` và origin trong mã Worker.

## Worker tài khoản

Worker `so-tay-ai-accounts` dùng `accounts-worker.mjs`, đóng gói dưới dạng ES module cùng các mô-đun mà Worker nhập. Áp dụng `accounts-schema.sql` cho D1 và gắn binding `ACCOUNTS`. Worker cần hai binding Rate Limiting `AUTH_IP` và `AUTH_USERNAME`, biến `SITE_ORIGIN` và bí mật ngẫu nhiên `PASSWORD_PEPPER`. Giữ cùng bí mật khi cập nhật Worker để mật khẩu đã đăng ký tiếp tục hoạt động. Địa chỉ Worker và origin của trang được đặt trong `browser-accounts.mjs`.

## Font

Các font đi kèm có giấy phép trong OFL.txt.

## Đăng nhập Google và Facebook

Google và Facebook được xác thực bằng Firebase Authentication. Người học có thể dùng cùng tài khoản Google trên các trình duyệt có hỗ trợ cửa sổ đăng nhập. Tên đăng nhập và mật khẩu cục bộ chỉ dùng trên trình duyệt đã tạo hồ sơ. Flashcard, bài tập và lịch sử chat vẫn lưu trong trình duyệt. Nếu trình duyệt chặn IndexedDB, ứng dụng báo khi chuyển sang phiên tạm thời.

1. Tạo dự án Firebase, thêm một Web App rồi bật **Authentication**. Thêm `hiang14112010-hash.github.io` vào **Authentication → Settings → Authorized domains**.
2. Bật **Google** trong **Sign-in method**. Để bật **Facebook**, tạo App trong Meta for Developers, nhập App ID và App Secret vào Firebase Authentication, rồi thêm URL callback mà Firebase cung cấp vào phần **Valid OAuth Redirect URIs** trong Meta. Đưa app Meta về trạng thái cho phép người dùng công khai đăng nhập.
3. Điền cấu hình Web App công khai vào `social-auth-config.mjs`. Đặt `enabledProviders` thành `['google', 'facebook']` với các phương thức đã bật thật. App Secret của Facebook chỉ nhập trong Firebase Console.
