import { PortalShell } from "@/components/portal-shell";
import { initialTeacherProfile } from "@/mocks/portal-data";

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell role="teacher" userName={initialTeacherProfile.name}>
      {children}
    </PortalShell>
  );
}
