import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  X,
  BriefcaseBusiness,
  FileText,
  Bookmark,
  FolderKanban,
  LayoutDashboard,
  User,
  LogOut,
  PlusCircle,
} from "lucide-react";

import { useAuthStore } from "../../features/auth/authStore";
import NotificationBell from "../../features/notifications/components/NotificationBell";

import Avatar from "../ui/Avatar";

function Navbar() {
  const navigate = useNavigate();

  const { token, user, isGig, logout } = useAuthStore();

  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const menuRef = useRef(null);

  // ----------------------------------------
  // Close user menu when clicking outside
  // ----------------------------------------
  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, [menuOpen]);

  // ----------------------------------------
  // Lock body scroll while mobile drawer is open
  // ----------------------------------------
  useEffect(() => {
    document.body.style.overflow = drawerOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  // ----------------------------------------
  // Logout
  // ----------------------------------------
  const handleLogout = () => {
    logout();

    setMenuOpen(false);
    setDrawerOpen(false);

    navigate("/login");
  };

  // ----------------------------------------
  // Navigation links
  // ----------------------------------------
  const primaryLinks = isGig
    ? [
        {
          to: "/jobs",
          label: "Find Work",
          icon: BriefcaseBusiness,
        },
        {
          to: "/proposals",
          label: "My Proposals",
          icon: FileText,
        },
        {
          to: "/saved-jobs",
          label: "Saved Jobs",
          icon: Bookmark,
        },
        {
          to: "/contracts",
          label: "Contracts",
          icon: FolderKanban,
        },
      ]
    : [
        {
          to: "/jobs/create",
          label: "Post a Project",
          icon: PlusCircle,
        },
        {
          to: "/jobs/my-jobs",
          label: "My Jobs",
          icon: BriefcaseBusiness,
        },
        {
          to: "/proposals-received",
          label: "Proposals",
          icon: FileText,
        },
      ];

  const secondaryLinks = isGig
    ? []
    : [
        {
          to: "/contracts",
          label: "Contracts",
          icon: FolderKanban,
        },
      ];

  const allLinks = [
    ...primaryLinks,
    ...secondaryLinks,
  ];

  return (
    <>
      {/* ==================================================
          LOGGED-IN DESKTOP LEFT DOCK
      ================================================== */}
      {token && (
        <aside
          className="
            hidden
            md:flex
            fixed
            left-5
            top-1/2
            -translate-y-1/2
            z-[100]
            flex-col
            items-center
            gap-2
            rounded-2xl
            border
            border-border
            bg-surface/95
            px-2.5
            py-3
            shadow-xl
            backdrop-blur-xl
          "
        >
          {/* ----------------------------------------
              Logo
          ---------------------------------------- */}
          <Link
            to="/"
            className="
              mb-1
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-xl
              bg-linear-to-br
              from-primary
              to-accent-pink
              text-sm
              font-display
              font-bold
              text-white
              shadow-md
              shadow-primary/20
              transition-all
              duration-200
              hover:scale-105
            "
            title="Campus-Gig"
          >
            CG
          </Link>

          {/* ----------------------------------------
              Divider
          ---------------------------------------- */}
          <div className="my-1 h-px w-8 shrink-0 bg-border" />

          {/* ----------------------------------------
              Navigation Links
          ---------------------------------------- */}
          <nav className="flex flex-col items-center gap-1.5">
            {allLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="
                    group
                    relative
                    flex
                    h-11
                    w-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    text-muted
                    transition-all
                    duration-200
                    hover:scale-105
                    hover:bg-primary/10
                    hover:text-primary
                  "
                  aria-label={link.label}
                >
                  <Icon
                    size={19}
                    strokeWidth={1.8}
                  />

                  {/* Tooltip */}
                  <span
                    className="
                      pointer-events-none
                      absolute
                      left-14
                      top-1/2
                      -translate-y-1/2
                      whitespace-nowrap
                      rounded-lg
                      border
                      border-border
                      bg-surface
                      px-3
                      py-1.5
                      text-xs
                      font-medium
                      text-ink
                      opacity-0
                      translate-x-1
                      shadow-lg
                      transition-all
                      duration-200
                      group-hover:translate-x-0
                      group-hover:opacity-100
                    "
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* ----------------------------------------
              Divider
          ---------------------------------------- */}
          <div className="my-1 h-px w-8 shrink-0 bg-border" />

          {/* ----------------------------------------
              Notification
          ---------------------------------------- */}
          <div
            className="
              relative
              z-[110]
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-xl
              transition-all
              duration-200
              hover:bg-primary/10
            "
          >
            <NotificationBell placement="dock" />

            {/* Tooltip */}
            <span
              className="
                pointer-events-none
                absolute
                left-14
                top-1/2
                -translate-y-1/2
                whitespace-nowrap
                rounded-lg
                border
                border-border
                bg-surface
                px-3
                py-1.5
                text-xs
                font-medium
                text-ink
                opacity-0
                translate-x-1
                shadow-lg
                transition-all
                duration-200
                hover:pointer-events-none
                group-hover:translate-x-0
                group-hover:opacity-100
              "
            >
              Notifications
            </span>
          </div>

          {/* ----------------------------------------
              User Avatar
          ---------------------------------------- */}
          <div
            className="relative z-[110]"
            ref={menuRef}
          >
            <button
              type="button"
              onClick={() =>
                setMenuOpen((open) => !open)
              }
              title="Account"
              className="
                group
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                transition-all
                duration-200
                hover:scale-105
                hover:bg-primary/10
              "
            >
              <Avatar
                src={user?.profileImage}
                name={user?.firstName}
                size="sm"
              />
            </button>

            {/* ----------------------------------------
                User Dropdown
            ---------------------------------------- */}
            <div
              className={`
                absolute
                left-14
                bottom-0
                z-[9999]
                w-52
                origin-bottom-left
                rounded-xl
                border
                border-border
                bg-surface
                py-1
                shadow-xl
                transition-all
                duration-150
                ${
                  menuOpen
                    ? "pointer-events-auto translate-x-0 scale-100 opacity-100"
                    : "pointer-events-none -translate-x-1 scale-95 opacity-0"
                }
              `}
            >
              {/* User Info */}
              <div className="border-b border-border px-4 py-3">
                <p className="truncate text-sm font-semibold text-ink">
                  {user?.firstName} {user?.lastName}
                </p>

                <p className="mt-0.5 truncate text-xs text-muted">
                  {user?.email}
                </p>
              </div>

              {/* Profile */}
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="
                  flex
                  items-center
                  gap-3
                  px-4
                  py-2.5
                  text-sm
                  text-ink
                  transition-all
                  duration-150
                  hover:bg-background
                  hover:pl-5
                "
              >
                <User size={16} />
                Profile
              </Link>

              {/* Dashboard */}
              <Link
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="
                  flex
                  items-center
                  gap-3
                  px-4
                  py-2.5
                  text-sm
                  text-ink
                  transition-all
                  duration-150
                  hover:bg-background
                  hover:pl-5
                "
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>

              <div className="my-1 border-t border-border" />

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="
                  flex
                  w-full
                  items-center
                  gap-3
                  px-4
                  py-2.5
                  text-left
                  text-sm
                  text-error
                  transition-all
                  duration-150
                  hover:bg-error/5
                  hover:pl-5
                "
              >
                <LogOut size={16} />
                Log out
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* ==================================================
          LOGGED-OUT DESKTOP NAVBAR
      ================================================== */}
      {!token && (
        <header
          className="
            sticky
            top-0
            z-50
            hidden
            border-b
            border-border
            bg-background/90
            backdrop-blur-md
            md:block
          "
        >
          <div
            className="
              mx-auto
              flex
              h-16
              max-w-6xl
              items-center
              justify-between
              px-6
            "
          >
            {/* Logo - LEFT */}
            <Link
              to="/"
              className="
                rounded-md
                bg-linear-to-r
                from-primary
                to-accent-pink
                bg-clip-text
                font-display
                text-xl
                font-bold
                text-transparent
                transition-transform
                duration-200
                hover:scale-105
              "
            >
              Campus-Gig
            </Link>

            {/* Auth Actions - RIGHT */}
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="
                  rounded-lg
                  px-4
                  py-2
                  text-sm
                  font-semibold
                  text-ink
                  transition-all
                  duration-200
                  hover:bg-background
                  hover:text-primary
                "
              >
                Log in
              </Link>

              <Link
                to="/signup"
                className="
                  rounded-lg
                  bg-linear-to-r
                  from-primary
                  to-accent-pink
                  px-5
                  py-2.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-md
                  shadow-primary/20
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:shadow-lg
                  hover:shadow-primary/25
                "
              >
                Sign Up
              </Link>
            </div>
          </div>
        </header>
      )}

      {/* ==================================================
          MOBILE TOP BAR
      ================================================== */}
      <header
        className="
          sticky
          top-0
          z-40
          border-b
          border-border
          bg-background/90
          backdrop-blur-md
          md:hidden
        "
      >
        <div
          className="
            mx-auto
            flex
            h-16
            max-w-6xl
            items-center
            justify-between
            px-4
          "
        >
          {/* Logo */}
          <Link
            to="/"
            className="
              rounded-md
              bg-linear-to-r
              from-primary
              to-accent-pink
              bg-clip-text
              font-display
              text-lg
              font-bold
              text-transparent
              transition-transform
              duration-200
              hover:scale-105
            "
          >
            Campus-Gig
          </Link>

          {/* Mobile Right Side */}
          <div className="flex items-center gap-2">
            {token ? (
              <>
                {/* Notification */}
                <NotificationBell />

                {/* Avatar */}
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="
                    flex
                    items-center
                    justify-center
                    rounded-full
                    transition
                    active:scale-90
                  "
                  aria-label="Open menu"
                >
                  <Avatar
                    src={user?.profileImage}
                    name={user?.firstName}
                    size="sm"
                  />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="
                    text-sm
                    font-body
                    text-ink
                    transition-colors
                    duration-200
                    hover:text-primary
                  "
                >
                  Log in
                </Link>

                <Link
                  to="/signup"
                  className="
                    rounded-lg
                    bg-linear-to-r
                    from-primary
                    to-accent-pink
                    px-4
                    py-2
                    text-sm
                    font-body
                    font-semibold
                    text-white
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:shadow-lg
                    hover:shadow-primary/25
                  "
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ==================================================
          MOBILE DRAWER
      ================================================== */}
      {token && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setDrawerOpen(false)}
            className={`
              fixed
              inset-0
              z-40
              bg-ink/60
              transition-opacity
              duration-300
              md:hidden
              ${
                drawerOpen
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
              }
            `}
          />

          {/* Drawer */}
          <div
            role="dialog"
            aria-modal="true"
            className={`
              fixed
              right-0
              top-0
              z-50
              flex
              h-full
              w-72
              flex-col
              border-l
              border-border
              bg-white
              shadow-2xl
              transition-transform
              duration-300
              ease-in-out
              md:hidden
              ${
                drawerOpen
                  ? "translate-x-0"
                  : "translate-x-full"
              }
            `}
          >
            {/* Drawer Header */}
            <div
              className="
                flex
                h-16
                shrink-0
                items-center
                justify-between
                border-b
                border-border
                bg-white
                px-4
              "
            >
              <div className="flex items-center gap-2.5">
                <Avatar
                  src={user?.profileImage}
                  name={user?.firstName}
                  size="sm"
                />

                <span className="text-sm font-body font-semibold text-ink">
                  {user?.firstName} {user?.lastName}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  text-ink
                  transition
                  hover:bg-background
                "
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer Content */}
            <div
              className="
                flex-1
                space-y-1
                overflow-y-auto
                bg-white
                px-4
                py-3
              "
            >
              {/* Profile */}
              <Link
                to="/profile"
                onClick={() => setDrawerOpen(false)}
                className="
                  block
                  rounded-lg
                  px-2
                  py-2.5
                  text-sm
                  text-ink
                  transition-all
                  duration-150
                  hover:bg-background
                  hover:pl-4
                "
              >
                Profile
              </Link>

              {/* Dashboard */}
              <Link
                to="/dashboard"
                onClick={() => setDrawerOpen(false)}
                className="
                  block
                  rounded-lg
                  px-2
                  py-2.5
                  text-sm
                  text-ink
                  transition-all
                  duration-150
                  hover:bg-background
                  hover:pl-4
                "
              >
                Dashboard
              </Link>

              <div className="my-2 border-t border-border" />

              {/* Navigation */}
              {allLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setDrawerOpen(false)}
                  className="
                    block
                    rounded-lg
                    px-2
                    py-2.5
                    text-sm
                    text-ink
                    transition-all
                    duration-150
                    hover:bg-background
                    hover:pl-4
                  "
                >
                  {link.label}
                </Link>
              ))}

              <div className="my-2 border-t border-border" />

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="
                  w-full
                  rounded-lg
                  px-2
                  py-2.5
                  text-left
                  text-sm
                  text-error
                  transition-all
                  duration-150
                  hover:bg-error/5
                  hover:pl-4
                "
              >
                Log out
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Navbar;