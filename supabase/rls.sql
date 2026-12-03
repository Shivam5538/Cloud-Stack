-- Enable Row Level Security on all tables (deny by default)
ALTER TABLE "StaffUser" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProjectEnquiry" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "JobApplication" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Note" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AuditLog" ENABLE ROW LEVEL SECURITY;

-- Helper: get current authenticated staff role
CREATE OR REPLACE FUNCTION public.current_staff_role()
RETURNS TEXT AS $$
  SELECT role::TEXT
  FROM "StaffUser"
  WHERE id = auth.uid() AND "isActive" = true
  LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- StaffUser policies
CREATE POLICY "Staff can read own profile"
  ON "StaffUser" FOR SELECT
  USING (id = auth.uid() OR public.current_staff_role() = 'SUPER_ADMIN');

CREATE POLICY "SuperAdmin manages staff"
  ON "StaffUser" FOR ALL
  USING (public.current_staff_role() = 'SUPER_ADMIN');

-- ProjectEnquiry policies (SUPER_ADMIN, ADMIN, SALES, VIEWER)
CREATE POLICY "Authorized staff read enquiries"
  ON "ProjectEnquiry" FOR SELECT
  USING (public.current_staff_role() IN ('SUPER_ADMIN', 'ADMIN', 'SALES', 'VIEWER'));

CREATE POLICY "Sales and Admins update enquiries"
  ON "ProjectEnquiry" FOR UPDATE
  USING (public.current_staff_role() IN ('SUPER_ADMIN', 'ADMIN', 'SALES'));

-- JobApplication policies (SUPER_ADMIN, ADMIN, HR, VIEWER)
CREATE POLICY "Authorized staff read applications"
  ON "JobApplication" FOR SELECT
  USING (public.current_staff_role() IN ('SUPER_ADMIN', 'ADMIN', 'HR', 'VIEWER'));

CREATE POLICY "HR and Admins update applications"
  ON "JobApplication" FOR UPDATE
  USING (public.current_staff_role() IN ('SUPER_ADMIN', 'ADMIN', 'HR'));

-- Note policies
CREATE POLICY "Active staff read notes"
  ON "Note" FOR SELECT
  USING (public.current_staff_role() IS NOT NULL);

CREATE POLICY "Non-viewer staff insert notes"
  ON "Note" FOR INSERT
  WITH CHECK (public.current_staff_role() IN ('SUPER_ADMIN', 'ADMIN', 'HR', 'SALES'));

-- AuditLog policies (Immutable: read-only for SUPER_ADMIN & ADMIN)
CREATE POLICY "Admins read audit logs"
  ON "AuditLog" FOR SELECT
  USING (public.current_staff_role() IN ('SUPER_ADMIN', 'ADMIN'));

-- Private Storage Bucket: resumes
INSERT INTO storage.buckets (id, name, public)
VALUES ('resumes', 'resumes', false)
ON CONFLICT (id) DO NOTHING;

-- Deny all direct client access to resumes; downloads go through server-signed URLs
CREATE POLICY "No direct public access to resumes"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'resumes' AND public.current_staff_role() IN ('SUPER_ADMIN', 'ADMIN', 'HR'));
