import { SelectChip } from './select-chip';

type SelectValueProps<T> = {
  multiple?: boolean;

  selectedItems: T[];

  placeholder: string;

  renderValue?: (option: T) => React.ReactNode;

  getText: (option: T) => string;

  getValue: (option: T) => string | number;

  onRemove: (option: T) => void;
};

export function SelectValue<T>({
  multiple = false,

  selectedItems,

  placeholder,

  renderValue,

  getText,

  getValue,

  onRemove,
}: SelectValueProps<T>) {
  if (selectedItems.length === 0) {
    return (
      <span
        className="
          text-muted-foreground
        "
      >
        {placeholder}
      </span>
    );
  }

  if (!multiple) {
    return <span>{renderValue ? renderValue(selectedItems[0]) : getText(selectedItems[0])}</span>;
  }

  return (
    <div
      className="
        flex
        flex-wrap
        gap-1
      "
    >
      {selectedItems.map((item) => (
        <SelectChip<T>
          key={String(getValue(item))}

          value={item}

          getText={getText}

          getValue={getValue}

          renderValue={renderValue}

          onRemove={onRemove}
        />
      ))}
    </div>
  );
}
