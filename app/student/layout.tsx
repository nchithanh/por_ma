import { PortalShell } from "@/components/portal-shell";
import { initialStudentProfile } from "@/mocks/portal-data";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell role="student" userName={initialStudentProfile.name}>
      {children}
    </PortalShell>
  );
}
