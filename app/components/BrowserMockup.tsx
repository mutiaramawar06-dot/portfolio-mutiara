import { ReactNode } from "react";

// A fake browser window frame — traffic-light dots + a URL bar — used to
// present project screenshots/previews, like the reference design.
export function BrowserMockup({
  url,
  children,
  className = "",
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 ${className}`}>
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/5 bg-zinc-900/80 px-3 py-2 shrink-0">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
        <span className="ml-2 truncate rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-500">
          {url}
        </span>
      </div>

      {/* Content area */}
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
