import * as React from 'react';

import { type Control, type FieldPath, type FieldValues } from 'react-hook-form';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../components/ui/form';

export interface SelectOption {
  label: React.ReactNode;
  value: string;
  disabled?: boolean;
}

export interface SelectFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;

  name: FieldPath<TFieldValues>;

  label?: React.ReactNode;

  placeholder?: string;

  options: SelectOption[];

  disabled?: boolean;

  className?: string;
}

export function SelectField<TFieldValues extends FieldValues>({
  control,

  name,

  label,

  placeholder = 'Select...',

  options,

  disabled,

  className,
}: SelectFieldProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}

      render={({ field }) => (
        <FormItem className={className}>
          {label && <FormLabel>{label}</FormLabel>}

          <FormControl>
            <Select value={field.value} onValueChange={field.onChange} disabled={disabled}>
              <SelectTrigger>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>

              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value} disabled={option.disabled}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormControl>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
