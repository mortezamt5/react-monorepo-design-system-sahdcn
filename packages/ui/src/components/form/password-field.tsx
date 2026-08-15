import * as React from 'react';

import { Eye, EyeOff } from 'lucide-react';

import { type Control, type FieldPath, type FieldValues } from 'react-hook-form';

import { Input } from '../../components/ui/input';

import { Button } from '../../components/ui/button';

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../components/ui/form';
import { cn } from '../../lib/utils';

export interface PasswordFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: React.ReactNode;
  placeholder?: string;
  disabled?: boolean;
  autoComplete?: string;
  className?: string;
  errorFormatter?: (message: string) => React.ReactNode;
  /** Accessible label for the visibility toggle when the password is hidden. Defaults to English. */
  showPasswordLabel?: string;
  /** Accessible label for the visibility toggle when the password is visible. Defaults to English. */
  hidePasswordLabel?: string;
}

export function PasswordField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  disabled,
  autoComplete = 'current-password',
  errorFormatter,
  className,
  showPasswordLabel = 'Show password',
  hidePasswordLabel = 'Hide password',
}: PasswordFieldProps<TFieldValues>) {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <FormField
      control={control}
      name={name}

      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label && <FormLabel>{label}</FormLabel>}

          <FormControl>
            <div
              className="
      group relative
      rounded-2xl
      border border-border
      bg-background
      transition-all duration-300

      hover:border-accent/50

      focus-within:border-accent
      focus-within:shadow-[0_0_0_3px_hsl(var(--accent)/0.15)]
      mt-2
    "
            >
              <Input
                {...field}
                value={field.value ?? ''}
                type={showPassword ? 'text' : 'password'}
                placeholder={placeholder}
                disabled={disabled}
                autoComplete={autoComplete}
                className={cn(
                  'h-8 w-full rounded-lg bg-transparent outline-none transition-all',
                  'h-14 rounded-l',
                  'border border-accent-60',
                  'bg-background',
                  'text-base',
                  'px-5',
                  'pr-14',
                  'transition-all duration-300 ease-out',

                  'hover:border-accent/60',

                  'focus:outline-none',
                  'focus-visible:outline-none',

                  !fieldState.error && [
                    'focus:border-accent',
                    'focus-visible:border-accent',
                    'focus:shadow-[0_0_0_1px_var(--accent),0_0_24px_var(--accent)]',
                  ],

                  fieldState.error && [
                    'input-validation-error',
                    'focus:border-destructive',
                    'focus-visible:border-destructive',
                    'focus:shadow-[0_0_0_1px_var(--destructive),0_0_20px_var(--destructive)]',
                  ],
                  className,
                )}
              />

              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={disabled}
                aria-label={showPassword ? hidePasswordLabel : showPasswordLabel}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((v) => !v)}
                className="
    absolute
    right-3
    top-1/2
    h-9
    w-9
    -translate-y-1/2

    rounded-xl

    text-muted-foreground

    transition-all
    duration-100

    hover:bg-accent/60
    hover:text-accent

    active:scale-95

    focus-visible:ring-1
    focus-visible:ring-accent/30
    cursor-pointer
  "
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 transition-transform duration-200" />
                ) : (
                  <Eye className="h-5 w-5 transition-transform duration-200" />
                )}
              </Button>
            </div>
          </FormControl>

          <FormMessage  className="text-sm animate-in fade-in duration-300">
            {fieldState.error?.message
              ? (errorFormatter?.(fieldState.error.message) ?? fieldState.error.message)
              : undefined}
          </FormMessage>
        </FormItem>
      )}
    />
  );
}
