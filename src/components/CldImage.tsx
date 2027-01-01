import { cldUrl } from "@/lib/cld";

type Props = {
  src: string;
  alt: string;
  transform: string;
  className?: string;
  width?: number;
  height?: number;
  /** Load right away, for the main image at the top of a page */
  priority?: boolean;
};

export default function CldImage({
  src,
  alt,
  transform,
  className,
  width,
  height,
  priority = false,
}: Props) {
  // Cloudinary already resizes and optimizes, so a plain <img> is enough here
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={cldUrl(src, transform)}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}