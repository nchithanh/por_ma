import { SkeletonList, SkeletonPageHeader } from "@/components/skeleton";

export default function Loading() {
  return (
    <div className="space-y-8" role="status" aria-label="Đang tải chi tiết lớp">
      <SkeletonPageHeader />
      <SkeletonList rows={5} />
    </div>
  );
}
