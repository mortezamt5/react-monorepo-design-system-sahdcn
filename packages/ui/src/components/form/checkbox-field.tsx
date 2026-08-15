import * as React from 'react';

import { type Control, type FieldPath, type FieldValues } from 'react-hook-form';

import { Checkbox } from '../../components/ui/checkbox';

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../components/ui/form';

import { cn } from '../../lib/utils';

export interface CheckboxFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;

  name: FieldPath<TFieldValues>;

  label?: React.ReactNode;

  description?: React.ReactNode;

  disabled?: boolean;

  ariaLabel?: string;

  className?: string;
}

export function CheckboxField<TFieldValues extends FieldValues>({
  control,

  name,

  label,

  description,

  disabled,

  ariaLabel,

  className,
}: CheckboxFieldProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}

      render={({ field }) => (
        <FormItem className={cn('flex flex-row items-start space-x-3 space-y-0', className)}>
          <FormControl>
            <Checkbox
              checked={field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
              aria-label={ariaLabel}
            />
          </FormControl>

          <div className="space-y-1 leading-none">
            {label && <FormLabel className="cursor-pointer">{label}</FormLabel>}

            {description && <p className="text-sm text-muted-foreground">{description}</p>}

            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  );
}
