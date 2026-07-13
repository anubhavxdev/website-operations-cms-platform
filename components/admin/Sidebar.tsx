"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, BookOpen, FileText, Megaphone, Layout,
  Image, Search, AlertCircle, ClipboardList, BarChart2,
  LogOut, Settings, ChevronRight
} from "lucide-react";

interface NavItemSingle {
  href: string;
  icon: any;
  label: string;
}

interface NavItemParent {
  label: string;
  icon: any;
  children: NavItemSingle[];
}

type NavItem = NavItemSingle | NavItemParent;

const navItems: NavItem[] = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  {
    label: "Content",
    icon: FileText,
    children: [
      { href: "/admin/content/courses", icon: BookOpen, label: "Courses" },
      { href: "/admin/content/blogs", icon: FileText, label: "Blogs" },
      { href: "/admin/content/landing-pages", icon: Layout, label: "Landing Pages" },
      { href: "/admin/content/webinars", icon: Megaphone, label: "Webinars" },
    ],
  },
  { href: "/admin/media", icon: Image, label: "Media Library" },
  { href: "/admin/seo", icon: Search, label: "SEO" },
  { href: "/admin/quality", icon: AlertCircle, label: "Quality Center" },
  { href: "/admin/operations", icon: ClipboardList, label: "Operations" },
  { href: "/admin/analytics", icon: BarChart2, label: "Analytics" },
];

export default function Sidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <aside className="admin-sidebar flex flex-col justify-between">
      {/* Brand */}
      <div>
        <Link href="/admin/dashboard" className="flex items-center gap-2.5 mb-8 px-1">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
            <span className="text-white font-bold text-sm">CL</span>
          </div>
          <span className="text-on-dark font-semibold text-[16px]">CloudLearn</span>
        </Link>

        <nav className="space-y-1">
          {navItems.map((item) => {
            if ("children" in item) {
              const anyChildActive = item.children.some((c) => isActive(c.href));
              return (
                <div key={item.label}>
                  <div className={cn("sidebar-link", anyChildActive && "text-on-dark")}>
                    <item.icon size={16} className="sidebar-icon flex-shrink-0" />
                    <span className="flex-1">{item.label}</span>
                    <ChevronRight size={14} className={cn("transition-transform", anyChildActive && "rotate-90")} />
                  </div>
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn("sidebar-link text-[13px]", isActive(child.href) && "active")}
                      >
                        <child.icon size={14} className="sidebar-icon flex-shrink-0" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn("sidebar-link", isActive(item.href) && "active")}
              >
                <item.icon size={16} className="sidebar-icon flex-shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom */}
      <div className="space-y-1 pt-4 border-t border-white/10">
        <Link href="/" target="_blank" className="sidebar-link text-[13px]">
          <Settings size={14} className="sidebar-icon" />
          View Website
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="sidebar-link text-[13px] w-full text-left"
        >
          <LogOut size={14} className="sidebar-icon" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
