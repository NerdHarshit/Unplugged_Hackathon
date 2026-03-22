"use client";
import { Notification } from "@/lib/types";

interface NotificationCardProps {
  notification: Notification;
}

const typeStyles = {
  alert: "border-l-danger-500 bg-danger-50/50",
  info: "border-l-sky-500 bg-sky-50/50",
  warning: "border-l-earth-500 bg-earth-50/50",
  success: "border-l-safari-500 bg-safari-50/50",
};

export default function NotificationCard({ notification }: NotificationCardProps) {
  return (
    <div
      className={`border-l-4 rounded-r-lg p-4 ${typeStyles[notification.type]} ${
        notification.read ? "opacity-60" : ""
      } hover:shadow-md transition-all duration-200`}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0">{notification.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-slate-800 truncate">
              {notification.title}
            </h4>
            {!notification.read && (
              <span className="w-2 h-2 rounded-full bg-safari-500 flex-shrink-0" />
            )}
          </div>
          <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
            {notification.message}
          </p>
          <p className="text-xs text-slate-400 mt-1.5">{notification.time}</p>
        </div>
      </div>
    </div>
  );
}
