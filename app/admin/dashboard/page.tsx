import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { StatusBadge, PriorityBadge } from "@/components/shared/Badge";
import {
  BookOpen, FileText, Layout, Megaphone,
  AlertTriangle, Link2, Clock, Activity,
  TrendingUp, Plus, ArrowRight, CheckCircle
} from "lucide-react";

async function getDashboardData() {
  const [
    publishedCourses, draftCourses,
    publishedBlogs, draftBlogs,
    publishedLandingPages, publishedWebinars,
    pendingTasks, seoIssues,
    recentActivities, recentTasks,
  ] = await Promise.all([
    db.course.count({ where: { status: "PUBLISHED" } }),
    db.course.count({ where: { status: "DRAFT" } }),
    db.blog.count({ where: { status: "PUBLISHED" } }),
    db.blog.count({ where: { status: "DRAFT" } }),
    db.landingPage.count({ where: { status: "PUBLISHED" } }),
    db.webinar.count({ where: { status: "PUBLISHED" } }),
    db.websiteTask.count({ where: { status: { in: ["PENDING", "IN_REVIEW"] } } }),
    db.seoIssue.count({ where: { isResolved: false } }),
    db.activity.findMany({
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    db.websiteTask.findMany({
      include: {
        assignedTo: { select: { name: true } },
        requestedBy: { select: { name: true } },
      },
      where: { status: { in: ["PENDING", "IN_REVIEW"] } },
      orderBy: [{ priority: "desc" }, { dueDate: "asc" }],
      take: 5,
    }),
  ]);

  return {
    publishedCourses, draftCourses,
    publishedBlogs, draftBlogs,
    publishedLandingPages, publishedWebinars,
    pendingTasks, seoIssues,
    recentActivities, recentTasks,
    totalPublished: publishedCourses + publishedBlogs + publishedLandingPages + publishedWebinars,
    totalDrafts: draftCourses + draftBlogs,
  };
}

export default async function DashboardPage() {
  const data = await getDashboardData();

  const metricCards = [
    {
      label: "Published Content",
      value: data.totalPublished,
      icon: CheckCircle,
      color: "text-semantic-up",
      bg: "bg-semantic-up/10",
      href: "/admin/content/courses",
    },
    {
      label: "Drafts",
      value: data.totalDrafts,
      icon: FileText,
      color: "text-muted",
      bg: "bg-surface-strong",
      href: "/admin/content/blogs",
    },
    {
      label: "Landing Pages",
      value: data.publishedLandingPages,
      icon: Layout,
      color: "text-primary",
      bg: "bg-primary/10",
      href: "/admin/content/landing-pages",
    },
    {
      label: "Webinars",
      value: data.publishedWebinars,
      icon: Megaphone,
      color: "text-accent-yellow",
      bg: "bg-accent-yellow/10",
      href: "/admin/content/webinars",
    },
    {
      label: "Pending Tasks",
      value: data.pendingTasks,
      icon: Clock,
      color: "text-semantic-down",
      bg: "bg-semantic-down/10",
      href: "/admin/operations",
    },
    {
      label: "SEO Issues",
      value: data.seoIssues,
      icon: AlertTriangle,
      color: "text-semantic-down",
      bg: "bg-semantic-down/10",
      href: "/admin/seo",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-ink text-[28px] font-semibold" style={{ letterSpacing: "-0.4px" }}>
            Dashboard
          </h1>
          <p className="text-body text-[14px] mt-1">
            Website & Content Operations Overview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/content/courses/new" className="btn-primary gap-2">
            <Plus size={16} />
            New Content
          </Link>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {metricCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="bg-canvas rounded-xl p-5 border border-hairline hover:shadow-card transition-shadow group"
          >
            <div className={`w-9 h-9 rounded-full ${card.bg} flex items-center justify-center mb-3`}>
              <card.icon size={16} className={card.color} />
            </div>
            <div className="text-ink font-mono text-[28px] font-medium leading-none mb-1">
              {card.value}
            </div>
            <p className="text-muted text-[12px] font-medium leading-tight">{card.label}</p>
          </Link>
        ))}
      </div>

      {/* Content breakdown */}
      <div className="grid md:grid-cols-4 gap-4">
        {[
          { label: "Courses", published: data.publishedCourses, draft: data.draftCourses, icon: BookOpen, href: "/admin/content/courses" },
          { label: "Blogs", published: data.publishedBlogs, draft: data.draftBlogs, icon: FileText, href: "/admin/content/blogs" },
          { label: "Landing Pages", published: data.publishedLandingPages, draft: 0, icon: Layout, href: "/admin/content/landing-pages" },
          { label: "Webinars", published: data.publishedWebinars, draft: 0, icon: Megaphone, href: "/admin/content/webinars" },
        ].map((item) => (
          <Link key={item.label} href={item.href} className="bg-canvas rounded-xl p-5 border border-hairline hover:shadow-card transition-shadow">
            <div className="flex items-center gap-2 mb-4">
              <item.icon size={16} className="text-primary" />
              <span className="text-ink text-[14px] font-semibold">{item.label}</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-body text-[13px]">Published</span>
                <span className="text-semantic-up font-mono text-[14px] font-medium">{item.published}</span>
              </div>
              {item.draft > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-body text-[13px]">Drafts</span>
                  <span className="text-muted font-mono text-[14px] font-medium">{item.draft}</span>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      {/* Two-column: Tasks + Activities */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pending Tasks */}
        <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-hairline">
            <h2 className="text-ink text-[16px] font-semibold">Pending Tasks</h2>
            <Link href="/admin/operations" className="btn-tertiary text-[13px] flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-hairline">
            {data.recentTasks.length === 0 ? (
              <p className="text-center text-muted py-8 text-[14px]">No pending tasks.</p>
            ) : (
              data.recentTasks.map((task) => (
                <div key={task.id} className="px-6 py-4">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <p className="text-ink text-[14px] font-medium leading-tight line-clamp-1">{task.title}</p>
                    <PriorityBadge priority={task.priority} />
                  </div>
                  <div className="flex items-center justify-between">
                    <StatusBadge status={task.status} />
                    <div className="flex items-center gap-3 text-muted text-[12px]">
                      {task.dueDate && (
                        <span className="flex items-center gap-1">
                          <Clock size={11} /> {formatDate(task.dueDate)}
                        </span>
                      )}
                      {task.assignedTo && <span>{task.assignedTo.name}</span>}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-hairline">
            <h2 className="text-ink text-[16px] font-semibold">Recent Activity</h2>
          </div>
          <div className="divide-y divide-hairline">
            {data.recentActivities.map((activity) => (
              <div key={activity.id} className="px-6 py-3 flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-surface-strong flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Activity size={13} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-ink text-[13px] leading-tight">
                    <span className="font-medium">{activity.user.name}</span>
                    {" "}{activity.action}{" "}
                    <span className="text-body">{activity.resource}</span>
                    {activity.resourceTitle && (
                      <span className="text-primary"> "{activity.resourceTitle}"</span>
                    )}
                  </p>
                  <p className="text-muted text-[11px] mt-0.5">{formatDate(activity.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="bg-surface-dark rounded-xl p-6">
        <h2 className="text-on-dark text-[16px] font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "New Course", href: "/admin/content/courses/new", icon: BookOpen },
            { label: "New Blog", href: "/admin/content/blogs/new", icon: FileText },
            { label: "New Webinar", href: "/admin/content/webinars/new", icon: Megaphone },
            { label: "New Task", href: "/admin/operations/new", icon: Clock },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="btn-secondary-dark flex items-center gap-2 justify-center"
            >
              <action.icon size={15} />
              {action.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
