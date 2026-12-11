/* eslint-disable @next/next/no-img-element */

type LogoProps = {
  size?: number;
  className?: string;
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Logo MA Dance (ảnh gốc từ `public/brand/ma-dance-logo.jpeg`). */
export function MaLogo({ size = 40, className }: LogoProps) {
  return (
    <img
      src={`${BASE_PATH}/brand/ma-dance-logo.jpeg`}
      alt="MA Dance"
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: size, objectFit: "contain", borderRadius: 10 }}
    />
  );
}
