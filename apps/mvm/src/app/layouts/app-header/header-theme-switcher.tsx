import { LucideIcon, Check, Monitor, Moon, Sun } from '@repo/icons';

import { useTheme, themeConfig, Theme } from '@repo/theme';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@repo/ui';

const ThemeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
} satisfies Record<Theme, LucideIcon>;

export function HeaderThemeSwitcher() {
  const { theme, accent, setTheme, setAccent } = useTheme();

  const CurrentThemeIcon = ThemeIcons[theme as Theme];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            className="
            flex
            h-10
            items-center
            gap-2
            rounded-xl
            border
            border-border
            bg-background
            px-3
            transition-default
            hover:bg-accent/50
            text-foreground
          "
          >
            <CurrentThemeIcon className="h-4 w-4" />

            <span
              className="h-3 w-3 rounded-full border"
              style={{
                backgroundColor: themeConfig.accents.find((a) => a.value === accent)?.color,
              }}
            />
          </button>
        }
      ></DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64 rounded-xl p-3 bg-popover">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {themeConfig.themes.map(({ value, label }) => {
              const Icon = ThemeIcons[value];

              return (
                <button
                  key={value}
                  onClick={() => setTheme(value)}
                  className={`
                    cursor-pointer
                    rounded-md
                    px-3
                    py-2
                    transition-colors
                    ${theme === value ? 'text-primary' : 'text-foreground'}
                  `}
                >
                  <Icon
                    className={`
                    h-5
                    w-5
                    ${theme === value ? 'text-primary' : 'text-foreground'}
                    `}
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <DropdownMenuSeparator className="my-4" />

          <DropdownMenuLabel>Accent</DropdownMenuLabel>

          <div className="mt-3 flex flex-wrap gap-3">
            {themeConfig.accents.map(({ value, color }) => (
              <button
                key={value}
                onClick={() => setAccent(value)}
                className={`
                relative
                flex
                h-8
                w-8
                items-center
                justify-center
                rounded-full
                ring-2
                transition-default                             

                ${accent === value ? 'ring-primary' : 'ring-transparent hover:ring-border'}
              `}
                style={{
                  backgroundColor: color,
                }}
              >
                {accent === value && <Check className="h-4 w-4 text-white" />}
              </button>
            ))}
          </div>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
