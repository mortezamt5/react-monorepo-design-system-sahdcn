import {
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Building2,
  Phone,
  Camera,
  Monitor,
  Users,
  Settings,
  Shield,
} from '@repo/icons/lucide';
import { NavLink } from 'react-router-dom';

interface LeftSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const MENU = [
  {
    title: 'Dashboard',
    to: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Console',
    to: '/console',
    icon: Building2,
  },
  {
    title: 'Calls',
    to: '/dashboard',
    icon: Phone,
  },
  {
    title: 'Cameras',
    to: '/dashboard',
    icon: Camera,
  },
  {
    title: 'Map',
    to: '/map',
    icon: Monitor,
  },
  {
    title: 'Users',
    to: '/users',
    icon: Users,
  },
  {
    title: 'Security',
    to: '/security',
    icon: Shield,
  },
  {
    title: 'Settings',
    to: '/setting',
    icon: Settings,
  },
];

export function LeftSidebar({ collapsed, onToggle }: LeftSidebarProps) {
  return (
    <aside
      className="
        fixed
        left-0
        top-16
        bottom-0
        z-40
        flex
        flex-col
        border-r
        border-border/60
        bg-background/70
        backdrop-blur-xl
        bg-[var(--surface-sidebar)]
        shadow-[var(--shadow-md)]
        backdrop-blur-2xl
        backdrop-saturate-150
        transition-all
        duration-300
      "
      style={{
        width: collapsed ? 80 : 260,
      }}
    >
      {/* Toggle */}

      <div className="flex h-16 items-center justify-end px-4">
        <button
          onClick={onToggle}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            transition-all
            duration-200            
            rounded-2xl
            motion-lift
            hover:bg-accent
            hover:shadow-[var(--shadow-sm)]  
          "
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu */}

      <nav className="flex-1 space-y-2 px-3">
        {MENU.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.to}
              className="
                flex
                h-12
                w-full
                items-center
                gap-3
                rounded-xl
                px-3
                transition-all
                duration-200
                hover:bg-accent
                hover:text-primary
                rounded-2xl

border border-transparent

transition-default

motion-lift

hover:border-[var(--theme-border-active)]

hover:bg-[var(--theme-interactive-muted)]

hover:shadow-[var(--shadow-sm)]
              "

            >
              <div
                className="
flex
size-9
items-center
justify-center
rounded-xl

bg-[var(--theme-interactive-muted)]

transition-default
group-hover:bg-primary
group-hover:text-primary-foreground
"
              >
                <Icon className="h-5 w-5 shrink-0" />
              </div>
              {!collapsed && <span className="text-sm font-medium tracking-tight font-medium">{item.title}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}

      <div className="border-t border-border/60 p-3">
        <button
          className="
            flex
            h-12
            w-full
            items-center
            gap-3
            rounded-xl
            px-3
            transition-all
            duration-200
            hover:bg-accent
          "
        >
          <Settings className="h-5 w-5 shrink-0" />

          {!collapsed && <span className="text-sm">Preferences</span>}
        </button>
      </div>
    </aside>
  );
}
