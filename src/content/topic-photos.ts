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
};

export const topicPhoto = (slug: string) => `/images/chu-de/${PHOTO[slug] ?? "hang-ngay"}.webp`;
