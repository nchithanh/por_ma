import { SkeletonCalendar, SkeletonPageHeader } from "@/components/skeleton";

export default function Loading() {
  return (
    <div role="status" aria-label="Đang tải lịch dạy" className="space-y-6">
      <SkeletonPageHeader />
      <SkeletonCalendar />
    </div>
  );
}
