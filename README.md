# Thiệp cưới online Tín & Lài — Phạm Đức Studio

Link gửi khách: https://phamducstudio-creator.github.io/thiep-tin-lai/

## Sửa nhanh
- **Thông tin thiệp** (tên, ngày giờ, địa điểm, cha mẹ, số điện thoại, tài khoản mừng cưới): khối `CFG` ở đầu `index.html`.
- **Nhạc mặc định**: sửa 1 dòng trong `nhac.txt` (tên bài hoặc mã bài trong kho `nhac-thiep`). Hoặc trên thiệp bấm ♪ → "Đổi nhạc mặc định (studio)".
- **Bài riêng của cặp này**: `vay-cuoi.mp3`.
- **Ảnh**: `img/01.jpg` … `img/22.jpg` (02 = bìa, 05 = chú rể, 03 = cô dâu, 07/14/15 = cụm ảnh, 08 = ảnh tràn, 20/21 = ảnh nền xanh, 17 = cảm ơn, còn lại là album).

## Lời chúc & xác nhận tham dự
- Lưu vào Google Sheet "Thiệp cưới online - Lời chúc & Xác nhận" (tài khoản phamduc.studio@gmail.com), trang `LoiChuc` và `XacNhan`.
- Mã thiệp: `tin-lai` (`CFG.code`). Thiệp cặp khác dùng chung kho, đổi mã riêng.
- Ẩn một lời chúc: gõ `x` vào cột "Ẩn" của dòng đó.
- Mã kho (Apps Script): `apps-script/Code.gs`. Lưu ý: Apps Script cấm tham số tên `c` và `sid`, nên mã thiệp gửi bằng tham số `ma`.

## Làm thiệp cho cặp mới
1. Tạo repo trống mới trên tài khoản `phamducstudio-creator`, công khai.
2. Chép toàn bộ thư mục này, thay ảnh trong `img/`, sửa `CFG` (đổi `code` thành mã mới), sửa `nhac.txt`.
3. Đẩy lên, vào Settings → Pages → Branch `main` → Save. 1–2 phút sau có link `phamducstudio-creator.github.io/<tên-repo>/`.
