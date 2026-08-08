import React from 'react';
import { Sprout } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  variant = 'light',
  showSubtitle = true,
  className = ''
}) => {
  // Size mapping
  const sizeClasses = {
    sm: {
      box: 'w-8 h-8 rounded-lg',
      icon: 'w-5 h-5',
      title: 'text-lg',
      subtitle: 'text-[9px]'
    },
    md: {
      box: 'w-10 h-10 rounded-xl',
      icon: 'w-6 h-6',
      title: 'text-xl',
      subtitle: 'text-[10px]'
    },
    lg: {
      box: 'w-12 h-12 rounded-2xl',
      icon: 'w-7 h-7',
      title: 'text-2xl',
      subtitle: 'text-xs'
    }
  }[size];

  const textColor = variant === 'dark' ? 'text-white' : 'text-slate-900';
  const subtitleColor = variant === 'dark' ? 'text-slate-400' : 'text-slate-500';
  const accentGreen = variant === 'dark' ? 'text-green-500' : 'text-green-600';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Brand Icon Box with Sprout */}
      <div className={`${sizeClasses.box} bg-gradient-to-br from-green-600 via-emerald-600 to-green-700 flex items-center justify-center text-white shadow-md shadow-green-600/20 shrink-0 group-hover:scale-105 transition-transform duration-200`}>
        <Sprout className={sizeClasses.icon} />
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <span className={`font-extrabold tracking-tight leading-none ${sizeClasses.title} ${textColor}`}>
          Tumbuh<span className={accentGreen}>Digital</span>
        </span>
        {showSubtitle && (
          <span className={`font-semibold tracking-wider uppercase mt-1 ${sizeClasses.subtitle} ${subtitleColor}`}>
            Marketing Agency
          </span>
        )}
      </div>
    </div>
  );
};
