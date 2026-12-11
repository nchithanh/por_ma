import { SkeletonList, SkeletonPageHeader } from "@/components/skeleton";

export default function Loading() {
  return (
    <div className="space-y-8" role="status" aria-label="Đang tải thông báo">
      <SkeletonPageHeader />
      <SkeletonList rows={4} />
    </div>
  );
}
