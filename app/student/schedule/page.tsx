import { MonthCalendar } from "@/components/month-calendar";
import { PageHeader } from "@/components/ui";
import { studentSessions } from "@/mocks/portal-data";

export default function StudentSchedulePage() {
  return (
    <>
      <PageHeader
        title="Lịch học"
        subtitle="Xem theo tháng, lọc theo lớp, phòng và trạng thái"
      />
      <MonthCalendar sessions={studentSessions} role="student" />
    </>
  );
}
