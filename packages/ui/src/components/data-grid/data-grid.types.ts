import type { ReactNode } from 'react';

import type {
  PaginationState as TanstackPaginationState,
  SortingState,
} from '@tanstack/react-table';

export type DataGridSortingState = SortingState;

export type DataGridPaginationState = TanstackPaginationState & {
  total: number;
};

export interface Column<TData> {
  id: string;

  label: string;

  isSortable?: boolean;

  render?: (row: TData) => ReactNode;

  sortKey?: string;

  align?: 'left' | 'right' | 'center';

  frozen?: boolean;

  maxCharLength?: number;
}

export interface DataGridProps<TData extends object> {
  data: TData[];

  columns: Column<TData>[];

  selectable?: boolean;

  onSelectionChange?: (rows: TData[]) => void;

  sortable?: boolean;

  sorting?: DataGridSortingState;

  onSortingChange?: (sorting: DataGridSortingState) => void;

  pagination?: DataGridPaginationState;

  onPaginationChange?: (pagination: DataGridPaginationState) => void;

  manualSorting?: boolean;

  manualPagination?: boolean;

  loading?: boolean;

  emptyState?: ReactNode;

  className?: string;
}
