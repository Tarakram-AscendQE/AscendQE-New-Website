interface ScreenShotProps {
  src: string;
  alt: string;
  caption: string;
}

/** A product screen in a framed card. On phones it scrolls sideways so its text stays readable (platforms.css). */
export function ScreenShot({ src, alt, caption }: ScreenShotProps) {
  return (
    <figure className="shot-wrap">
      <div className="shot">
        <div className="shot-scroll">
          <img src={src} alt={alt} loading="lazy" width={1440} />
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
