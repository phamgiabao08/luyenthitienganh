/** Ảnh trang trí: đã thu nhỏ sẵn trong public/images, không mang thông tin nên trình đọc màn hình bỏ qua. */
export function Photo({ src, className = "", eager = false }: { src: string; className?: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element -- ảnh tĩnh đã nén sẵn
  return <img src={src} alt="" loading={eager ? "eager" : "lazy"} decoding="async" className={`object-cover ${className}`} />;
}
