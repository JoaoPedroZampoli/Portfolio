import clsx from "clsx";
import NextImage from "next/image";

interface PostCoverProps {
  /** Caminho em public/. Sem ele, o quadro mostra o mapa do site. */
  src?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

/** Capa de um post, sempre em 16:9. */
export function PostCover({ src, alt, sizes, priority }: PostCoverProps) {
  return (
    <div className={clsx("post-cover", !src && "map map-poa")}>
      {src ? (
        <NextImage fill alt={alt} priority={priority} sizes={sizes} src={src} />
      ) : null}
    </div>
  );
}
