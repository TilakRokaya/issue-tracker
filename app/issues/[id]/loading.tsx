import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function LoadingIssueDetailPage() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
      {/* Left column (4/5): Title, status + date, description card */}
      <div className="min-w-0 space-y-4 md:col-span-4 my-6 mx-6">
        {/* Title */}
        <Skeleton height={36} width="35%" borderRadius={8} />

        {/* Status badge + date */}
        <div className="flex items-center gap-3">
          <Skeleton height={24} width={60} borderRadius={9999} />
          <Skeleton height={20} width={140} borderRadius={6} />
        </div>

        {/* Description box */}
        <div className="rounded-xl border border-slate-200 p-6">
          <Skeleton count={3} height={18} className="mb-2 last:mb-0" borderRadius={6} />
        </div>
      </div>

      {/* Right column (1/5): Edit & Delete buttons */}
      <div className="flex min-w-0 flex-col gap-3 px-4 md:col-span-1 md:px-0 md:pr-4 mt-6">
        <Skeleton height={44} borderRadius={12} />
        <Skeleton height={44} borderRadius={12} />
        <Skeleton height={44} borderRadius={12} />
      </div>
    </div>
  );
}