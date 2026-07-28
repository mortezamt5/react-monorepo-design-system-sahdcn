import * as React from 'react';

import { cn } from '../../lib/utils';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      className={cn('h-8 w-full rounded-lg bg-transparent outline-none transition-all', className)}
      {...props}
    />
  );
}

export { Input };
