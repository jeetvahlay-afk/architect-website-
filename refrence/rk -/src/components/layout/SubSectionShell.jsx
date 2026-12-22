import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

/**
 * Subsection layout shell with fixed-header offset and bottom Prev/Next sibling pager.
 */
export function SubSectionShell({
  subItems = [],
  currentPath,
  tone = 'light',
  children,
}) {
  const { theme } = useTheme();
  const isSiteDark = theme === 'dark';
  const isDark = isSiteDark || tone === 'dark';
  const activeIdx = subItems.findIndex((item) => item.path === currentPath);
  const resolvedIdx = activeIdx >= 0 ? activeIdx : 0;
  const prevItem = resolvedIdx > 0 ? subItems[resolvedIdx - 1] : null;
  const nextItem =
    resolvedIdx >= 0 && resolvedIdx < subItems.length - 1 ? subItems[resolvedIdx + 1] : null;

  return (
    <div
      data-cinema-hero={!isSiteDark && tone === 'dark' ? 'true' : undefined}
      className={
        isSiteDark
          ? 'rk-shell-dark'
          : isDark
            ? 'bg-[#0A0908] text-[#FAF8F4]'
            : 'bg-[#FAF8F4] text-[#231F1B]'
      }
    >
      {/* Focused Subsection Content (cleared below 68px fixed header) */}
      <div className="pt-[68px]">{children}</div>

      {/* Bottom Sibling Subsection Pager */}
      {(prevItem || nextItem) && (
        <div
          className={`border-t ${
            isSiteDark
              ? 'bg-[var(--dk-surface)] border-[var(--dk-border)] text-[var(--dk-ink)]'
              : isDark
                ? 'bg-[#11100E] border-[#FAF8F4]/12 text-[#FAF8F4]'
                : 'bg-[#EFEBE3] border-[#231F1B]/12 text-[#231F1B]'
          }`}
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevItem ? (
              <Link
                to={prevItem.path}
                className={`group flex items-center gap-3 p-4 border transition-colors ${
                  isSiteDark
                    ? 'border-[var(--dk-border)] hover:border-[var(--dk-accent)] bg-[var(--dk-canvas)]'
                    : isDark
                      ? 'border-[#FAF8F4]/14 hover:border-[#C8A274]'
                      : 'border-[#231F1B]/14 hover:border-[#8C6B4A] bg-[#FAF8F4]'
                }`}
              >
                <ArrowLeft
                  className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <div>
                  <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${isSiteDark ? 'text-[var(--dk-accent)]' : 'opacity-65'}`}>
                    Previous Subsection
                  </p>
                  <p className="font-display text-xl sm:text-2xl">{prevItem.label}</p>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextItem && (
              <Link
                to={nextItem.path}
                className={`group flex items-center justify-end gap-3 p-4 border text-right transition-colors ${
                  isSiteDark
                    ? 'border-[var(--dk-border)] hover:border-[var(--dk-accent)] bg-[var(--dk-canvas)]'
                    : isDark
                      ? 'border-[#FAF8F4]/14 hover:border-[#C8A274]'
                      : 'border-[#231F1B]/14 hover:border-[#8C6B4A] bg-[#FAF8F4]'
                }`}
              >
                <div>
                  <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${isSiteDark ? 'text-[var(--dk-accent)]' : 'opacity-65'}`}>
                    Next Subsection
                  </p>
                  <p className="font-display text-xl sm:text-2xl">{nextItem.label}</p>
                </div>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
