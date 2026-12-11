import { SkeletonList, SkeletonPageHeader, SkeletonStats } from "@/components/skeleton";

export default function Loading() {
  return (
    <div className="space-y-8" role="status" aria-label="Đang tải điểm danh">
      <SkeletonPageHeader />
      <SkeletonStats count={4} />
      <SkeletonList rows={6} />
    </div>
  );
}
