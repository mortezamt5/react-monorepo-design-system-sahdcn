import { ReactNode } from "react";


type AppContentProps = {
  children?: ReactNode;
};


export function AppContent({
  children,
}: AppContentProps) {

  return (
    <main
      className="
        min-w-0
        min-h-0
        overflow-hidden
        bg-background
      "
    >

      <div
        className="
          h-full
          overflow-y-auto
          px-6
          py-6
        "
      >

        <div
          className="
            mx-auto
            w-full
            max-w-[1920px]
          "
        >

          {children}

        </div>

      </div>

    </main>
  );
}