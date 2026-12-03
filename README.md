# Sổ tay AI — GitHub Pages

Website học từ vựng tiếng Anh dành cho mọi lứa tuổi, có intro, sách hướng dẫn theo chặng, ghép prompt, bài tập, flashcard, ôn tập và dịch thuật.

## Dữ liệu

Bản này chạy hoàn toàn trong trình duyệt. Hồ sơ, mật khẩu đã băm, từ vựng và tiến độ được lưu bằng IndexedDB trên từng trình duyệt. Không có máy chủ xác thực; mật khẩu hồ sơ chỉ giúp phân biệt người dùng trên máy, không bảo vệ dữ liệu trước người có quyền truy cập thiết bị. Xóa dữ liệu website sẽ xóa hồ sơ.

Bảng xếp hạng hiển thị 10 hồ sơ mô phỏng giống nhau trên mọi trình duyệt, cùng các hồ sơ đã chọn tham gia trên máy hiện tại. Nghĩa của dấu * bên cạnh hồ sơ được ghi ngắn gọn trong chú thích bảng. Chấm điểm chạy ở phía trình duyệt nên chỉ phù hợp tự học.

Trang `tao-tai-khoan-kiem-thu.html` tạo các hồ sơ đăng nhập thử trong trình duyệt hiện tại. Trang `xep-hang-mau.html` cho xem bảng mẫu và biểu đồ 7 ngày mà không cần đăng nhập.

Agen AI mặc định chạy Gemma 4 qua Cloudflare Workers AI. Khi gửi, trình duyệt chuyển câu hỏi và tối đa bốn lượt hỏi đáp gần nhất tới Worker. Lịch sử lưu theo hồ sơ bằng IndexedDB. Khi bật Tìm trên web, trình duyệt gửi từ khóa của câu hỏi tới Wikimedia để tìm nguồn.

Chế độ Nhẹ (Qwen 1.5B, tải khoảng 870 MB) và Mạnh hơn (Qwen 3B, khoảng 1,74 GB) chạy bằng WebLLM trên thiết bị có WebGPU. Dịch thuật gửi câu người dùng nhập đến Google/MyMemory khi bấm Dịch.

## Xuất bản

Trong Settings → Pages, chọn Deploy from a branch, nhánh main, thư mục /(root), rồi Save. Các đường dẫn đều tương đối để chạy dưới /so-tay-ai/.

Mở website bằng HTTPS; không mở index.html trực tiếp bằng file://.

## Worker Agen AI

Worker `may-ai` dùng `may-ai-cloud-worker.mjs` cùng mô-đun `may-ai-prompt.mjs`. Nó cần hai binding trên Cloudflare: `AI` (Workers AI) và `CHAT_RATE` (giới hạn 8 yêu cầu mỗi 60 giây theo địa chỉ IP). Endpoint công khai dùng Cloudflare Workers Free để giới hạn sử dụng theo hạn mức miễn phí. Khi đổi địa chỉ Worker, cập nhật endpoint trong `may-ai-cloud.mjs` và origin trong mã Worker.

## Font

Các font đi kèm có giấy phép trong OFL.txt.

## Đăng nhập Google và Facebook

Google và Facebook được xác thực bằng Firebase Authentication. Người học có thể dùng cùng tài khoản Google trên các trình duyệt có hỗ trợ cửa sổ đăng nhập. Tên đăng nhập và mật khẩu cục bộ chỉ dùng trên trình duyệt đã tạo hồ sơ. Flashcard, bài tập và lịch sử chat vẫn lưu trong trình duyệt. Nếu trình duyệt chặn IndexedDB, ứng dụng báo khi chuyển sang phiên tạm thời.

1. Tạo dự án Firebase, thêm một Web App rồi bật **Authentication**. Thêm `hiang14112010-hash.github.io` vào **Authentication → Settings → Authorized domains**.
2. Bật **Google** trong **Sign-in method**. Để bật **Facebook**, tạo App trong Meta for Developers, nhập App ID và App Secret vào Firebase Authentication, rồi thêm URL callback mà Firebase cung cấp vào phần **Valid OAuth Redirect URIs** trong Meta. Đưa app Meta về trạng thái cho phép người dùng công khai đăng nhập.
3. Điền cấu hình Web App công khai vào `social-auth-config.mjs`. Đặt `enabledProviders` thành `['google', 'facebook']` với các phương thức đã bật thật. App Secret của Facebook chỉ nhập trong Firebase Console.
