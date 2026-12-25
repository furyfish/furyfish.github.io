# Furyfish Studio

Website landing page cho Furyfish Studio - Studio phát triển game với phong cách nghệ thuật vẽ tay.

## 🌐 GitHub Pages

Website được host tại GitHub Pages.

## 📁 Cấu Trúc File

```
furyfish-studio/
├── index.html      # Trang HTML chính
├── styles.css      # CSS styles
├── main.js         # JavaScript (đa ngôn ngữ, load games)
├── games.json      # Danh sách game (dễ mở rộng)
├── assets/         # Thư mục chứa hình ảnh game
├── thi-quoc-tich-duc/  # Trang 33 câu hỏi thi quốc tịch Đức (tiếng Việt)
├── sitemap.xml     # Thêm trang mới vào đây
├── _config.yml     # Các file không đưa lên website
└── README.md       # Tài liệu
```

## 🎮 Thêm Game Mới

Chạy `python3 update_games.py`: script tự tìm app mới trên tài khoản App Store và cập nhật `games.json`.

Sau đó, trong `main.js`, thêm ảnh và nội dung chi tiết (EN, DE, VI) vào `projectDetails` và chép danh sách mới vào `fallbackGames`. Cuối cùng chạy `node check.js --fix`: lệnh này cập nhật danh sách game tĩnh trong `index.html` (cho Google đọc) và kiểm tra không thiếu gì.

## 🌍 Đa Ngôn Ngữ

Website hỗ trợ 3 ngôn ngữ:
- **English (EN)** - Mặc định
- **Tiếng Việt (VI)**
- **Deutsch (DE)**

Để thêm/sửa bản dịch, chỉnh sửa object `translations` trong file `main.js`.

## ✨ Tính Năng

- **Phong cách nghệ thuật**: Thiết kế với mây trôi, đồi cỏ xanh
- **Responsive**: Hiển thị tốt trên mọi thiết bị
- **Dễ mở rộng**: Thêm game qua file JSON
- **Multi-language**: Hỗ trợ EN, DE, VI
- **Animation**: Các hiệu ứng mượt mà, chuyên nghiệp

## 📱 Danh Sách Game & App

1. **Doodle Chef: Draw & Cook** - [App Store](https://apps.apple.com/app/doodle-chef/id6773718699)
2. **Ant Smash: Bug Smasher** - [App Store](https://apps.apple.com/app/ant-smash-bug-smasher/id6758212034)
3. **Emo Kat** - [App Store](https://apps.apple.com/app/emo-kat/id6758240079)
4. **Toy-Box Royale** - [App Store](https://apps.apple.com/app/toy-box-royale/id6842925344)
5. **Mein Pass: German Citizenship** - [App Store](https://apps.apple.com/app/mein-pass-german-citizenship/id6763868677)

## 📬 Liên Hệ

Email: furyfish.studio@gmail.com

