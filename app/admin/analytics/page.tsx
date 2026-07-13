import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Eye, BookOpen, FileText, Layout, Megaphone, TrendingUp, ArrowUp } from "lucide-react";

async function getAnalyticsData() {
  const [
    publishedCourses, publishedBlogs, publishedLandingPages, publishedWebinars,
    recentContent, topCourses, topBlogs,
  ] = await Promise.all([
    db.course.count({ where: { status: "PUBLISHED" } }),
    db.blog.count({ where: { status: "PUBLISHED" } }),
    db.landingPage.count({ where: { status: "PUBLISHED" } }),
    db.webinar.count({ where: { status: "PUBLISHED" } }),
    db.activity.findMany({
      where: { action: "published" },
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    db.course.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      take: 5,
    }),
    db.blog.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      take: 5,
    }),
  ]);
  return { publishedCourses, publishedBlogs, publishedLandingPages, publishedWebinars, recentContent, topCourses, topBlogs };
}

// Mock page view data
const mockPageViews = [
  { day: "Mon", views: 1420 },
  { day: "Tue", views: 1850 },
  { day: "Wed", views: 2100 },
  { day: "Thu", views: 1790 },
  { day: "Fri", views: 2340 },
  { day: "Sat", views: 1560 },
  { day: "Sun", views: 1280 },
];
const maxViews = Math.max(...mockPageViews.map((d) => d.views));

const mockTopPages = [
  { page: "/courses/aws-solutions-architect-associate", views: 3420, change: "+12%" },
  { page: "/blog/10-reasons-aws-certified-2026", views: 2180, change: "+8%" },
  { page: "/courses/gcp-professional-data-engineer", views: 1890, change: "+5%" },
  { page: "/landing/aws-bootcamp-2026", views: 1540, change: "+22%" },
  { page: "/webinars", views: 1230, change: "+3%" },
];

export default async function AnalyticsPage() {
  const data = await getAnalyticsData();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>Analytics</h1>
        <p className="text-body text-[14px] mt-0.5">Content performance overview</p>
      </div>

      {/* Top metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Weekly Page Views", value: "12,340", change: "+14%", icon: Eye },
          { label: "Published Courses", value: data.publishedCourses, change: null, icon: BookOpen },
          { label: "Published Blogs", value: data.publishedBlogs, change: null, icon: FileText },
          { label: "Active Webinars", value: data.publishedWebinars, change: null, icon: Megaphone },
        ].map((metric) => (
          <div key={metric.label} className="bg-canvas rounded-xl border border-hairline p-5">
            <div className="flex items-center justify-between mb-3">
              <metric.icon size={16} className="text-primary" />
              {metric.change && (
                <span className="flex items-center gap-1 text-semantic-up text-[12px] font-semibold">
                  <ArrowUp size={12} /> {metric.change}
                </span>
              )}
            </div>
            <div className="text-ink font-mono text-[28px] font-medium leading-none mb-1">{metric.value}</div>
            <p className="text-muted text-[12px]">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Page views chart */}
        <div className="bg-canvas rounded-xl border border-hairline p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-ink text-[16px] font-semibold">Page Views — Last 7 Days</h2>
            <span className="badge-pill text-[11px]">This week</span>
          </div>
          <div className="flex items-end gap-2 h-40">
            {mockPageViews.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-primary/80 rounded-sm min-h-[4px] transition-all hover:bg-primary"
                  style={{ height: `${(d.views / maxViews) * 140}px` }}
                  title={`${d.views.toLocaleString()} views`}
                />
                <span className="text-muted text-[11px]">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top pages */}
        <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
          <div className="px-6 py-4 border-b border-hairline">
            <h2 className="text-ink text-[16px] font-semibold">Most Viewed Pages</h2>
          </div>
          <div className="divide-y divide-hairline">
            {mockTopPages.map((page, i) => (
              <div key={page.page} className="px-6 py-3 flex items-center gap-4">
                <span className="text-muted text-[13px] font-mono w-5">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-ink text-[13px] font-medium truncate">{page.page}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-ink font-mono text-[13px]">{page.views.toLocaleString()}</span>
                  <span className="text-semantic-up text-[12px] font-semibold">{page.change}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top content */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Courses */}
        <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
          <div className="px-6 py-4 border-b border-hairline flex items-center gap-2">
            <BookOpen size={16} className="text-primary" />
            <h2 className="text-ink text-[16px] font-semibold">Top Courses</h2>
          </div>
          <div className="divide-y divide-hairline">
            {data.topCourses.map((course, i) => (
              <div key={course.id} className="px-6 py-3 flex items-center gap-4">
                <span className="text-muted text-[13px] font-mono w-5">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-ink text-[13px] font-medium truncate">{course.title}</p>
                  <p className="text-muted text-[11px]">{course.category} · {course.level}</p>
                </div>
                <span className="text-ink font-mono text-[13px] flex-shrink-0">${course.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Blogs */}
        <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
          <div className="px-6 py-4 border-b border-hairline flex items-center gap-2">
            <FileText size={16} className="text-primary" />
            <h2 className="text-ink text-[16px] font-semibold">Top Blog Posts</h2>
          </div>
          <div className="divide-y divide-hairline">
            {data.topBlogs.map((blog, i) => (
              <div key={blog.id} className="px-6 py-3 flex items-center gap-4">
                <span className="text-muted text-[13px] font-mono w-5">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-ink text-[13px] font-medium truncate">{blog.title}</p>
                  <p className="text-muted text-[11px]">{blog.author} · {blog.readTime ? `${blog.readTime} min` : ""}</p>
                </div>
                {blog.featured && (
                  <span className="badge-pill text-[10px] bg-primary/10 text-primary flex-shrink-0">Featured</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recently published */}
      <div className="bg-canvas rounded-xl border border-hairline overflow-hidden">
        <div className="px-6 py-4 border-b border-hairline flex items-center gap-2">
          <TrendingUp size={16} className="text-primary" />
          <h2 className="text-ink text-[16px] font-semibold">Recently Published</h2>
        </div>
        <div className="divide-y divide-hairline">
          {data.recentContent.map((activity) => (
            <div key={activity.id} className="px-6 py-3 flex items-center gap-4">
              <div className="w-7 h-7 rounded-full bg-semantic-up/10 flex items-center justify-center flex-shrink-0">
                <TrendingUp size={13} className="text-semantic-up" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-ink text-[13px]">
                  <span className="font-medium">{activity.user.name}</span>
                  {" published "}<span className="text-body">{activity.resource}</span>
                  {activity.resourceTitle && <span className="text-primary"> "{activity.resourceTitle}"</span>}
                </p>
                <p className="text-muted text-[11px]">{formatDate(activity.createdAt)}</p>
              </div>
            </div>
          ))}
          {data.recentContent.length === 0 && (
            <p className="text-center text-muted py-8 text-[14px]">No recent publications.</p>
          )}
        </div>
      </div>
    </div>
  );
}
