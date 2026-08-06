import type { ReactNode } from 'react';

import styles from './data-grid.module.css';

interface DataGridToolbarProps {
  children?: ReactNode;
}

export function DataGridToolbar({ children }: DataGridToolbarProps) {
  return <div className={styles.toolbar}>{children}</div>;
}
