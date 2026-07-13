import { auth } from "@/auth";
import { Bell, ChevronDown } from "lucide-react";
import { getInitials } from "@/lib/utils";

export default async function TopBar({ title }: { title?: string }) {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="h-16 bg-canvas border-b border-hairline flex items-center justify-between px-6">
      <div />
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-surface-strong transition-colors text-muted">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-[12px] font-semibold">
            {user?.name ? getInitials(user.name) : "A"}
          </div>
          <div className="hidden sm:block">
            <p className="text-ink text-[14px] font-medium leading-tight">{user?.name ?? "Admin"}</p>
            <p className="text-muted text-[12px]">{(user as any)?.role ?? "ADMIN"}</p>
          </div>
          <ChevronDown size={14} className="text-muted" />
        </div>
      </div>
    </header>
  );
}
