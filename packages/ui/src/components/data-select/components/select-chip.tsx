import { X } from '@liftcom/icons';

import { Button } from '@liftcom/ui';

type SelectChipProps<T> = {
  value: T;

  onRemove: (value: T) => void;

  renderValue?: (option: T) => React.ReactNode;

  getValue: (option: T) => string | number;

  getText: (option: T) => string;
};

export function SelectChip<T>({
  value,

  onRemove,

  renderValue,

  getText,
}: SelectChipProps<T>) {
  return (
    <div
      className="
inline-flex
items-center
gap-1
rounded-full
bg-muted
px-2.5
py-1
text-sm
"
    >
      <span>{renderValue ? renderValue(value) : getText(value)}</span>

      <Button
        type="button"

        variant="ghost"

        size="icon"

        className="
h-4
w-4
rounded-full
p-0
hover:bg-transparent
"

        onClick={(e) => {
          e.stopPropagation();

          onRemove(value);
        }}
      >
        <X
          className="
h-3
w-3
"
        />
      </Button>
    </div>
  );
}
