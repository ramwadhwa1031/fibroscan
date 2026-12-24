import React from 'react';

interface LogoMarkProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export const LogoMark: React.FC<LogoMarkProps> = ({ className = 'h-9 w-9', variant = 'dark' }) => {
  const bg = variant === 'light' ? '#E9E2D5' : '#29483D';
  const liver = variant === 'light' ? '#29483D' : '#F2EFE8';
  const line = variant === 'light' ? '#E9E2D5' : '#29483D';
  const arc = '#D69A58';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="18" fill={bg} />
      <circle
        cx="32"
        cy="32"
        r="24"
        fill="none"
        stroke={liver}
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <path
        d="M17.5 29.5c0-6.2 4.8-10.5 11.6-10.5 4.8 0 8.9 1.6 13.7 1.6 3.5 0 5.7 1.7 5.7 4.7 0 5.3-5.2 12.1-12.5 14.3-2.6.8-4.7 1.9-6.6 4.2-1.8 2.2-4.8 2.3-6.8.5-3.2-2.8-5.1-8.4-5.1-14.8z"
        fill={liver}
      />
      <path
        d="M27.5 31.5c3.4-2.7 7.6-4.2 12.1-4.3"
        fill="none"
        stroke={line}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M41.5 16.2a14 14 0 0 1 8.8 8.3"
        fill="none"
        stroke={arc}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M44.8 13.2a18 18 0 0 1 8.6 8.4"
        fill="none"
        stroke={arc}
        strokeOpacity="0.6"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
};
