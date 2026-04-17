import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HeartPulse, LayoutDashboard, LogOut } from "lucide-react";
import { useAuth } from "../providers/AuthProvider";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        "text-sm font-semibold px-3 py-2 rounded-xl " +
        (isActive ? "bg-pulse-50 text-pulse-800" : "text-zinc-700 hover:bg-zinc-100")
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-zinc-200">
      <div className="container-pc h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-pulse-700 text-white grid place-items-center">
            <HeartPulse size={18} />
          </span>
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight">PulseCare</div>
            <div className="text-[11px] text-zinc-500 -mt-0.5">Blood Donation Network</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <NavItem to="/donation-requests">Donation Requests</NavItem>
          <NavItem to="/search">Search Donors</NavItem>
          {user ? (
            <>
              <NavItem to="/dashboard">Dashboard</NavItem>
              <NavItem to="/dashboard/funding">Funding</NavItem>
            </>
          ) : null}
        </nav>

        <div className="flex items-center gap-2">
          {!user ? (
            <>
              <Link className="pc-btn-ghost hidden sm:inline-flex" to="/login">Login</Link>
              <Link className="pc-btn-primary" to="/register">Join as Donor</Link>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate("/dashboard")}
                className="pc-btn-ghost hidden sm:inline-flex"
                title="Dashboard"
              >
                <LayoutDashboard size={16} /> <span className="ml-2">Dashboard</span>
              </button>
              <button
                onClick={() => { logout(); navigate("/"); }}
                className="pc-btn-primary"
                title="Logout"
              >
                <LogOut size={16} /> <span className="ml-2">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
