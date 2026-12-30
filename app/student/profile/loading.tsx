import {
  SkeletonFields,
  SkeletonMembership,
  SkeletonPageHeader,
  SkeletonSection,
} from "@/components/skeleton";

export default function Loading() {
  return (
    <div role="status" aria-label="Đang tải hồ sơ" className="space-y-8">
      <SkeletonPageHeader />
      <SkeletonSection>
        <SkeletonFields count={6} />
      </SkeletonSection>
      <SkeletonSection>
        <SkeletonMembership />
      </SkeletonSection>
      <SkeletonSection>
        <SkeletonFields count={5} />
      </SkeletonSection>
      <SkeletonSection>
        <SkeletonFields count={2} />
      </SkeletonSection>
    </div>
  );
}
