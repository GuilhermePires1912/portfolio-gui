import { createContext, useContext, useState, type ReactNode } from 'react';

/**
 * The x-ray lens: in a few chosen spots the cursor becomes a ball that shows
 * the code around what is under it, and "Source" turns the whole page into code.
 *
 * This file is the stable API the sections use. The foundation ships it as a
 * no-op so sections can wrap their spots in <Inspect> right away; the lens PR
 * fills in the behaviour without touching any section.
 */
type LensCtx = {
  /** Whole page shown as code. */
  source: boolean;
  toggleSource: () => void;
};

const Ctx = createContext<LensCtx | null>(null);

export function LensProvider({ children }: { children: ReactNode }) {
  const [source, setSource] = useState(false);
  return <Ctx.Provider value={{ source, toggleSource: () => setSource((s) => !s) }}>{children}</Ctx.Provider>;
}

export function useLens(): LensCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useLens must be used inside <LensProvider>');
  return v;
}

type InspectProps = {
  children: ReactNode;
  /** The code shown inside the lens for this spot. Defaults to the element's own markup. */
  code?: string;
  className?: string;
};

/** Marks one of the few spots where the cursor turns into the lens. */
export function Inspect({ children, className }: InspectProps) {
  return (
    <div className={className} data-inspect="">
      {children}
    </div>
  );
}
