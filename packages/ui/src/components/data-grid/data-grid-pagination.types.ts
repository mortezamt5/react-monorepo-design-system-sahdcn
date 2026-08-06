export interface DataGridPaginationLabels {
  rowsPerPage: string;

  showing: string;

  of: string;

  previous: string;

  next: string;

  first: string;

  last: string;
}

export interface DataGridPaginationProps {
  pageIndex: number;

  pageSize: number;

  total: number;

  pageSizeOptions?: number[];

  onPageChange: (pageIndex: number) => void;

  onPageSizeChange: (pageSize: number) => void;

  labels?: Partial<DataGridPaginationLabels>;
}
