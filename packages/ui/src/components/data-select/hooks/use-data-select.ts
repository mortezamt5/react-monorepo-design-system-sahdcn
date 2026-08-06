import * as React from 'react';
import type { DataSelectProps, MultiDataSelectProps, SingleDataSelectProps } from '../types';

export function useDataSelect<T>(props: DataSelectProps<T>) {
  const { data, value, multiple = false, valueField, textField } = props;

  const [search, setSearch] = React.useState('');

  const getValue = React.useCallback((item: T) => String(item[valueField]), [valueField]);

  const getText = React.useCallback((item: T) => String(item[textField]), [textField]);

  const selectedItems = React.useMemo<T[]>(() => {
    if (multiple) {
      return (value as T[]) ?? [];
    }

    return value ? [value as T] : [];
  }, [value, multiple]);

  const filteredData = React.useMemo(() => {
    if (!search.trim()) {
      return data;
    }

    const keyword = search.toLowerCase();

    return data.filter((item) => getText(item).toLowerCase().includes(keyword));
  }, [data, search, getText]);

  const isSelected = React.useCallback(
    (item: T) => {
      return selectedItems.some((selected) => getValue(selected) === getValue(item));
    },
    [selectedItems, getValue],
  );

  const selectItem = React.useCallback(
    (item: T) => {
      if (multiple) {
        const exists = isSelected(item);

        const next = exists
          ? selectedItems.filter((selected) => getValue(selected) !== getValue(item))
          : [...selectedItems, item];

        (props as MultiDataSelectProps<T>).onValueChange?.(next);

        return;
      }

      (props as SingleDataSelectProps<T>).onValueChange?.(item);
    },
    [multiple, selectedItems, getValue, isSelected, props],
  );

  const removeItem = React.useCallback(
    (item: T) => {
      if (!multiple) return;

      const next = selectedItems.filter((selected) => getValue(selected) !== getValue(item));

      (props as MultiDataSelectProps<T>).onValueChange?.(next);
    },
    [multiple, selectedItems, getValue, props],
  );

  const clear = React.useCallback(() => {
    if (multiple) {
      (props as MultiDataSelectProps<T>).onValueChange?.([]);
    } else {
      (props as SingleDataSelectProps<T>).onValueChange?.(undefined);
    }
  }, [multiple, props]);

  const selectAll = React.useCallback(() => {
    if (!multiple) return;

    (props as MultiDataSelectProps<T>).onValueChange?.(data);
  }, [multiple, data, props]);

  return {
    search,
    setSearch,

    filteredData,

    selectedItems,

    getValue,
    getText,

    isSelected,

    selectItem,

    removeItem,

    clear,

    selectAll,
  };
}
