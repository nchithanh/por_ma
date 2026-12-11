import { teacherSessions } from "@/mocks/portal-data";
import { TeacherAttendanceClient } from "./attendance-client";

/** Static export (GitHub Pages): liệt kê mọi buổi học để pre-render. */
export function generateStaticParams() {
  return teacherSessions.map((s) => ({ classId: s.id }));
}

export default async function TeacherAttendancePage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;
  return <TeacherAttendanceClient classId={classId} />;
}
