import { LoginForm } from "../components/login-form";

export function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">

      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--primary)_0%,transparent_35%),radial-gradient(circle_at_bottom_right,var(--accent)_0%,transparent_35%)] opacity-15" />

      <div className="absolute inset-0 bg-grid-small opacity-[0.03]" />

      <div className="relative z-10 w-full max-w-6xl px-6">

        <div className="grid overflow-hidden rounded-3xl border border-border/50 bg-card/70 shadow-2xl backdrop-blur-xl lg:grid-cols-2">

          {/* Left */}
          <div className="hidden flex-col justify-between bg-primary/5 p-12 lg:flex">

            <div>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold text-xl">
                  L
                </div>

                <div>
                  <h1 className="text-2xl font-bold">
                    LiftCom
                  </h1>

                  <p className="text-sm text-muted-foreground">
                    Monitoring Platform
                  </p>
                </div>
              </div>

              <h2 className="max-w-md text-4xl font-bold leading-tight">
                Modern elevator monitoring platform.
              </h2>

              <p className="mt-6 max-w-md text-base text-muted-foreground">
                Securely connect to your monitoring server and manage elevators,
                alarms and real-time events from a single dashboard.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">

              <div className="rounded-xl border bg-background/60 p-5">
                <div className="text-3xl font-bold">24/7</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  Monitoring
                </div>
              </div>

              <div className="rounded-xl border bg-background/60 p-5">
                <div className="text-3xl font-bold">Live</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  Events
                </div>
              </div>

              <div className="rounded-xl border bg-background/60 p-5">
                <div className="text-3xl font-bold">IoT</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  Devices
                </div>
              </div>

            </div>

          </div>

          {/* Right */}
          <div className="flex items-center justify-center p-8 md:p-12">

            <div className="w-full max-w-md">

              <div className="mb-8 text-center">

                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-2xl font-bold lg:hidden">
                  L
                </div>

                <h2 className="text-3xl font-bold">
                  Sign in
                </h2>

                <p className="mt-2 text-muted-foreground">
                  Enter your credentials to continue.
                </p>

              </div>

              <LoginForm />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}