export const baseButtonClasses = `
group

relative
isolate
overflow-hidden

inline-flex
items-center
justify-center
gap-2

h-12
px-6

rounded-xl

font-semibold
tracking-wide

select-none

border
border-white/10

bg-gradient-to-b
from-white/10
to-transparent

shadow-[0_2px_4px_rgba(0,0,0,.18),0_8px_20px_rgba(0,0,0,.18),inset_0_1px_rgba(255,255,255,.10)]

transition-all
duration-300
ease-out

hover:-translate-y-[2px]
hover:shadow-[0_4px_8px_rgba(0,0,0,.22),0_18px_34px_rgba(0,0,0,.26),inset_0_1px_rgba(255,255,255,.14)]

active:translate-y-[2px]
active:scale-[.985]

disabled:pointer-events-none
disabled:cursor-not-allowed
disabled:opacity-50
disabled:grayscale
cursor-pointer
`;
