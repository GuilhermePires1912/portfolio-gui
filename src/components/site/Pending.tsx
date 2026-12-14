import type { L } from '../../content/types';
import { useLang } from '../../i18n';

type Props = { id: string; title: L; pr: string };

/**
 * Placeholder for a section whose PR has not landed yet. Each section lives in
 * its own file under src/sections, so section PRs never touch the same lines.
 */
export function Pending({ id, title, pr }: Props) {
  const { t } = useLang();
  return (
    <section id={id} className="band">
      <div className="wrap">
        <div className="sec-h">
          <h2>{t(title)}</h2>
          <p>{pr}</p>
        </div>
        <div style={{ height: 160, border: '1px dashed var(--line)' }} />
      </div>
    </section>
  );
}
