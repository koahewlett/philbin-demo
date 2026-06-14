import Image from "next/image";
export function ProductImage({ src, alt, className = "" }: { src: string | null; alt: string; className?: string }) {
  const safeSrc = src || "/products/placeholder.svg";
  return <Image src={safeSrc} alt={alt} width={720} height={720} className={`object-cover ${className}`} />;
}
