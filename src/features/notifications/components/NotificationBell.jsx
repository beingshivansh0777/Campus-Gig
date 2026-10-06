import { useState, useRef, useEffect } from "react";
import { Bell } from "lucide-react";
import { useNotifications } from "../hooks/useNotifications";
import NotificationPanel from "./NotificationPanel";

function NotificationBell({ placement = "default" }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const {
    notifications,
    unreadCount,
    isLoading,
    markAsRead,
  } = useNotifications();

  // ----------------------------------------
  // Close notification panel when clicking outside
  // ----------------------------------------

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, [isOpen]);

  // ----------------------------------------
  // Open / close notification panel
  // IMPORTANT:
  // Opening the bell does NOT mark notifications as read.
  // ----------------------------------------

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const isDock = placement === "dock";

  return (
    <div
      className="relative"
      ref={wrapperRef}
    >
      {/* ----------------------------------------
          Notification Button
      ---------------------------------------- */}

      <button
        type="button"
        onClick={handleToggle}
        className="
          relative
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-lg
          text-muted
          transition-all
          duration-200
          hover:bg-background
          hover:text-primary
        "
        aria-label="Notifications"
        aria-expanded={isOpen}
      >
        <Bell
          size={20}
          strokeWidth={1.8}
        />

        {/* Unread Count */}

        {unreadCount > 0 && (
          <span
            className="
              absolute
              -right-1
              -top-1
              flex
              h-4
              min-w-4
              items-center
              justify-center
              rounded-full
              bg-error
              px-0.5
              text-[10px]
              font-bold
              text-white
              ring-2
              ring-surface
            "
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* ----------------------------------------
          Notification Panel
      ---------------------------------------- */}

      {isOpen && (
        <div
          className={`
            z-[9999]
            ${
              isDock
                ? "fixed left-20 top-1/2 -translate-y-1/2"
                : "absolute right-0 top-full mt-2"
            }
          `}
        >
          <NotificationPanel
            notifications={notifications}
            isLoading={isLoading}
            onClose={() => setIsOpen(false)}
            onMarkAsRead={markAsRead}
          />
        </div>
      )}
    </div>
  );
}

export default NotificationBell;