
"use client";

import { EllipsisVertical } from "lucide-react";
import { cn } from "cn";
import {categoryStyles, type Notification } from "@/notifications.data";

type Props = {
  notification: Notification;
  onRead?: (id: number) => void;
};

const NotificationItem = ({ notification, onRead }: Props) => {
    const { icon: Icon, iconColor, iconBg } = categoryStyles[notification.category];

  return (
    <div
      onClick={() => onRead?.(notification.id)}
      className={cn(
        "group flex items-start gap-3 p-2.5 border-b border-b-[#e7e7e7] last:border-b-0 data-[state=open]:bg-grey-50 data-[state=open]:hover:bg-grey-100 data-[state=open]:cursor-default",
        "hover:bg-grey-50 transition-colors cursor-pointer",
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "size-8 shrink-0 rounded-sm flex items-center justify-center",
          iconBg
        )}
      >
        <Icon
          size={19}
          strokeWidth={1.8}
          className={iconColor}
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 min-w-0 gap-1 pt-0.5">
        <div className="flex items-center gap-2">
          <p className="body-medium-medium truncate">
            {notification.title}
          </p>

          {notification.unread && (
            <span className="size-1.5 rounded-full bg-blue-500 shrink-0" />
          )}
        </div>

        <p className="body-xsmall-regular text-grey-500 leading-relaxed line-clamp-2">
          {notification.description}
        </p>

        
      </div>

      {/* More options */}
      <div className="flex flex-col items-end gap-1 shrink-0">
        <button
        type="button"
        aria-label={`More options for ${notification.title}`}
        onClick={(event) => event.stopPropagation()}
        className="text-grey-400 hover:text-grey-700 p-1 rounded-md opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity shrink-0"
      >
        <EllipsisVertical size={16} />
      </button>

      <p className="text-[10px] text-grey-400 mt-0.5">
          {notification.time}
        </p>
      </div>
    </div>
  );
};

export default NotificationItem;
