import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n';
import { campaigns, type Campaign } from '../content/campaigns';
import { KeyVisual } from '../components/site/KeyVisual';
import './campaigns.css';

export function Campaigns() {
  const { t } = useLang();
  const [open, setOpen] = useState<Campaign | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <section id="campaigns" className="band cp">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t({ en: 'More campaigns', pt: 'Mais campanhas' })}</h2>
          <p>{t({ en: 'Open one to see the KVs and the cuts.', pt: 'Abra uma para ver os KVs e os cortes.' })}</p>
        </div>
        <div className="cp-grid">
          {campaigns.map((c) => (
            <button type="button" className="cp-card" key={c.slug} onClick={() => setOpen(c)}>
              <KeyVisual title={c.title} src={c.thumb} contain={c.thumbVertical} />
              <span className="cp-meta">
                <span className="cp-title">{c.title}</span>
                <span className="cp-kind">
                  {t(c.kind)}
                  {c.year ? `, ${c.year}` : ''}
                </span>
              </span>
              <span className="cp-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog ref={dlg} className="cp-dlg" onClose={() => setOpen(null)} onClick={(e) => e.target === dlg.current && setOpen(null)}>
        {open && (
          <article className="cp-detail">
            <header className="cp-dh">
              <div>
                <h3>{open.title}</h3>
                <p className="cp-kind">
                  {t(open.kind)}
                  {open.year ? `, ${open.year}` : ''}
                </p>
              </div>
              <button type="button" className="cp-close" onClick={() => setOpen(null)}>
                {t({ en: 'Close', pt: 'Fechar' })}
              </button>
            </header>
            <p className="cp-text">{t(open.text)}</p>
            {open.sources && (
              <p className="cp-src">
                {t({ en: 'Sources: ', pt: 'Fontes: ' })}
                {open.sources.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && ', '}
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label} ↗
                    </a>
                  </span>
                ))}
              </p>
            )}

            {open.trailer && (
              <>
                <h4>{t({ en: 'Trailer', pt: 'Trailer' })}</h4>
                <div className="cp-trailer">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${open.trailer.youtube}`}
                    title={`${open.title} trailer`}
                    loading="lazy"
                    allow="encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
                <p className="cp-src">
                  {t({ en: 'Official upload on YouTube, ', pt: 'Publicação oficial no YouTube, ' })}
                  {open.trailer.source}
                </p>
              </>
            )}

            {open.videos.length > 0 && (
              <>
                <h4>{t({ en: 'Cuts', pt: 'Cortes' })}</h4>
                <div className="cp-videos">
                  {open.videos.map((v) => (
                    <figure key={v.src}>
                      <video
                        src={v.src}
                        poster={v.poster}
                        controls
                        preload="none"
                        playsInline
                        onError={(e) => e.currentTarget.parentElement?.setAttribute('data-failed', '')}
                      />
                      <figcaption>{v.label}</figcaption>
                      <p className="cp-vfail">{t({ en: 'Video unavailable right now.', pt: 'Vídeo indisponível no momento.' })}</p>
                    </figure>
                  ))}
                </div>
              </>
            )}

            {open.gallery.length > 0 && (
              <>
                <h4>KVs</h4>
                <div className="cp-gallery">
                  {open.gallery.map((g) => (
                    <img key={g} src={g} alt={`${open.title} key visual`} loading="lazy" />
                  ))}
                </div>
              </>
            )}

            {open.extra && (
              <>
                <h4>{t(open.extra.title)}</h4>
                <p className="cp-text">{t(open.extra.text)}</p>
                <div className="cp-gallery">
                  {open.extra.images.map((g) => (
                    <img key={g} src={g} alt={t(open.extra!.title)} loading="lazy" />
                  ))}
                </div>
              </>
            )}
          </article>
        )}
      </dialog>
    </section>
  );
}
