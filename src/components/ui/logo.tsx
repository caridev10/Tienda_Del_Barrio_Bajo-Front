import { FC } from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon';
}

// Placeholder logo component - replace image source when user uploads logo
export const Logo: FC<LogoProps> = ({ className = '', variant = 'full' }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-xl">
        U
      </div>
      {variant === 'full' && (
        <div className="flex flex-col">
          <span className="font-bold text-lg leading-tight text-primary">
            Tienda Del
          </span>
          <span className="font-bold text-sm leading-tight text-accent">
            Barrio Bajo
          </span>
        </div>
      )}
    </div>
  );
};
