import { Check, ChevronDownIcon, Phone } from '@repo/icons';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@repo/ui';

export function HeaderDispatchSelect() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            className="
        flex
        h-11
        min-w-64
        items-center
        gap-3
        rounded-xl
        border
        border-border
        bg-[var(--surface-card)]
        px-4
        shadow-[var(--shadow-xs)]
        transition-default
        hover:border-primary/30
        hover:bg-accent/40
      "
          >
            <div className="relative">
              <Phone className="h-5 w-5 text-primary" />

              <span
                className="
            absolute
            -right-0.5
            -top-0.5
            h-2.5
            w-2.5
            rounded-full
            bg-emerald-500
            ring-2
            ring-background
          "
              />
            </div>

            <div className="flex flex-1 flex-col items-start overflow-hidden">
              <span className="truncate text-sm font-medium">Dispatch Center 01</span>

              <span className="text-xs text-muted-foreground">Connected</span>
            </div>

            <ChevronDownIcon className="h-4 w-4 text-muted-foreground" />
          </button>
        }
      ></DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className="
      w-80
      overflow-hidden
      rounded-2xl
      p-0
    "
      >
        {/* Header */}

        <div className="border-b border-border p-4">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Default Dispatch
          </div>

          <div
            className="
          flex
          items-center
          gap-3
          rounded-xl
          border
          border-primary/20
          bg-primary/5
          p-3
        "
          >
            <div
              className="
            relative
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            bg-primary/10
          "
            >
              <Phone className="h-5 w-5 text-primary" />

              <span
                className="
              absolute
              bottom-1
              right-1
              h-2.5
              w-2.5
              rounded-full
              bg-emerald-500
              ring-2
              ring-background
            "
              />
            </div>

            <div className="flex-1">
              <div className="font-medium">Dispatch Center 01</div>

              <div className="text-xs text-muted-foreground">Connected</div>
            </div>
          </div>
        </div>

        {/* List */}

        <div className="p-2">
          <div className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Available Dispatch Phones
          </div>

          <div className="max-h-80 overflow-auto">
            {Array.from({ length: 10 }).map((_, index) => {
              const selected = index === 0;

              const connected = index % 3 === 0;

              return (
                <button
                  key={index}
                  className={`
                group

                mb-2

                flex
                w-full
                items-center
                gap-3

                rounded-xl

                border

                p-3

                text-left

                transition-default

                ${
                  selected
                    ? 'border-primary/30 bg-primary/5'
                    : 'border-transparent hover:border-primary/20 hover:bg-accent/60'
                }
              `}
                >
                  <div
                    className="
                  relative

                  flex
                  h-10
                  w-10

                  items-center
                  justify-center

                  rounded-xl

                  bg-primary/10
                "
                  >
                    <Phone className="h-5 w-5 text-primary" />

                    <span
                      className={`
                    absolute
                    bottom-1
                    right-1

                    h-2.5
                    w-2.5

                    rounded-full

                    ring-2
                    ring-background

                    ${connected ? 'bg-emerald-500' : 'bg-red-500'}
                  `}
                    />
                  </div>

                  <div className="flex-1 overflow-hidden">
                    <div className="truncate text-sm font-medium">Dispatch Center {index + 1}</div>

                    <div className="text-xs text-muted-foreground">
                      {connected ? 'Connected' : 'Offline'}
                    </div>
                  </div>

                  {selected && (
                    <Check
                      className="
                    h-4
                    w-4
                    text-primary
                  "
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
