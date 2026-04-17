import React, { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { HeartPulse, LayoutDashboard, User, Droplet, Users, Wallet } from "lucide-react";
import { useAuth } from "../../providers/AuthProvider";

function Item({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition " +
        (isActive ? "bg-pulse-50 text-pulse-800 border border-pulse-200" : "text-zinc-700 hover:bg-zinc-100 border border-transparent")
      }
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}

export default function Sidebar() {
  const { user } = useAuth();

  const links = useMemo(() => {
    const common = [
      { to: "/dashboard", label: "Overview", icon: <LayoutDashboard size={18} /> },
      { to: "/dashboard/profile", label: "Profile", icon: <User size={18} /> },
      { to: "/dashboard/funding", label: "Funding", icon: <Wallet size={18} /> },
    ];

    if (user?.role === "donor") {
      common.splice(2, 0,
        { to: "/dashboard/create-donation-request", label: "Create Request", icon: <Droplet size={18} /> },
        { to: "/dashboard/my-donation-requests", label: "My Requests", icon: <Droplet size={18} /> }
      );
    }

    if (user?.role === "admin") {
      common.splice(2, 0,
        { to: "/dashboard/all-users", label: "All Users", icon: <Users size={18} /> },
        { to: "/dashboard/all-blood-donation-request", label: "All Requests", icon: <Droplet size={18} /> }
      );
    }

    if (user?.role === "volunteer") {
      common.splice(2, 0,
        { to: "/dashboard/all-blood-donation-request", label: "All Requests", icon: <Droplet size={18} /> }
      );
    }

    return common;
  }, [user?.role]);

  return (
    <aside className="pc-card p-3 md:p-4">
      <div className="flex items-center gap-2 px-2 pb-3 border-b border-zinc-200">
        <span className="w-9 h-9 rounded-xl bg-pulse-700 text-white grid place-items-center">
          <HeartPulse size={18} />
        </span>
        <div className="leading-tight">
          <div className="font-extrabold">PulseCare</div>
          <div className="text-[11px] text-zinc-500 -mt-0.5 capitalize">{user?.role || "user"} portal</div>
        </div>
      </div>

      <nav className="mt-3 space-y-1">
        {links.map((l) => <Item key={l.to} to={l.to} icon={l.icon} label={l.label} />)}
      </nav>
    </aside>
  );
}
