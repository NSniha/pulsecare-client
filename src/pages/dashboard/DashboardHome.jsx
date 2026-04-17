import React, { useEffect, useMemo, useState } from "react";
import DashTop from "../../components/dashboard/DashTop.jsx";
import { useAuth } from "../../providers/AuthProvider.jsx";
import api from "../../lib/api";
import { formatDate } from "../../lib/format";
import Toast from "../../components/Toast.jsx";
import { Users, Droplet, Wallet } from "lucide-react";

function Stat({ icon, title, value }) {
  return (
    <div className="pc-card p-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-pulse-50 border border-pulse-200 text-pulse-800 grid place-items-center">
          {icon}
        </div>
        <div>
          <div className="text-xs text-zinc-500">{title}</div>
          <div className="text-2xl font-extrabold">{value}</div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardHome() {
  const { user } = useAuth();
  const [toast, setToast] = useState({ type: "info", message: "" });

  const [stats, setStats] = useState({ totalUsers: 0, totalFunds: 0, totalRequests: 0 });
  const [recent, setRecent] = useState([]);

  const isAdminish = useMemo(() => ["admin", "volunteer"].includes(user?.role), [user?.role]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        if (isAdminish) {
          const res = await api.get("/stats");
          if (mounted) setStats(res.data);
        }
        if (user?.role === "donor") {
          const res = await api.get("/requests/my", { params: { limit: 3 } });
          if (mounted) setRecent(res.data.requests || []);
        }
      } catch (e) {
        setToast({ type: "error", message: e?.response?.data?.message || "Failed to load dashboard data" });
      }
    })();
    return () => { mounted = false; };
  }, [user?.role, isAdminish]);

  return (
    <>
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />
      <DashTop title="Overview" subtitle={`Welcome, ${user?.name || "User"} — your role is ${user?.role}.`} />

      {isAdminish ? (
        <div className="grid md:grid-cols-3 gap-4">
          <Stat icon={<Users size={18} />} title="Total Users" value={stats.totalUsers} />
          <Stat icon={<Wallet size={18} />} title="Total Funding" value={stats.totalFunds} />
          <Stat icon={<Droplet size={18} />} title="Total Requests" value={stats.totalRequests} />
        </div>
      ) : null}

      {user?.role === "donor" && recent?.length ? (
        <div className="pc-card p-6">
          <div className="flex items-end justify-between">
            <div>
              <div className="pc-badge">Recent</div>
              <h2 className="text-xl font-extrabold mt-3">Your latest 3 donation requests</h2>
              <p className="text-sm text-zinc-600 mt-2">Quick overview of your most recent requests.</p>
            </div>
          </div>

          <div className="overflow-x-auto mt-5">
            <table className="w-full text-sm">
              <thead className="text-xs text-zinc-500 border-b border-zinc-200">
                <tr>
                  <th className="text-left py-2">Recipient</th>
                  <th className="text-left py-2">Location</th>
                  <th className="text-left py-2">Date</th>
                  <th className="text-left py-2">Time</th>
                  <th className="text-left py-2">Blood</th>
                  <th className="text-left py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((r) => (
                  <tr key={r._id} className="border-b border-zinc-100">
                    <td className="py-3 font-semibold">{r.recipientName}</td>
                    <td className="py-3">{r.recipientDistrict} • {r.recipientUpazila}</td>
                    <td className="py-3">{formatDate(r.donationDate)}</td>
                    <td className="py-3">{r.donationTime}</td>
                    <td className="py-3">
                      <span className="px-2 py-1 rounded-full bg-pulse-700 text-white text-xs font-extrabold">
                        {r.bloodGroup}
                      </span>
                    </td>
                    <td className="py-3 capitalize">{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {user?.role === "donor" && !recent?.length ? (
        <div className="pc-card p-6">
          <div className="pc-badge">Getting started</div>
          <h2 className="text-xl font-extrabold mt-3">No requests yet</h2>
          <p className="text-sm text-zinc-600 mt-2">Create your first donation request from the sidebar.</p>
        </div>
      ) : null}
    </>
  );
}
