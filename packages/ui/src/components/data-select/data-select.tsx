'use client';

import * as React from 'react';

import { cn, Popover, PopoverContent, PopoverTrigger } from '@liftcom/ui';

import { Command, CommandInput, CommandList } from '@liftcom/ui';

import { useDataSelect } from './hooks/use-data-select';

import { SelectTrigger } from './components/select-trigger';

import { SelectOption } from './components/select-option';

import { SelectEmpty } from './components/select-empty';
import type { DataSelectProps } from './types';

export function DataSelect<T>(props: DataSelectProps<T>) {
  const {
    placeholder = 'Select...',

    disabled,

    searchable = true,

    loading,

    renderOption,

    renderValue,
  } = props;

  const [open, setOpen] = React.useState(false);

  const {
    search,

    setSearch,

    filteredData,

    selectedItems,

    getValue,

    getText,

    isSelected,

    selectItem,

    removeItem,
  } = useDataSelect(props);

  return (
    <Popover
      open={open}

      onOpenChange={setOpen}
    >
      <PopoverTrigger>
        <SelectTrigger<T>
          open={open}

          disabled={disabled}

          multiple={props.multiple}

          selectedItems={selectedItems}

          placeholder={placeholder}

          renderValue={renderValue}

          getText={getText}

          getValue={getValue}

          onRemove={removeItem}

          onClick={() => setOpen(true)}
        />
      </PopoverTrigger>

      <PopoverContent
        align="start"

        className="
          w-[320px]
          p-3
          rounded-xl
        "
      >
        <Command>
          {searchable && (
            <CommandInput
              className={cn([
                'focus:outline-none',
                'focus-visible:outline-none',
                'p-5',
                'rounded-md!',
                'h-10!' ,
                "border-none"
              ].join(' '))}
              value={search}
              onValueChange={setSearch}
              placeholder="Search..."
            />
          )}

          <CommandList>
            {loading || filteredData.length === 0 ? (
              <SelectEmpty loading={loading} />
            ) : (
              filteredData.map((item) => (
                <SelectOption<T>
                  key={String(getValue(item))}

                  option={item}

                  selected={isSelected(item)}

                  onSelect={(value) => {
                    selectItem(value);

                    if (!props.multiple) {
                      setOpen(false);
                    }
                  }}

                  getValue={getValue}

                  getText={getText}

                  renderOption={renderOption}
                />
              ))
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

/**
 * sample
 */
//  <div
//           className="
// space-y-8
// p-10
// max-w-md
// "
//         >
{
  /* 1 - Simple Single */
}

{
  /* <div>
            <h3 className="mb-2 font-semibold">Single Select</h3>

            <DataSelect<User>
              data={users}

              value={user}

              onValueChange={setUser}

              valueField="id"

              textField="name"

              placeholder="Select user"
            />
          </div> */
}

{
  /* 2 - Custom Render */
}

{
  /* <div>
            <h3 className="mb-2 font-semibold">Custom Render</h3>

            <DataSelect<User>
              data={users}

              value={customUser}

              onValueChange={setCustomUser}

              valueField="id"

              textField="name"

              renderOption={(user) => (
                <div>
                  <div className="font-medium">{user.name}</div>

                  <div
                    className="
text-xs
text-muted-foreground
"
                  >
                    {user.email}
                  </div>

                  <div
                    className="
text-xs
"
                  >
                    {user.role}
                  </div>
                </div>
              )}

              renderValue={(user) => (
                <div>
                  {user.name}

                  <span
                    className="
ml-2
text-xs
text-muted-foreground
"
                  >
                    ({user.role})
                  </span>
                </div>
              )}
            />
          </div> */
}

{
  /* 3 - Multi Select */
}

{
  /* <div>
            <h3 className="mb-2 font-semibold">Multi Select</h3>

            <DataSelect<User>
              multiple

              data={users}

              value={selectedUsers}

              onValueChange={setSelectedUsers}

              valueField="id"

              textField="name"

              placeholder="Select users"
            />
          </div>
        </div> */
}
