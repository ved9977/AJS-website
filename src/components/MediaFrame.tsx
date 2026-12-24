import { useState } from 'react';
import { Building2, Cpu } from 'lucide-react';
import type { DivisionKey } from '../types';

interface MediaFrameProps {
  src?: string;
  alt: string;
  division?: DivisionKey;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  division = 'veltriq',
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const [detectedPortrait, setDetectedPortrait] = useState(false);
  const isWeldingPhoto = Boolean(src?.includes('be050df975961d78b080888108d9dd79_60f29ae6'));
  const anchorTop =
    !isWeldingPhoto &&
    (detectedPortrait || Boolean(src?.includes('9b74ff4a6b639de709767e7db2a7ced6_41bc7bbc')));

  if (!src || failed) {
    const isTech = division === 'veltriq';
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${
          isTech
            ? 'bg-gradient-to-br from-slate-900 via-sky-950 to-cyan-950 text-sky-100'
            : 'bg-gradient-to-br from-zinc-900 via-stone-900 to-orange-950 text-orange-100'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        {isTech ? (
          <Cpu className="w-8 h-8 opacity-75 mb-3" strokeWidth={1.5} />
        ) : (
          <Building2 className="w-8 h-8 opacity-75 mb-3" strokeWidth={1.5} />
        )}
        <span className="text-xs font-medium tracking-wide opacity-80 max-w-[220px] leading-relaxed">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-slate-900 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalHeight > img.naturalWidth * 1.05) {
            setDetectedPortrait(true);
          }
        }}
        className={`w-full h-full object-cover ${
          isWeldingPhoto ? 'object-[50%_75%]' : anchorTop ? 'object-top' : ''
        } ${imgClassName}`}
      />
    </div>
  );
}
