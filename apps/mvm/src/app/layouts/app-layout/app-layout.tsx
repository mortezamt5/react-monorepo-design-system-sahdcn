import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../app-header/app-header';
import { LeftSidebar } from '../left-sidebar/left-sidebar';
import { RightSidebar } from '../right-sidebar/right-sidebar';

const HEADER_HEIGHT = 64;
const SIDEBAR_WIDTH = 260;
const SIDEBAR_COLLAPSED_WIDTH = 80;
const RIGHT_PANEL_WIDTH = 350;

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);

  const leftWidth = collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  return (
    <div className="relative h-screen overflow-hidden bg-background text-foreground">
      <Header />

      <LeftSidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />

      <RightSidebar width={RIGHT_PANEL_WIDTH} />

      <main
        className="
          absolute
          overflow-auto
          transition-all
          duration-300
        "
        style={{
          top: HEADER_HEIGHT,
          left: leftWidth,
          right: RIGHT_PANEL_WIDTH,
          bottom: 0,
        }}
      >
        <div className="h-full p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
