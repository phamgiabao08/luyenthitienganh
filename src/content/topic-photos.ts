/**
 * Ảnh minh họa của từng chủ đề từ vựng và của giao diện, trong public/images/chu-de và public/images/giao-dien.
 * Mọi ảnh có giấy phép CC0. Tác giả và trang nguồn ghi trong public/images/NGUON.md.
 */
const PHOTO: Record<string, string> = {
  "dong-tu-hang-ngay": "hang-ngay", "thoi-gian": "thoi-gian", "noi-chon": "noi-chon", "tinh-tu-co-ban": "tinh-tu",
  "van-phong": "van-phong", "nhan-su": "nhan-su", "mua-hang": "mua-hang", "tai-chinh": "tai-chinh", "kinh-doanh": "kinh-doanh",
  "du-lich": "du-lich", "an-uong": "an-uong", "suc-khoe": "suc-khoe", "nha-o": "nha-o", "san-xuat": "san-xuat", "su-kien": "su-kien",
  "mo-rong-van-phong": "van-phong-2", "mo-rong-nhan-su": "nhan-su-2", "mo-rong-tai-chinh": "tai-chinh-2", "mo-rong-mua-hang": "mua-hang-2",
  "mo-rong-di-lai": "du-lich-2", "mo-rong-co-so-vat-chat": "co-so-vat-chat", "mo-rong-tiep-thi": "tiep-thi", "mo-rong-cham-soc-khach-hang": "khach-hang",
  "mo-rong-cong-nghe": "cong-nghe", "mo-rong-nha-hang-khach-san": "khach-san", "mo-rong-suc-khoe": "suc-khoe-2", "mo-rong-nha-o-cong-dong": "cong-dong",
  // Collocation và bộ thông dụng dùng chung ảnh với các chủ đề gần nghĩa.
  "cum-tu-hop-va-lich": "thoi-gian", "cum-tu-cong-viec": "van-phong-2", "cum-tu-giao-tiep": "van-phong", "cum-tu-tuyen-dung": "nhan-su", "cum-tu-mua-ban": "mua-hang", "cum-tu-tien": "tai-chinh", "cum-tu-hop-dong": "kinh-doanh", "cum-tu-khach-hang": "khach-hang", "cum-tu-van-chuyen": "co-so-vat-chat", "cum-tu-tiep-thi": "tiep-thi", "cum-tu-du-lich": "du-lich", "cum-tu-san-xuat": "san-xuat", "cum-tu-so-lieu": "cong-nghe", "cum-tu-quyet-dinh": "nhan-su-2", "cum-tu-gioi-tu": "noi-chon", "cum-tu-trang-tu": "tinh-tu",
  // Bộ thông dụng dùng chung ảnh với các chủ đề gần nghĩa.
  "thong-dung-con-nguoi": "nhan-su", "thong-dung-cam-xuc": "tinh-tu", "thong-dung-co-the": "suc-khoe", "thong-dung-do-vat": "nha-o", "thong-dung-an-uong": "an-uong", "thong-dung-quan-ao": "mua-hang", "thong-dung-so-luong": "thoi-gian", "thong-dung-vi-tri": "noi-chon", "thong-dung-thien-nhien": "cong-dong", "thong-dung-hoc-tap": "hang-ngay", "thong-dung-cong-viec": "van-phong", "thong-dung-thuong-mai": "kinh-doanh", "thong-dung-tien-bac": "tai-chinh", "thong-dung-luat-chinh-quyen": "van-phong-2", "thong-dung-may-moc": "cong-nghe", "thong-dung-van-hoa": "su-kien", "thong-dung-giai-tri": "du-lich", "thong-dung-hanh-dong": "hang-ngay", "thong-dung-suy-nghi": "nhan-su-2", "thong-dung-thay-doi": "co-so-vat-chat", "thong-dung-tinh-chat": "tinh-tu", "thong-dung-tu-noi": "tiep-thi", "thong-dung-san-xuat": "san-xuat", "thong-dung-xa-hoi": "cong-dong", "thong-dung-khai-niem": "khach-hang",
};

export const topicPhoto = (slug: string) => `/images/chu-de/${PHOTO[slug] ?? "hang-ngay"}.webp`;
