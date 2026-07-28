import { LoaderCircle } from '@repo/icons';

import { Button, cn } from '@repo/ui';

import { baseButtonClasses } from './mvm-button.styles';
import { MvMButtonProps } from './mvm-button.types';
import { actionConfig } from './mvm-button-actions';

export function MvMButton({
  action = 'default',

  loading = false,

  loadingText,

  leftIcon,
  rightIcon,

  children,

  className,

  disabled,

  ...props
}: MvMButtonProps) {
  const config = actionConfig[action];

  const LeftIcon = loading ? LoaderCircle : (leftIcon ?? config.icon);

  return (
    <Button
      {...props}
      disabled={disabled || loading}
      className={cn(
        baseButtonClasses,
        'before:absolute',
        'before:inset-0',
        'before:bg-gradient-to-b',
        'before:from-white/15',
        'before:to-transparent',
        'before:pointer-events-none',
        config.className,

        className,
      )}
    >
      {/* Shine */}

      <span className="mvm-button-shine" />

      {/* Glow */}

      <span className="mvm-button-glow" />

      {/* Left Icon */}

      {LeftIcon && (
        <LeftIcon
          className={cn(
            'h-5 w-5 shrink-0 transition-transform duration-300',

            loading && 'animate-spin',

            action === 'ringing' && 'animate-bounce',
          )}
        />
      )}

      {/* Text */}

      <span className="relative z-10">{loading ? (loadingText ?? children) : children}</span>

      {/* Right Icon */}

      {!loading && rightIcon && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          {rightIcon}
        </span>
      )}

      {/* Ripple */}

      <span className="mvm-button-ripple" />
    </Button>
  );
}
