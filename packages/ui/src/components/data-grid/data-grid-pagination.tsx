import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from '@liftcom/icons';

import type { DataGridPaginationProps } from './data-grid-pagination.types';

import styles from './data-grid-pagination.module.css';

const defaultLabels = {
  rowsPerPage: 'Rows per page',

  showing: 'Showing',

  of: 'of',

  previous: 'Previous',

  next: 'Next',

  first: 'First',

  last: 'Last',
};

export function DataGridPagination({
  pageIndex,

  pageSize,

  total,

  pageSizeOptions = [10, 20, 50, 100],

  onPageChange,

  onPageSizeChange,

  labels,
}: DataGridPaginationProps) {
  const text = {
    ...defaultLabels,
    ...labels,
  };

  const totalPages = Math.ceil(total / pageSize);

  const start = total === 0 ? 0 : pageIndex * pageSize + 1;

  const end = Math.min((pageIndex + 1) * pageSize, total);

  const canPrevious = pageIndex > 0;

  const canNext = pageIndex < totalPages - 1;

  return (
    <div className={styles.wrapper}>
      <div className={styles.info}>
        {text.showing} {start}-{end} {text.of} {total}
      </div>

      <div className={styles.controls}>
        <label>
          {text.rowsPerPage}

          <select value={pageSize} onChange={(e) => onPageSizeChange(Number(e.target.value))}>
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>

        <button disabled={!canPrevious} onClick={() => onPageChange(0)} title={text.first}>
          <ChevronsLeft />
        </button>

        <button
          disabled={!canPrevious}
          onClick={() => onPageChange(pageIndex - 1)}
          title={text.previous}
        >
          <ChevronLeft />
        </button>

        <span>
          {pageIndex + 1}
          {' / '}
          {totalPages || 1}
        </span>

        <button disabled={!canNext} onClick={() => onPageChange(pageIndex + 1)} title={text.next}>
          <ChevronRight />
        </button>

        <button disabled={!canNext} onClick={() => onPageChange(totalPages - 1)} title={text.last}>
          <ChevronsRight />
        </button>
      </div>
    </div>
  );
}
