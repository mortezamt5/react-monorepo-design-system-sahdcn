import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';

import { cn } from '../../lib/utils';
import { CheckIcon } from '@liftcom/icons';

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        `peer
    flex
    w-4
    h-4
    items-center
    justify-center
    rounded-[4px]
    border
    border-input
    bg-background

    transition-all
    duration-150
    ease-in-out

    hover:border-primary/70

    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-primary/30

    data-checked:border-primary
    data-checked:bg-primary
    data-checked:text-primary-foreground
    cursor-pointer
    active:scale-95`,
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="
      grid
      place-content-center
      animate-in
      zoom-in-75
      duration-150
    "
      >
        <CheckIcon size={14} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
