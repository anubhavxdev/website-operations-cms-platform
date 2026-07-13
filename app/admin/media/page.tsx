import { db } from "@/lib/db";
import { formatFileSize, formatDate } from "@/lib/utils";
import { Image as ImageIcon, Film, FileText, Layout, Upload, Search } from "lucide-react";

const TYPE_ICONS: Record<string, any> = {
  IMAGE: ImageIcon,
  VIDEO: Film,
  PDF: FileText,
  BANNER: Layout,
};

const TYPE_COLORS: Record<string, string> = {
  IMAGE: "text-primary",
  VIDEO: "text-semantic-up",
  PDF: "text-semantic-down",
  BANNER: "text-accent-yellow",
};

export default async function MediaPage({
  searchParams,
}: { searchParams: Promise<{ type?: string; q?: string }> }) {
  const params = await searchParams;

  const assets = await db.mediaAsset.findMany({
    where: {
      ...(params.type && { type: params.type as any }),
      ...(params.q && { filename: { contains: params.q } }),
    },
    include: { uploadedBy: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  const counts = await db.mediaAsset.groupBy({
    by: ["type"],
    _count: true,
  });
  const countMap = Object.fromEntries(counts.map((c) => [c.type, c._count]));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-ink text-[24px] font-semibold" style={{ letterSpacing: "-0.4px" }}>Media Library</h1>
          <p className="text-body text-[14px] mt-0.5">{assets.length} assets</p>
        </div>
        <button className="btn-primary gap-2">
          <Upload size={16} /> Upload
        </button>
      </div>

      {/* Type stats */}
      <div className="grid grid-cols-4 gap-4">
        {["IMAGE", "VIDEO", "PDF", "BANNER"].map((type) => {
          const Icon = TYPE_ICONS[type];
          return (
            <a
              key={type}
              href={`/admin/media?type=${type}`}
              className={`bg-canvas rounded-xl border p-5 hover:shadow-card transition-shadow ${params.type === type ? "border-primary" : "border-hairline"}`}
            >
              <Icon size={20} className={`${TYPE_COLORS[type]} mb-3`} />
              <div className="text-ink font-mono text-[22px] font-medium">{countMap[type] ?? 0}</div>
              <p className="text-muted text-[12px] capitalize">{type.toLowerCase()}s</p>
            </a>
          );
        })}
      </div>

      {/* Search + filter */}
      <div className="flex gap-3">
        <form className="flex gap-3 flex-1">
          <div className="relative flex-1 max-w-xs">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
            <input
              name="q"
              defaultValue={params.q}
              placeholder="Search files..."
              className="input-search pl-10 w-full"
            />
          </div>
          <button type="submit" className="btn-secondary">Search</button>
          {(params.type || params.q) && (
            <a href="/admin/media" className="btn-secondary">Clear</a>
          )}
        </form>
      </div>

      {/* Grid */}
      {assets.length === 0 ? (
        <div className="text-center py-20 bg-canvas rounded-xl border border-hairline">
          <ImageIcon size={48} className="text-hairline mx-auto mb-3" />
          <p className="text-muted text-[14px]">No assets found. Upload your first file.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {assets.map((asset) => {
            const Icon = TYPE_ICONS[asset.type] ?? ImageIcon;
            return (
              <div
                key={asset.id}
                className="bg-canvas rounded-xl border border-hairline overflow-hidden hover:shadow-card transition-shadow group"
              >
                {/* Preview */}
                <div className="aspect-square bg-surface-soft flex items-center justify-center relative">
                  {asset.type === "IMAGE" && asset.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={asset.url}
                      alt={asset.altText || asset.filename}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Icon size={32} className={TYPE_COLORS[asset.type]} />
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-surface-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="bg-canvas text-ink text-[12px] font-semibold px-3 py-1.5 rounded-pill hover:bg-surface-strong transition-colors">
                      Preview
                    </button>
                  </div>
                </div>
                {/* Info */}
                <div className="p-3">
                  <p className="text-ink text-[12px] font-medium truncate mb-0.5">{asset.filename}</p>
                  <p className="text-muted text-[11px]">{formatFileSize(asset.size)}</p>
                  {!asset.altText && asset.type === "IMAGE" && (
                    <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-semibold text-semantic-down bg-semantic-down/10 px-2 py-0.5 rounded-pill">
                      No alt text
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
