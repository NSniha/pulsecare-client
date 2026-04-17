import React from "react";
import { useAuth } from "../../providers/AuthProvider";

export default function DashTop({ title, subtitle }) {
  const { user } = useAuth();
  return (
    <div className="pc-card p-5 md:p-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <div className="pc-badge">Dashboard</div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-3">{title}</h1>
          <p className="text-sm text-zinc-600 mt-2">
            {subtitle || `Welcome back, ${user?.name || "User"} — keep the community safe.`}
          </p>
        </div>
        <div className="text-sm text-zinc-600">
          <div className="font-semibold text-zinc-900">{user?.name}</div>
          <div className="text-xs">{user?.email}</div>
        </div>
      </div>
    </div>
  );
}
