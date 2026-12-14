import './key-visual.css';

type Props = {
  title: string;
  /** Image in public/img. Without it, a typographic card in the site's dot pattern stands in. */
  src?: string;
  className?: string;
};

/** A campaign key visual, or its placeholder until the real KV is added. */
export function KeyVisual({ title, src, className = '' }: Props) {
  return (
    <figure className={`kv ${className}`}>
      {src ? (
        <img src={src} alt={`${title} key visual`} loading="lazy" />
      ) : (
        <div className="kv-ph" aria-label={title}>
          <span>{title}</span>
        </div>
      )}
    </figure>
  );
}
