"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";
import TextField from "@/app/components/ui/Textfield";
import { getBusiness, listBusinesses, resolveBusinessId } from "@/app/lib/api/businesses";
import { authEnabled } from "@/app/lib/api/config";
import {
  deleteBusiness,
  downloadAccountExport,
  downloadBusinessExport,
  fetchAuditLog,
  fetchBusinessConsents,
  fetchMyAccess,
  fetchMyConsents,
  listPartnerGrants,
  setBusinessConsent,
  setMyConsent,
  type AuditEvent,
  type ConsentDecision,
  type PartnerGrant,
} from "@/app/lib/api/privacy";
import { clearTokens } from "@/app/lib/api/session";
import { countTransactions } from "@/app/lib/api/transactions";

const purposeLabel: Record<string, string> = {
  terms: "Terms",
  product_improvement: "Product improvement",
  lending_assessment: "Lending assessment",
};

function formatWhen(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function actionLabel(action: string): string {
  return action.replaceAll(".", " ").replaceAll("_", " ");
}

function activeGrantNames(grants: PartnerGrant[]): string {
  const names = [
    ...new Set(
      grants.filter((grant) => !grant.revoked_at).map((grant) => grant.partner_name),
    ),
  ];
  return names.length > 0 ? names.join(", ") : "None";
}

const DataAndPrivacySettings = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(authEnabled());
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState("");
  const [canManageBusiness, setCanManageBusiness] = useState(false);
  const [canManageTeam, setCanManageTeam] = useState(false);
  const [salesCount, setSalesCount] = useState<number | null>(null);
  const [expenseCount, setExpenseCount] = useState<number | null>(null);
  const [audit, setAudit] = useState<AuditEvent[]>([]);
  const [myConsents, setMyConsents] = useState<ConsentDecision[]>([]);
  const [businessConsents, setBusinessConsents] = useState<ConsentDecision[]>([]);
  const [grants, setGrants] = useState<PartnerGrant[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [confirmName, setConfirmName] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    if (!authEnabled()) return;
    let cancelled = false;

    (async () => {
      try {
        const id = await resolveBusinessId();
        if (!id) {
          router.replace("/onboarding");
          return;
        }
        const [business, access, sales, expenses, personal, withdrawals, mine] =
          await Promise.all([
            getBusiness(id),
            fetchMyAccess(),
            countTransactions("sale"),
            countTransactions("expense"),
            countTransactions("personal_expense"),
            countTransactions("owner_withdrawal"),
            fetchMyConsents(),
          ]);
        if (cancelled) return;

        const manageBusiness = access.permissions.includes("manage_business");
        const manageTeam = access.permissions.includes("manage_team");
        setBusinessName(business.name);
        setCanManageBusiness(manageBusiness);
        setCanManageTeam(manageTeam);
        setSalesCount(sales);
        setExpenseCount(expenses + personal + withdrawals);
        setMyConsents(mine.purposes);

        const [events, consents, partnerGrants] = await Promise.all([
          manageTeam ? fetchAuditLog() : Promise.resolve([]),
          manageBusiness ? fetchBusinessConsents() : Promise.resolve({ purposes: [], history: [] }),
          manageBusiness ? listPartnerGrants() : Promise.resolve([]),
        ]);
        if (cancelled) return;
        setAudit(events);
        setBusinessConsents(consents.purposes);
        setGrants(partnerGrants);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load data and privacy");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const run = async (key: string, action: () => Promise<void>) => {
    setBusy(key);
    setError(null);
    setMessage(null);
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : "That action failed");
    } finally {
      setBusy(null);
    }
  };

  const privacyDetails = [
    { label: "Where records live", value: "KASU server" },
    { label: "Corrections", value: "Logged, never overwritten" },
    {
      label: "Connected institutions",
      value: canManageBusiness ? activeGrantNames(grants) : "Owner only",
    },
  ];

  const consentRows = [
    ...myConsents.filter((item) => item.purpose !== "terms"),
    ...businessConsents,
  ];

  const handleDelete = async () => {
    setDeleteError(null);
    setBusy("delete");
    try {
      await deleteBusiness(confirmName);
      const remaining = await listBusinesses();
      setDeleteOpen(false);
      if (remaining.length === 0) {
        clearTokens();
        router.replace("/onboarding");
        return;
      }
      router.replace("/dashboard");
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : "Could not delete this business");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
      <section
        aria-labelledby="export-records-heading"
        className="flex w-full flex-col gap-6 rounded-[10px] border border-[#E7E7E7] bg-white p-6"
      >
        <div className="flex w-full flex-col gap-4">
          <h2 id="export-records-heading" className="heading-6 text-black">
            Export your records
          </h2>
          <p className="body-xsmall-regular text-grey-300">
            Download a JSON copy of the records KASU holds. The business export
            is available to the owner.
          </p>

          <div className="flex w-full flex-wrap gap-2">
            <span className="body-medium-regular rounded-lg border border-[#E7E7E7] bg-white px-3 py-2 text-grey-700">
              Sales ({salesCount ?? (loading ? "..." : "0")})
            </span>
            <span className="body-medium-regular rounded-lg border border-[#E7E7E7] bg-white px-3 py-2 text-grey-700">
              Expenses ({expenseCount ?? (loading ? "..." : "0")})
            </span>
          </div>

          <div className="flex w-full flex-wrap gap-2">
            <Button
              size="sm"
              variant="secondary"
              isDisabled={loading || !canManageBusiness || busy != null}
              onClick={() =>
                run("business-export", async () => {
                  await downloadBusinessExport();
                  setMessage("Business records downloaded.");
                })
              }
            >
              {busy === "business-export" ? "Downloading..." : "Download business records"}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              isDisabled={loading || busy != null}
              onClick={() =>
                run("account-export", async () => {
                  await downloadAccountExport();
                  setMessage("Account records downloaded.");
                })
              }
            >
              {busy === "account-export" ? "Downloading..." : "Download account records"}
            </Button>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4">
          <h2 id="audit-history-heading" className="heading-6 text-black">
            Audit history
          </h2>
          {!canManageTeam && !loading ? (
            <p className="body-xsmall-regular text-grey-300">
              Audit history is available to the owner and admins.
            </p>
          ) : audit.length === 0 ? (
            <p className="body-xsmall-regular text-grey-300">
              No audit events yet. Team, consent, and sharing changes will be
              listed here.
            </p>
          ) : (
            <ul className="flex w-full flex-col gap-3">
              {audit.map((event) => (
                <li
                  key={event.id}
                  className="flex w-full flex-col gap-1 rounded-lg border border-[#E7E7E7] px-3 py-2"
                >
                  <span className="body-small-medium text-black">
                    {actionLabel(event.action)}
                  </span>
                  <span className="body-xsmall-regular text-grey-300">
                    {formatWhen(event.created_at)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section
        aria-labelledby="privacy-heading"
        className="flex w-full flex-col gap-4 rounded-[10px] border border-[#E7E7E7] bg-white p-6"
      >
        <div className="flex w-full flex-col gap-8">
          <div className="flex w-full flex-col gap-6">
            <h2
              id="privacy-heading"
              className="text-[20px] leading-7 font-medium tracking-[-0.02em] text-black md:text-[24px] md:leading-8"
            >
              Privacy
            </h2>

            <div className="flex w-full flex-col gap-6">
              {privacyDetails.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex w-full items-center justify-between gap-4"
                >
                  <span className="body-medium-regular text-grey-300">
                    {label}
                  </span>
                  <span className="body-large-medium text-right text-black">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex w-full flex-col gap-4">
            {consentRows.map((item) => (
              <div
                key={item.purpose}
                className="flex w-full items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1">
                  <span className="body-medium-regular text-grey-300">
                    {purposeLabel[item.purpose] ?? item.purpose}
                  </span>
                  <span className="body-small-medium text-black">
                    {item.granted ? "Granted" : "Not granted"}
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  isDisabled={loading || busy != null}
                  onClick={() =>
                    run(item.purpose, async () => {
                      const next = !item.granted;
                      const updated =
                        item.purpose === "lending_assessment"
                          ? await setBusinessConsent(item.purpose, next)
                          : await setMyConsent(item.purpose, next);
                      const apply = (rows: ConsentDecision[]) =>
                        rows.map((row) =>
                          row.purpose === updated.purpose ? updated : row,
                        );
                      if (item.purpose === "lending_assessment") {
                        setBusinessConsents(apply);
                        if (canManageTeam) setAudit(await fetchAuditLog());
                      } else {
                        setMyConsents(apply);
                      }
                      setMessage(
                        next
                          ? `${purposeLabel[item.purpose]} granted.`
                          : `${purposeLabel[item.purpose]} withdrawn.`,
                      );
                    })
                  }
                >
                  {item.granted ? "Withdraw" : "Grant"}
                </Button>
              </div>
            ))}
          </div>

          <p className="body-xxsmall-regular text-grey-400">
            KASU will ask for your clear consent before sharing anything with a
            lender or partner.
          </p>
        </div>

        {error ? (
          <p role="alert" className="body-xsmall-regular text-red-600">
            {error}
          </p>
        ) : null}
        {message ? (
          <p role="status" className="body-xsmall-regular text-green-700">
            {message}
          </p>
        ) : null}

        <Button
          size="sm"
          variant="secondary"
          className="self-start text-grey-300"
          isDisabled={loading || !canManageBusiness || busy != null}
          onClick={() => {
            setConfirmName("");
            setDeleteError(null);
            setDeleteOpen(true);
          }}
        >
          Delete business
        </Button>
      </section>

      <Modal
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete business"
        description="This permanently removes the business records. Export first if you need a copy."
        footer={
          <div className="flex w-full justify-end gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setDeleteOpen(false)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              variant="primary"
              isDisabled={busy === "delete" || confirmName.trim() !== businessName}
              onClick={() => {
                void handleDelete();
              }}
            >
              {busy === "delete" ? "Deleting..." : "Delete business"}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-3">
          <p className="body-xsmall-regular text-grey-300">
            Type {businessName} to confirm.
          </p>
          <TextField
            label="Business name"
            value={confirmName}
            onChange={(event) => setConfirmName(event.target.value)}
          />
          {deleteError ? (
            <p role="alert" className="body-xsmall-regular text-red-600">
              {deleteError}
            </p>
          ) : null}
        </div>
      </Modal>
    </div>
  );
};

export default DataAndPrivacySettings;
