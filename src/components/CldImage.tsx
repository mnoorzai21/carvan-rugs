import { cldUrl } from "@/lib/cld";

type Props = {
  src: string;
  alt: string;
  transform: string;
  className?: string;
};

export default function CldImage({ src, alt, transform, className }: Props) {
  // Cloudinary already resizes and optimizes, so a plain <img> is enough here
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={cldUrl(src, transform)} alt={alt} loading="lazy" className={className} />;
}