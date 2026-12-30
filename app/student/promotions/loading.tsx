import {
  SkeletonDeal,
  SkeletonList,
  SkeletonPageHeader,
  SkeletonSection,
} from "@/components/skeleton";

export default function Loading() {
  return (
    <div role="status" aria-label="Đang tải ưu đãi" className="space-y-8">
      <SkeletonPageHeader />
      <SkeletonSection>
        <SkeletonDeal />
      </SkeletonSection>
      <SkeletonSection>
        <SkeletonList rows={2} />
      </SkeletonSection>
    </div>
  );
}
