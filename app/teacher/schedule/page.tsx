import { MonthCalendar } from "@/components/month-calendar";
import { PageHeader } from "@/components/ui";
import { teacherSessions } from "@/mocks/portal-data";

export default function TeacherSchedulePage() {
  return (
    <>
      <PageHeader
        title="Lịch dạy"
        subtitle="Xem theo tháng, lọc theo lớp, phòng và trạng thái"
      />
      <MonthCalendar sessions={teacherSessions} role="teacher" />
    </>
  );
}
