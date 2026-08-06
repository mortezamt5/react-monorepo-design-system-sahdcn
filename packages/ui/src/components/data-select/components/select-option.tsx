type SelectOptionProps<T> = {
  option: T;

  selected: boolean;

  disabled?: boolean;

  onSelect: (option: T) => void;

  getValue: (option: T) => string | number;

  getText: (option: T) => string;

  renderOption?: (option: T, selected: boolean) => React.ReactNode;
};

export function SelectOption<T>({
  option,

  selected,

  disabled,

  onSelect,

  getText,

  renderOption,
}: SelectOptionProps<T>) {
  return (
    <div
      role="option"

      aria-selected={selected}

      className={`
        flex
        items-center
        gap-2
        rounded-lg
        px-3
        py-2
        text-sm

        ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-accent'}

        ${selected ? 'bg-accent/50' : ''}
      `}

      onClick={() => {
        if (!disabled) {
          onSelect(option);
        }
      }}
    >
      <div className="flex-1">
        {renderOption ? renderOption(option, selected) : getText(option)}
      </div>
    </div>
  );
}
