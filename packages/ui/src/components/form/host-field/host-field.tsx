// packages/ui/src/components/host-field/host-field.tsx

import { useState } from 'react';

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form';
import { Input } from '../../ui/input';

import { getAutoComplete, getInputMode } from './host-field.masks';
import type { HostFieldProps } from './host-field.types';
import { validateHost } from './host-field.validators';
import type { FieldValues } from 'react-hook-form';
import { cn } from '../../../lib/utils';

export function HostField<TFieldValues extends FieldValues = FieldValues>(
  props: HostFieldProps<TFieldValues>,
) {
  const {
    control,
    name,

    value,
    defaultValue,
    onChange,
    onBlur,

    label,
    placeholder,
    helperText,

    disabled,
    readOnly,
    autoFocus,
    className,

    type = 'domain',

    allowLocalhost = true,

    error,
    errorMessage,
  } = props;

  const [internalValue, setInternalValue] = useState(defaultValue ?? '');

  // ============================
  // React Hook Form
  // ============================

  if (control && name) {
    return (
      <FormField
        control={control}
        name={name}
        rules={{
          validate: (value: string) =>
            validateHost(value, type, {
              allowLocalhost,
            }) || 'Invalid host',
        }}
        render={({ field }) => (
          <FormItem className={className}>
            {label && <FormLabel className="!text-foreground/90">{label}</FormLabel>}

            <FormControl>
              <Input
                {...field}
                autoFocus={autoFocus}
                disabled={disabled}
                readOnly={readOnly}
                placeholder={placeholder}
                autoComplete={getAutoComplete(type)}
                inputMode={getInputMode(type)}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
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
                  className,
                )}
              />
            </FormControl>

            {helperText}

            <FormMessage />
          </FormItem>
        )}
      />
    );
  }

  // ============================
  // Controlled / Uncontrolled
  // ============================

  const currentValue = value ?? internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;

    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onChange?.(nextValue);
  };

  return (
    <div className={className}>
      {label && <FormLabel className="!text-foreground/90">{label}</FormLabel>}

      <Input
        value={currentValue}
        onChange={handleChange}
        onBlur={onBlur}
        autoFocus={autoFocus}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={placeholder}
        autoComplete={getAutoComplete(type)}
        inputMode={getInputMode(type)}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-invalid={error}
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
          className,
        )}
      />

      {helperText}

      {error && errorMessage && <FormMessage>{errorMessage}</FormMessage>}
    </div>
  );
}

HostField.displayName = 'HostField';
