import { apiRequest } from "./client";

export type NotificationKind = "weekly_brief";

export type InboxNotification = {
  id: string;
  business_id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  brief_id: string | null;
  created_at: string;
  opened_at: string | null;
};

export async function listNotifications(limit = 50): Promise<InboxNotification[]> {
  return apiRequest<InboxNotification[]>(`/v1/notifications?limit=${limit}`, {
    auth: true,
  });
}

export async function openNotification(id: string): Promise<InboxNotification> {
  return apiRequest<InboxNotification>(`/v1/notifications/${id}/open`, {
    method: "POST",
    auth: true,
  });
}
