import './key-visual.css';

type Props = {
  title: string;
  /** Image in public/img. Without it, a typographic card in the site's dot pattern stands in. */
  src?: string;
  className?: string;
  /** Show the whole image (a vertical KV in a horizontal card), over a blurred copy of itself. */
  contain?: boolean;
};

/** A campaign key visual, or its placeholder until the real KV is added. */
export function KeyVisual({ title, src, className = '', contain }: Props) {
  return (
    <figure className={`kv ${contain ? 'kv-contain' : ''} ${className}`}>
      {/* The blurred backdrop is decoration, so it is a CSS background, not an image. */}
      {src && contain && <div className="kv-bg" aria-hidden="true" style={{ backgroundImage: `url(${src})` }} />}
      {src ? (
        <img className="kv-fg" src={src} alt={`${title} key visual`} loading="lazy" />
      ) : (
        <div className="kv-ph" aria-label={title}>
          <span>{title}</span>
        </div>
      )}
    </figure>
  );
}
