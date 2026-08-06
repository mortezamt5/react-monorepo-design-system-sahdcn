
export type BaseDataSelectProps<T> = {
  /**
   * Source data
   */
  data: T[];

  /**
   * Field used as unique value
   */
  valueField: keyof T;

  /**
   * Field used for default display text
   */
  textField: keyof T;

  placeholder?: string;

  disabled?: boolean;

  searchable?: boolean;

  loading?: boolean;

  /**
   * Custom option template
   */
  renderOption?: (item: T, selected: boolean) => React.ReactNode;

  /**
   * Custom selected value template
   */
  renderValue?: (option: T) => React.ReactNode;
};

export type SingleDataSelectProps<T> = BaseDataSelectProps<T> & {
  multiple?: false;

  value?: T;

  onValueChange?: (value: T | undefined) => void;
};

export type MultiDataSelectProps<T> = BaseDataSelectProps<T> & {
  multiple: true;

  value?: T[];

  onValueChange?: (value: T[]) => void;
};

export type DataSelectProps<T> = SingleDataSelectProps<T> | MultiDataSelectProps<T>;
