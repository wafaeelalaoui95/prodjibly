import { cn } from '@/lib/utils';

export function Logo({ className = '', size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: { box: 'h-6 w-6', text: 'text-[19px]' },
    md: { box: 'h-7 w-7', text: 'text-[22px]' },
    lg: { box: 'h-10 w-10', text: 'text-[30px]' },
  };
  const s = sizes[size];

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <svg
        viewBox="0 0 32 32"
        className={s.box}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Solid ink square — Linear/Notion-like mark */}
        <rect x="0" y="0" width="32" height="32" rx="8" fill="#2C2620" />
        {/* J letterform — minimal */}
        <path
          d="M 12 9 L 12 19 Q 12 22 15 22 L 17 22 Q 20 22 20 19 L 20 9"
          stroke="#FBF8F2"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Subtle accent dot */}
        <circle cx="22" cy="10" r="1.8" fill="#FFD24F" />
      </svg>
      <span className={cn('font-extrabold tracking-[-0.025em] text-ink-600', s.text)}>
        Jibly
      </span>
    </div>
  );
}
