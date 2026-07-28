import { Bell, Monitor, PlugZap } from '@repo/icons';

import { HeaderDispatchSelect } from './header-dispatch-select';
import { HeaderLogo } from './header-logo';
import { HeaderThemeSwitcher } from './header-theme-switcher';
import { HeaderUserMenu } from './header-user-menu';

export function Header() {
  return (
    <header
      className="
        fixed
        inset-x-0
        top-0
        z-50

        flex
        h-16
        items-center
        justify-between

        border-b
        border-border/60

        bg-background

        px-6

        shadow-[var(--shadow-sm)]

        backdrop-blur-2xl
        backdrop-saturate-150

        transition-default
      "
    >
      <div className="flex items-center">
        <div
          className="flex items-start justify-start shrink-0"
          style={{ width: 235 }}
        >
          <HeaderLogo />
        </div>

        <div className="h-6 w-px bg-border/70" />

        <div className="flex-1 px-6">
          <HeaderDispatchSelect />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="
            flex
            h-10
            w-10
            items-center
            justify-center

            rounded-xl

            text-muted-foreground

            transition-default

            hover:bg-accent
            hover:text-foreground
            hover:scale-105

            active:scale-95

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-ring
          "
        >
          <PlugZap className="h-5 w-5 text-emerald-500" />
        </button>

        <button
          className="
            flex
            h-10
            w-10
            items-center
            justify-center

            rounded-xl

            text-muted-foreground

            transition-default

            hover:bg-accent
            hover:text-foreground
            hover:scale-105

            active:scale-95

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-ring
          "
        >
          <Monitor className="h-5 w-5" />
        </button>

        <button
          className="
            relative

            flex
            h-10
            w-10
            items-center
            justify-center

            rounded-xl

            text-muted-foreground

            transition-default

            hover:bg-accent
            hover:text-foreground
            hover:scale-105

            active:scale-95

            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-ring
          "
        >
          <Bell className="h-5 w-5" />

          <span
            className="
              absolute
              right-2
              top-2

              h-2.5
              w-2.5

              rounded-full

              bg-destructive

              ring-2
              ring-background
            "
          />
        </button>

        <div className="mx-1 h-6 w-px bg-border/60" />

        <HeaderThemeSwitcher />

        <HeaderUserMenu />
      </div>
    </header>
  );
}
