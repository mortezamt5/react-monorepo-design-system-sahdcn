import { MonitorSmartphone } from '@repo/icons/lucide';

export function HeaderLogo() {
  return (
    <button
      className="
        flex
        items-center
        gap-3
        rounded-xl
        px-2
        py-2
        transition-all
        duration-200
        hover:bg-accent
      "
    >
      <div
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          bg-primary/15
          text-primary
        "
      >
        <MonitorSmartphone className="h-6 w-6" />
      </div>

      <div className="flex flex-col items-start leading-none">
        <span className="text-sm font-semibold tracking-wide">Liftcom</span>

        <span className="text-xs text-muted-foreground">MVM Dashboard</span>
      </div>
    </button>
  );
}
