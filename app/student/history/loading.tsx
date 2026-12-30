import { SkeletonList, SkeletonPageHeader, SkeletonSection } from "@/components/skeleton";

export default function Loading() {
  return (
    <div role="status" aria-label="Đang tải lịch sử" className="space-y-8">
      <SkeletonPageHeader />
      <SkeletonSection>
        <SkeletonList rows={5} />
      </SkeletonSection>
      <SkeletonSection>
        <SkeletonList rows={3} />
      </SkeletonSection>
    </div>
  );
}
