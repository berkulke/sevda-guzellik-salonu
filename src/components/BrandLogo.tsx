export interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Sevda Güzellik Salonu rafine editoryal imza logosu.
 * İnce çizgili lotus & "S" monogramı + Marcellus/Jost tipografi kilidi.
 */
export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const titleColor = variant === 'dark' ? '#1d1b19' : '#ffffff';
  const subColor = variant === 'dark' ? '#8a694b' : '#d2b497';
  const strokeMain = variant === 'dark' ? '#9b7c5d' : '#d2b497';
  const strokeInk = variant === 'dark' ? '#1d1b19' : '#ffffff';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* İnce zarif çerçeve */}
        <circle
          cx="32"
          cy="32"
          r="29.5"
          stroke={strokeMain}
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        {/* İç içe "S" eğrisi */}
        <path
          d="M34.5 18C34.5 15 31.8 13.2 28.2 13.2C23.8 13.2 20.8 15.8 20.8 19.5C20.8 25 29.2 26 33.8 29.4C37.2 31.9 38.5 35 38.5 38.6C38.5 44.1 34 48.2 27.6 48.2C22.4 48.2 18.8 45.4 17.8 41.5"
          stroke={strokeMain}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Lotus yaprakları */}
        <path
          d="M29.6 26.8C34.8 20.8 41.5 19.6 45.8 22.6C43.8 27.6 38 30.6 31.6 29.7"
          stroke={strokeMain}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32.4 31.2C38.4 27 45.5 28 48.6 32C44.6 36 38.5 37 33.2 34.1"
          stroke={strokeMain}
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Alt denge eğrisi */}
        <path
          d="M18.2 38C21.4 33.8 27.5 34.2 32 39C36.4 43.7 42 44.1 45.6 39.3"
          stroke={strokeInk}
          strokeOpacity="0.75"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-serif text-[1.4rem] sm:text-[1.55rem] tracking-[0.14em]"
          style={{ color: titleColor }}
        >
          SEVDA
        </span>
        <span
          className="mt-1 text-[9px] font-sans font-medium tracking-[0.34em] uppercase"
          style={{ color: subColor }}
        >
          GÜZELLİK SALONU
        </span>
      </div>
    </div>
  );
}
