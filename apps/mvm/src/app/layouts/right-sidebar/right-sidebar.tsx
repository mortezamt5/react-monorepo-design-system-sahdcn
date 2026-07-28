import { Camera, Mic, MicOff, Phone, PhoneOff, Video, Volume2 } from '@repo/icons/lucide';

interface RightSidebarProps {
  width: number;
}

export function RightSidebar({ width }: RightSidebarProps) {
  return (
    <aside
      className="
        fixed
        right-0
        top-16
        bottom-0
        z-40
        flex
        flex-col
        border-l
        border-border/60
        bg-background/70
        backdrop-blur-xl
        transition-all
        duration-300
      "
      style={{
        width,
      }}
    >
      {/* Header */}

      <div className="border-b border-border/60 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Active Call</h2>

          <div
            className="
              rounded-full
              bg-emerald-500/15
              px-2
              py-1
              text-xs
              font-medium
              text-emerald-500
            "
          >
            Connected
          </div>
        </div>
      </div>

      {/* Camera */}

      <div className="p-4">
        <div
          className="
            flex
            aspect-video
            items-center
            justify-center
            rounded-2xl
            border
            border-border/60
            bg-card
          "
        >
          <Camera className="h-12 w-12 text-muted-foreground" />
        </div>
      </div>

      {/* Call List */}

      <div className="flex-1 overflow-auto px-4">
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <button
              key={index}
              className="
                flex
                w-full
                items-center
                gap-3
                rounded-xl
                border
                border-border/50
                bg-card
                p-3
                text-left
                transition-all
                duration-200
                hover:border-primary/40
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
                  rounded-full
                  bg-primary/10
                "
              >
                <Phone className="h-5 w-5 text-primary" />
              </div>

              <div className="flex-1">
                <div className="text-sm font-medium">Apartment {index + 1}</div>

                <div className="text-xs text-muted-foreground">Incoming Call</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}

      <div className="border-t border-border/60 p-4">
        <div className="grid grid-cols-3 gap-3">
          <button
            className="
              flex
              h-11
              items-center
              justify-center
              rounded-xl
              bg-accent
              transition-all
              duration-200
              hover:bg-primary
              hover:text-primary-foreground
            "
          >
            <Mic className="h-5 w-5" />
          </button>

          <button
            className="
              flex
              h-11
              items-center
              justify-center
              rounded-xl
              bg-accent
              transition-all
              duration-200
              hover:bg-primary
              hover:text-primary-foreground
            "
          >
            <Volume2 className="h-5 w-5" />
          </button>

          <button
            className="
              flex
              h-11
              items-center
              justify-center
              rounded-xl
              bg-accent
              transition-all
              duration-200
              hover:bg-primary
              hover:text-primary-foreground
            "
          >
            <Video className="h-5 w-5" />
          </button>

          <button
            className="
              flex
              h-11
              items-center
              justify-center
              rounded-xl
              bg-orange-500
              text-white
              transition-all
              duration-200
              hover:opacity-90
            "
          >
            <MicOff className="h-5 w-5" />
          </button>

          <button
            className="
              flex
              h-11
              items-center
              justify-center
              rounded-xl
              bg-red-600
              text-white
              transition-all
              duration-200
              hover:opacity-90
            "
          >
            <PhoneOff className="h-5 w-5" />
          </button>

          <button
            className="
              flex
              h-11
              items-center
              justify-center
              rounded-xl
              bg-emerald-600
              text-white
              transition-all
              duration-200
              hover:opacity-90
            "
          >
            <Phone className="h-5 w-5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
