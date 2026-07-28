import { LogOut, Pencil, Settings, ShieldCheck, User } from '@repo/icons/lucide';

import { Avatar, AvatarFallback, DropdownMenuGroup } from '@repo/ui';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@repo/ui';

export function HeaderUserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-transparent
              px-2
              py-1.5
              transition-all
              duration-200
              hover:border-border
              hover:bg-accent/60
            "
          >
            <Avatar className="h-10 w-10">
              <AvatarFallback>MM</AvatarFallback>
            </Avatar>

            <div className="hidden text-left lg:block">
              <div className="text-sm font-semibold">Morteza Mousavi</div>

              <div className="text-xs text-muted-foreground">Senior Software Engineer</div>
            </div>
          </button>
        }
      />

      <DropdownMenuContent align="end" className="w-80 rounded-2xl border bg-card p-2 shadow-xl">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="p-0">
            <div className="rounded-xl border bg-muted/30 p-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-14 w-14">
                  <AvatarFallback className="text-lg">MM</AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold">Morteza Mousavi</div>

                  <div className="truncate text-xs text-muted-foreground">morteza@repo.com</div>

                  <div className="mt-2 inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                    Senior Software Engineer
                  </div>
                </div>
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-2" />

        <DropdownMenuGroup>
          <DropdownMenuItem className="h-11 rounded-lg cursor-pointer">
            <User className="mr-3 h-4 w-4" />
            <span>My Profile</span>
          </DropdownMenuItem>

          <DropdownMenuItem className="h-11 rounded-lg cursor-pointer">
            <Pencil className="mr-3 h-4 w-4" />
            <span>Edit Profile</span>
          </DropdownMenuItem>

          <DropdownMenuItem className="h-11 rounded-lg cursor-pointer">
            <ShieldCheck className="mr-3 h-4 w-4" />
            <span>Security</span>
          </DropdownMenuItem>

          <DropdownMenuItem className="h-11 rounded-lg cursor-pointer">
            <Settings className="mr-3 h-4 w-4" />
            <span>Preferences</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-2" />

        <DropdownMenuItem
          className="
            h-11
            rounded-lg
            cursor-pointer
            text-destructive
            hover:bg-destructive/10
            hover:text-destructive
          "
        >
          <LogOut className="mr-3 h-4 w-4" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
