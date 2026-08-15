import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';

import { useEffect, useMemo, useState } from 'react';

import type { ColumnDef, RowSelectionState, SortingState } from '@tanstack/react-table';

import type { DataGridProps } from './data-grid.types';

import { createSelectionColumn } from './data-grid-selection-column';

import { DataGridPagination } from './data-grid-pagination';
import styles from './data-grid.module.css';

export function DataGrid<TData extends object>({
  data,
  columns,
  selectable = false,
  sortable = false,
  sorting: externalSorting,
  onSortingChange,
  onSelectionChange,
  pagination,
  onPaginationChange,
  manualSorting = false,
  manualPagination = false,
  loading = false,
  emptyState = 'No data found',
  className,
}: DataGridProps<TData>) {
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const [sorting, setSorting] = useState<SortingState>(externalSorting ?? []);

  const tableColumns = useMemo<ColumnDef<TData>[]>(
    () =>
      columns.map((column) => ({
        id: column.id,

        accessorKey: column.id,

        enableSorting: sortable && Boolean(column.isSortable),

        header: column.label,

        cell: ({ row }) => {
          if (column.render) {
            return column.render(row.original);
          }

          const value = row.original[column.id as keyof TData];

          return String(value ?? '');
        },
      })),
    [columns, sortable],
  );

  const finalColumns = useMemo(
    () => (selectable ? [createSelectionColumn<TData>(), ...tableColumns] : tableColumns),

    [selectable, tableColumns],
  );

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,

    columns: finalColumns,

    state: {
      rowSelection,
      sorting,

      ...(pagination && {
        pagination,
      }),
    },

    enableRowSelection: selectable,

    enableSorting: sortable,

    manualSorting,

    manualPagination,

    rowCount: pagination?.total,

    onRowSelectionChange: setRowSelection,

    onSortingChange: (updater) => {
      const next = typeof updater === 'function' ? updater(sorting) : updater;

      setSorting(next);

      onSortingChange?.(next);
    },

    onPaginationChange: (updater) => {
      if (!pagination) {
        return;
      }

      const next =
        typeof updater === 'function'
          ? updater({
              pageIndex: pagination.pageIndex,
              pageSize: pagination.pageSize,
            })
          : updater;

      onPaginationChange?.({
        ...next,
        total: pagination.total,
      });
    },

    getCoreRowModel: getCoreRowModel(),

    getSortedRowModel: manualSorting ? undefined : getSortedRowModel(),

    getPaginationRowModel: manualPagination ? undefined : getPaginationRowModel(),
  });

  useEffect(() => {
    const selected = table.getSelectedRowModel().rows.map((row) => row.original);

    onSelectionChange?.(selected);
  }, [rowSelection, onSelectionChange, table]);

  return (
    <div className={[styles.wrapper, className].filter(Boolean).join(' ')}>
      <table className={styles.table}>
        <thead>
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>
              {group.headers.map((header) => (
                <th
                  onClick={
                    header.column.getCanSort() ? header.column.getToggleSortingHandler() : undefined
                  }
                  className={[
                    header.column.getCanSort() ? styles.sortable : '',
                    'cursor-pointer',
                  ].join(' ')}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}

                  {{
                    asc: ' ↑',
                    desc: ' ↓',
                  }[header.column.getIsSorted() as string] ?? null}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan={finalColumns.length} className={styles.empty}>
                Loading...
              </td>
            </tr>
          ) : table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <tr key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={finalColumns.length} className={styles.empty}>
                {emptyState}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {pagination && (
        <DataGridPagination
          pageIndex={pagination.pageIndex}

          pageSize={pagination.pageSize}

          total={pagination.total}

          onPageChange={(pageIndex) => {
            onPaginationChange?.({
              ...pagination,
              pageIndex,
            });
          }}

          onPageSizeChange={(pageSize) => {
            onPaginationChange?.({
              ...pagination,
              pageIndex: 0,
              pageSize,
            });
          }}
        />
      )}
    </div>
  );
}

{
  /* <DataGrid<COPNode>
        data={mockCOPs}

        columns={columns}

        selectable

        onSelectionChange={setSelectedNodes}

        sortable

        sorting={sorting}

        onSortingChange={setSorting}

        pagination={pagination}

        onPaginationChange={setPagination}
      /> */
}
