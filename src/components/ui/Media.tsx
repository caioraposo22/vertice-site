import Image, { type ImageProps } from "next/image";

/**
 * Wrapper de imagem: fotos reais (jpg/png/webp/avif) passam pela otimização
 * do Next.js; os SVGs demonstrativos são servidos como estão.
 */
export function Media(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  const isSvg = src.endsWith(".svg");
  return <Image {...props} unoptimized={isSvg || props.unoptimized} />;
}
