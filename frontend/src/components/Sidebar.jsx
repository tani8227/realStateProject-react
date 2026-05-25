import React from "react";

import {
  LayoutDashboard,
  Building2,
  BadgeDollarSign,
  Megaphone,
  Users,
  BriefcaseBusiness,
  Gem,
  CircleHelp,
  UserCircle2,
  LogOut,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      icon: LayoutDashboard,
      name: "Dashboard",
      path: "/agent/dashboard",
    },

    {
      icon: Building2,
      name: "My Properties",
      path: "/agent/my-properties",
    },

    {
      icon: BadgeDollarSign,
      name: "CRM",
      path: "/agent/crm",
    },

    {
      icon: Megaphone,
      name: "Marketing",
      path: "/agent/marketing",
    },

    {
      icon: Users,
      name: "Staff Management",
      path: "/agent/staff-management",
    },

    {
      icon: BriefcaseBusiness,
      name: "Facility Management",
      path: "/agent/facility-management",
    },

    {
      icon: Gem,
      name: "Subscription",
      path: "/agent/subscription",
    },

    {
      icon: CircleHelp,
      name: "Support",
      path: "/agent/support",
    },

    {
      icon: UserCircle2,
      name: "Account",
      path: "/agent/account",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/sign-in");
  };

  return (
    <div
      className="
        w-[260px]
        min-h-screen
        bg-[#F8F8F8]
        rounded-r-[32px]
        px-5
        py-6
        flex
        flex-col
        border-r
        border-gray-100
      "
    >
      {/* LOGO */}

      <div className="mb-10">
        <h1
          className="
            text-[24px]
            font-semibold
            text-[#1A1A1A]
          "
        >
          Real Estate
        </h1>
      </div>

      {/* MENU */}

      <div className="flex flex-col gap-2">
        {menuItems.map(
          (item, index) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={index}
                to={item.path}
                className={({
                  isActive,
                }) =>
                  `
                  w-full
                  h-[48px]
                  flex
                  items-center
                  gap-3
                  px-4
                  rounded-[14px]
                  text-[14px]
                  font-medium
                  transition-all
                  duration-300

                  ${isActive
                    ? `
                        bg-[#F1EBFF]
                        text-[#8B5CF6]
                        border
                        border-[#8B5CF6]
                      `
                    : `
                        text-[#7A7A7A]
                        hover:bg-white
                      `
                  }
                `
                }
              >
                <Icon size={18} />

                {item.name}
              </NavLink>
            );
          }
        )}
      </div>

      {/* LOGOUT */}

      <button
        onClick={handleLogout}
        className="
          mt-auto
          flex
          items-center
          gap-3
          text-[#FF4D4F]
          text-[14px]
          font-medium
          px-3
        "
      >
        <LogOut size={18} />

        Log out
      </button>
    </div>
  );
};

export default Sidebar;