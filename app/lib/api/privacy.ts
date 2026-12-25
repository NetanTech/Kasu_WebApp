import { apiDownload, apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";

export type Permission =
  | "record"
  | "view_financials"
  | "view_personal"
  | "manage_team"
  | "manage_business";

export type MyAccess = {
  role: string;
  permissions: Permission[];
};

export type AuditEvent = {
  id: string;
  action: string;
  actor_user_id: string | null;
  target_user_id: string | null;
  details: Record<string, unknown>;
  created_at: string;
};

export type ConsentPurpose = "terms" | "product_improvement" | "lending_assessment";

export type ConsentDecision = {
  purpose: ConsentPurpose;
  granted: boolean;
  policy_version: string | null;
  changed_at: string | null;
  decided_by: string | null;
};

export type ConsentState = {
  purposes: ConsentDecision[];
  history: Array<{
    id: string;
    purpose: ConsentPurpose;
    granted: boolean;
    policy_version: string;
    decided_by: string;
    created_at: string;
  }>;
};

export type PartnerGrant = {
  id: string;
  partner_id: string;
  partner_name: string;
  purpose: ConsentPurpose;
  granted_by: string | null;
  created_at: string;
  revoked_at: string | null;
};

export type DeletionReceipt = {
  deleted: boolean;
  receipt_id: string;
  record_counts: Record<string, number>;
};

async function businessPath(suffix: string): Promise<string> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return `/v1/businesses/${id}${suffix}`;
}

export async function fetchMyAccess(): Promise<MyAccess> {
  const path = await businessPath("/me/access");
  return apiRequest<MyAccess>(path, { auth: true });
}

export async function fetchAuditLog(limit = 20): Promise<AuditEvent[]> {
  const path = await businessPath("/audit-log");
  return apiRequest<AuditEvent[]>(`${path}?limit=${limit}`, { auth: true });
}

export async function fetchMyConsents(): Promise<ConsentState> {
  return apiRequest<ConsentState>("/v1/auth/me/consents", { auth: true });
}

export async function setMyConsent(
  purpose: ConsentPurpose,
  granted: boolean,
): Promise<ConsentDecision> {
  return apiRequest<ConsentDecision>(`/v1/auth/me/consents/${purpose}`, {
    method: "PUT",
    auth: true,
    body: { granted },
  });
}

export async function fetchBusinessConsents(): Promise<ConsentState> {
  const path = await businessPath("/consents");
  return apiRequest<ConsentState>(path, { auth: true });
}

export async function setBusinessConsent(
  purpose: ConsentPurpose,
  granted: boolean,
): Promise<ConsentDecision> {
  const path = await businessPath(`/consents/${purpose}`);
  return apiRequest<ConsentDecision>(path, {
    method: "PUT",
    auth: true,
    body: { granted },
  });
}

export async function listPartnerGrants(): Promise<PartnerGrant[]> {
  const path = await businessPath("/partner-grants");
  return apiRequest<PartnerGrant[]>(path, { auth: true });
}

export async function downloadBusinessExport(): Promise<void> {
  const path = await businessPath("/export");
  await apiDownload(path, "kasu-business.json");
}

export async function downloadAccountExport(): Promise<void> {
  await apiDownload("/v1/auth/me/export", "kasu-account.json");
}

export async function deleteBusiness(confirmName: string): Promise<DeletionReceipt> {
  const path = await businessPath("");
  return apiRequest<DeletionReceipt>(path, {
    method: "DELETE",
    auth: true,
    body: { confirm_name: confirmName },
  });
}
