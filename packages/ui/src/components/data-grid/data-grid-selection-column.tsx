import type { ColumnDef, Row, Table } from '@tanstack/react-table';

import { Checkbox } from '../../components/ui/checkbox';

export function createSelectionColumn<TData>(): ColumnDef<TData> {
  return {
    id: 'select',

    header: ({ table }: { table: Table<TData> }) => (
      <Checkbox
        checked={table.getIsAllRowsSelected()}
        onCheckedChange={(value) => table.toggleAllRowsSelected(Boolean(value))}
      />
    ),

    cell: ({ row }: { row: Row<TData> }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(Boolean(value))}
      />
    ),
  };
}
