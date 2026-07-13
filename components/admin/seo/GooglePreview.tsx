"use client";

interface GooglePreviewProps {
  title: string;
  description: string;
  url: string;
}

export default function GooglePreview({ title, description, url }: GooglePreviewProps) {
  const displayTitle = title || "Please enter a meta title";
  const displayDesc = description || "Please enter a meta description to see how your page will appear in Google search results.";
  const displayUrl = `https://cloudlearn.com${url}`;

  return (
    <div className="bg-canvas border border-hairline rounded-xl p-6 space-y-2 max-w-[600px] shadow-sm">
      <h3 className="text-muted text-[12px] font-semibold uppercase tracking-wide mb-3">Google Search Preview</h3>
      
      {/* Search URL */}
      <div className="text-body text-[12px] truncate flex items-center gap-1">
        <span>{displayUrl}</span>
        <span className="text-muted text-[10px]">&#9662;</span>
      </div>

      {/* Search Title */}
      <div className="text-[#1a0dab] hover:underline text-[20px] font-medium leading-tight cursor-pointer truncate">
        {displayTitle}
      </div>

      {/* Search Snippet */}
      <div className="text-[#4d5156] text-[14px] leading-relaxed line-clamp-2">
        {displayDesc}
      </div>
    </div>
  );
}
