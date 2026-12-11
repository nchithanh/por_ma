import { SkeletonCards, SkeletonList, SkeletonPageHeader } from "@/components/skeleton";

export default function Loading() {
  return (
    <div className="space-y-8" role="status" aria-label="Đang tải gói học và lớp học">
      <SkeletonPageHeader />
      <SkeletonCards count={2} />
      <SkeletonList rows={4} />
    </div>
  );
}
