# Dự án: furyfish-studio
 
## 📅 Cập nhật mới nhất: 28/12/2026
 
### 🎮 Games
- Thêm game: **Coral Smash** (App ID: 6850585100).
- Thêm game: **Toy-Box Royale** (App ID: 6842925344).
- Thêm app: **Mein Pass: German Citizenship** (App ID: 6763868677).
- `update_games.py` tự tìm app mới theo Developer ID 1871483749.
- Thêm game: **Doodle Chef** (App ID: 6773718699).
- Thêm game: **Emo Kat** (App ID: 6758240079).
- Tích hợp hình ảnh minh họa cho game:
  - `assets/doodle_chef.webp` (Doodle Chef)
  - `assets/coral_smash.webp` (Coral Smash)
  - `assets/ant_smash.webp` (Ant Smash: Bug Smasher)
  - `assets/emo_kat.webp` (Emo Kat)
 
### 🎨 UI/UX Enhancements
- Nâng cấp **Game Cards** trên trang chủ:
  - Hiển thị hình ảnh minh họa thay vì chỉ text.
  - Hiệu ứng **Hover Zoom** cho hình ảnh.
  - Thiết kế **Glassmorphism** (mềm mại, bo góc 28px).
  - Animation `fadeInUp` được tinh chỉnh.
 
### 🛠️ Cấu trúc hệ thống
- Tạo thư mục `assets/` để lưu trữ tài nguyên hình ảnh.
- Viết script `update_games.py` để tự động kéo dữ liệu (icon, thể loại, subtitle, giá, tên) từ **App Store API** & **HTML**.
- Cập nhật `games.json` schema: thêm các trường `id`, `genres`, `price`, `subtitle`, và đường dẫn ảnh trực tiếp từ Apple.
- Cập nhật `main.js`: render HTML mới hiển thị đầy đủ thông tin metadata của game.
- Cập nhật `styles.css`: Thêm các class styling xịn xò cho thông tin game (`.game-header`, `.game-genres`, `.game-subtitle`, v.v.).
- Cập nhật `privacy.html`: Bao gồm thông tin về Camera/Face Tracking cho Emo Kat.
 
---
*Cập nhật bởi Antigravity AI.*
