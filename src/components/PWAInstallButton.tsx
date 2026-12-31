import { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Strings } from '../lib/i18n';
import { ActionButton } from './Primitives';

export function PWAInstallButton({ t }: { t: Strings }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <ActionButton onClick={handleClick}>
        <Download className="h-4 w-4 shrink-0" />
        {t.installApp}
      </ActionButton>

      {showGuide ? (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="cut-corner bg-nobic-card w-full max-w-sm p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="install-guide-title"
              className="font-display font-bold text-[21px] text-nobic-ink"
            >
              {t.installGuideTitle}
            </h2>
            <p className="text-[14px] leading-relaxed text-nobic-muted whitespace-pre-line">
              {isIOS ? t.installGuideIOS : t.installGuideAndroid}
            </p>
            <ActionButton quiet onClick={() => setShowGuide(false)}>
              {t.close}
            </ActionButton>
          </div>
        </div>
      ) : null}
    </>
  );
}
