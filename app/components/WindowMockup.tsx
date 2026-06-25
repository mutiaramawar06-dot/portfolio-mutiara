import { ReactNode } from "react";

// A fake desktop application window frame — title on the left, minimize/
// maximize/close controls on the right — used for GUI/desktop app projects
// (as opposed to BrowserMockup, which is for web projects).
export function WindowMockup({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 ${className}`}>
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-white/5 bg-zinc-900/80 px-3 py-2 shrink-0">
        <span className="truncate text-[12px] text-slate-400">{title}</span>
        <div className="flex items-center gap-3 text-slate-500">
          <span className="block h-[1.5px] w-2.5 bg-slate-500" aria-hidden="true" />
          <span className="block h-2.5 w-2.5 rounded-[1px] border border-slate-500" aria-hidden="true" />
          <span className="text-sm leading-none">×</span>
        </div>
      </div>

      {/* Content area */}
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
