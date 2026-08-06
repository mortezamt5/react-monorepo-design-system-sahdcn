import { ChevronDown, X } from '@liftcom/icons';

import { Button } from '@liftcom/ui';

import { SelectValue } from './select-value';

type SelectTriggerProps<T> = {
  open: boolean;

  disabled?: boolean;

  multiple?: boolean;

  selectedItems: T[];

  placeholder: string;

  renderValue?: (option: T) => React.ReactNode;

  getText: (option: T) => string;

  getValue: (option: T) => string | number;

  onRemove: (option: T) => void;

  onClear?: () => void;

  onClick?: () => void;
};

export function SelectTrigger<T>({
  open,

  disabled,

  multiple,

  selectedItems,

  placeholder,

  renderValue,

  getText,

  getValue,

  onRemove,

  onClear,

  onClick,
}: SelectTriggerProps<T>) {
  return (
    <Button
      type="button"

      disabled={disabled}

      variant="outline"

      onClick={onClick}

      className={`
group

w-full

min-h-11

justify-between

rounded-xl

border

bg-background/80
cursor-pointer
p-5

shadow-sm

transition-all

hover:bg-accent/40


${open ? 'border-primary ring-2 ring-primary/20' : 'border-border'}

`}
    >
      <div
        className="
flex
min-w-0
flex-1
items-center
gap-2
overflow-hidden
"
      >
        <SelectValue
          multiple={multiple}

          selectedItems={selectedItems}

          placeholder={placeholder}

          renderValue={renderValue}

          getText={getText}

          getValue={getValue}

          onRemove={onRemove}
        />
      </div>

      <div
        className="
flex
items-center
gap-1
"
      >
        {selectedItems.length > 0 && !multiple && (
          <span
            role="button"

            className="
flex
h-6
w-6
items-center
justify-center
rounded-md

text-muted-foreground

opacity-0

transition-opacity

hover:bg-muted

group-hover:opacity-100
"

            onClick={(e) => {
              e.stopPropagation();

              onClear?.();
            }}
          >
            <X
              className="
h-4
w-4
"
            />
          </span>
        )}

        <ChevronDown
          className={`
h-4
w-4

text-muted-foreground

transition-transform

duration-200


${open ? 'rotate-180' : ''}

`}
        />
      </div>
    </Button>
  );
}
