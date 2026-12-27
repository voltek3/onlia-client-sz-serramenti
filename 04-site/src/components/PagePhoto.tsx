export function PagePhoto({ src, mobile, alt = "" }: { src: string; mobile?: string; alt?: string }) {
  return (
    <picture className="page-photo">
      {mobile && <source media="(max-width: 767px)" srcSet={mobile} />}
      <img src={src} alt={alt} loading="eager" fetchPriority="high" />
    </picture>
  );
}
