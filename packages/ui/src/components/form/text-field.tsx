import * as React from 'react';

import { Input } from '../../components/ui/input';

import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { cn } from '../../lib/utils';

export interface TextFieldProps<TFieldValues extends FieldValues> extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'name' | 'defaultValue'
> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;

  label?: React.ReactNode;
  description?: React.ReactNode;

  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;

  containerClassName?: string;
  errorFormatter?: (message: string) => React.ReactNode;
}

export function TextField<TFieldValues extends FieldValues>({
  control,
  name,

  label,
  description,

  startAdornment,
  endAdornment,

  containerClassName,
  errorFormatter,
  className,

  ...inputProps
}: TextFieldProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={['space-y-2', containerClassName].filter(Boolean).join(' ')}>
          {label && <FormLabel className="!text-foreground/90">{label}</FormLabel>}

          <FormControl>
            <div
              className={cn(
                'group relative overflow-hidden rounded-l transition-all duration-300 mt-2',
                fieldState.error &&
                  'before:absolute before:bottom-0 before:left-0 before:top-0 before:z-20 before:w-[3px] before:bg-destructive before:content-[""]',
              )}
            >
              {startAdornment && (
                <div
                  className={cn(
                    'pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-muted-foreground transition-colors duration-300',
                    !fieldState.error && 'group-focus-within:text-accent',
                    fieldState.error && 'text-destructive',
                  )}
                >
                  {startAdornment}
                </div>
              )}

              <Input
                {...field}
                {...inputProps}
                value={field.value ?? ''}
                aria-invalid={!!fieldState.error}
                className={cn(
                  'h-8 w-full rounded-lg bg-transparent outline-none transition-all',
                  'h-14 rounded-l',
                  'border border-accent-60',
                  'bg-background',
                  'text-base',
                  'px-5',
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

                  startAdornment && 'pl-12',
                  endAdornment && 'pr-12',

                  className,
                )}
              />

              {endAdornment && (
                <div
                  className={cn(
                    'absolute right-4 top-1/2 z-10 -translate-y-1/2 text-muted-foreground transition-colors duration-300',
                    !fieldState.error && 'group-focus-within:text-accent',
                    fieldState.error && 'text-destructive',
                  )}
                >
                  {endAdornment}
                </div>
              )}
            </div>
          </FormControl>

          {description && <FormDescription>{description}</FormDescription>}

          <FormMessage className="text-sm animate-in fade-in duration-300">
            {fieldState.error?.message
              ? (errorFormatter?.(fieldState.error.message) ?? fieldState.error.message)
              : undefined}
          </FormMessage>
        </FormItem>
      )}
    />
  );
}
