import { MembershipCard } from "@/components/membership-card";
import { Field, PageHeader, Section, TonePill } from "@/components/ui";
import { formatDateVi } from "@/lib/date";
import { HOLD_STATUS, STUDENT_COMPUTED_STATUS, SUBSCRIPTION_STATUS } from "@/lib/status";
import { initialStudentProfile } from "@/mocks/portal-data";

export default function StudentProfilePage() {
  const s = initialStudentProfile;
  const st = STUDENT_COMPUTED_STATUS[s.computedStatus];

  return (
    <>
      <PageHeader title="Hồ sơ" subtitle="Thông tin học viên và gói học" />

      <Section title="Thông tin cá nhân">
        <div className="card grid gap-4 p-5 sm:grid-cols-2">
          <Field label="Họ và tên" value={s.name} />
          <Field label="Mã học viên" value={s.code} />
          <Field label="Số điện thoại" value={s.phone} />
          <Field label="Email" value={s.email} />
          <Field label="Chi nhánh" value={s.branch} />
          <div>
            <div className="label-muted">Trạng thái</div>
            <div className="mt-1">
              <TonePill tone={st.tone}>{st.label}</TonePill>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Thành viên">
        <MembershipCard membership={s.membership} />
      </Section>

      {s.activeSubscription && (
        <Section title="Gói học đang dùng">
          <div className="card grid gap-4 p-5 sm:grid-cols-2">
            <Field label="Tên gói" value={s.activeSubscription.skuName} />
            <Field label="Khóa học" value={s.activeSubscription.courseName} />
            <Field
              label="Số buổi còn lại"
              value={`${s.activeSubscription.remainingSessions} / ${s.activeSubscription.sessions} buổi`}
            />
            <Field label="Hạn sử dụng" value={formatDateVi(s.activeSubscription.endDay)} />
            <div>
              <div className="label-muted">Trạng thái gói</div>
              <div className="mt-1">
                <TonePill tone={SUBSCRIPTION_STATUS[s.activeSubscription.status].tone}>
                  {SUBSCRIPTION_STATUS[s.activeSubscription.status].label}
                </TonePill>
              </div>
            </div>
          </div>
        </Section>
      )}

      <Section title="Bảo lưu">
        {s.activeHold ? (
          <div className="card grid gap-4 p-5 sm:grid-cols-2">
            <Field
              label="Khoảng thời gian"
              value={`${formatDateVi(s.activeHold.fromDay)} – ${formatDateVi(s.activeHold.toDay)}`}
            />
            <div>
              <div className="label-muted">Trạng thái</div>
              <div className="mt-1">
                <TonePill tone={HOLD_STATUS[s.activeHold.status].tone}>
                  {HOLD_STATUS[s.activeHold.status].label}
                </TonePill>
              </div>
            </div>
            <Field label="Lý do" value={s.activeHold.reason} />
          </div>
        ) : (
          <div className="card-muted p-4 text-sm text-[var(--muted)]">
            Hiện không có phiếu bảo lưu nào. Nếu cần bảo lưu gói học, vui lòng liên hệ lễ tân
            studio (CRM yêu cầu gói bảo lưu hợp lệ trước khi tạo phiếu).
          </div>
        )}
      </Section>
    </>
  );
}
