# Hướng dẫn tùy chỉnh — Noel Gift Mobile v2 ("Nơi Tình Yêu Bắt Đầu") 🎄❤️

Web gồm **6 chương tương tác** tối ưu riêng cho màn hình điện thoại, chạy ngay khi mở `index.html` (không cần cài thêm phần mềm).

## Hành trình 6 chương
1. **Khóa PIN (`0105`)**: Có nút gợi ý nhỏ + chuông chạm nhẹ + tự phát nhạc *Nơi Tình Yêu Bắt Đầu – Bùi Anh Tuấn*.
2. **Mở màn điện ảnh (Intro)**: 3 dòng chữ dẫn chuyện theo tiếng piano dạo (có nút `Bỏ qua ❯`).
3. **Cây thông 3D & 3 hộp quà bí mật**: Vuốt ngang xoay cây thông 3D theo quán tính, chạm 3 hộp quà bên dưới để đọc lời nhắn bí mật.
4. **Phong bì 3D dấu sáp & Thiệp 3 trang**: Chạm dấu sáp `05·10` (ngày đầu làm quen) mở phong bì 3D, lật mượt 3 trang thiệp (Trang 1 giữ nguyên lời chúc gốc).
5. **Thả đèn trời ước nguyện**: Nhập hoặc chọn nhanh điều ước rồi thả đèn bay lên trời đêm.
6. **Grand Finale — Trái tim `9×8`**:
   - Chạm từng ô trái tim để hiện 20 lời nhắn ngọt ngào.
   - **Nhấn giữ tâm `01 · 05` (`1.2s`)** để nhận cái ôm + mưa tim + pháo hoa trái tim.
   - Chạm bầu trời hoặc nút `🎆` để bắn pháo hoa hình trái tim.
   - Thanh **Mini Dock** góc phải dưới (`🎆` `🏮` `💌` `🎄`) để xem lại bất kỳ chương nào.

> **Live Lyric & Điệp khúc tuyết rơi:** Thanh lời bài hát phía trên tự chạy theo file `audio/noi-tinh-yeu-bat-dau.mp3`. Đúng 2 đoạn điệp khúc (`00:46` và `01:28`), tuyết sẽ rơi nhanh hơn, bầu trời rực sáng hơn và bắn pháo hoa trái tim theo nhạc!

## Tùy chỉnh nhanh trong `app.js` (mục `CONFIG`)
Mở file `app.js`, tất cả nội dung đều nằm gọn ở đầu file:
- `passcode`: Mật khẩu 4 số (hiện tại `"0105"` — sinh nhật em).
- `pinHint`: Gợi ý ở màn khóa (`01/05` sinh nhật em).
- `sealLabel`: Dòng chữ trên dấu sáp phong bì (hiện tại `"05·10"` — ngày đầu làm quen).
- `loveStartDate`: Điền dạng `"YYYY-MM-DD"` (VD `"2026-10-05"`) nếu muốn hiện chính xác *"Từ 05/10 · Đã bên nhau X ngày ❤️"* ở Chương 6. Để `""` sẽ tự hiện *"Từ ngày làm quen 05/10 · Còn X ngày tới Noel 🎄"*.
- `introLines`: 3 câu mở màn Chương 2.
- `secretGifts`: 3 hộp quà bí mật ở Chương 3.
- `letterPages`: 3 trang thiệp & chữ ký cuối thư ở Chương 4.
- `wishPresets`: 3 gợi ý điều ước nhanh ở Chương 5.
- `sweetNotes`: 20 câu nhắn ngọt ngào khi chạm từng ô trái tim ở Chương 6.
- `scratchPrize`: Nội dung bí mật dưới **Thẻ Cào Nhũ Vàng (`🎫`)** ở Chương 6.
- `centerPhoto` / `galleryPhotos`: Khi muốn gắn ảnh thật vào trái tim `9×8`, bỏ ảnh vào thư mục `photos/` và điền đường dẫn tương ứng.

## Gửi link cho người yêu mở trên điện thoại
- **Cùng Wi-Fi ở nhà:** `http://192.168.99.56:5505/` *(khi server máy bro đang chạy)*.
- **Gửi online (Netlify Drop – miễn phí):**
  1. Vào https://app.netlify.com/drop
  2. Kéo nguyên thư mục `noel-gift-mobile` thả vào.
  3. Copy link `.netlify.app` gửi người yêu mở bằng điện thoại!
