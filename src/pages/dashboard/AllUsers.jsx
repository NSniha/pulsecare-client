import React, { useEffect, useState } from "react";
import DashTop from "../../components/dashboard/DashTop.jsx";
import api from "../../lib/api";
import Toast from "../../components/Toast.jsx";

const STATUSES = ["all", "active", "blocked"];

export default function AllUsers() {
  const [toast, setToast] = useState({ type: "info", message: "" });
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get("/users", { params: { status: status === "all" ? "" : status } });
      setItems(res.data.users || []);
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Failed to load users" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [status]);

  async function setUserStatus(id, next) {
    try {
      await api.patch(`/users/${id}/status`, { status: next });
      setToast({ type: "success", message: `User status updated to ${next}.` });
      await load();
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Update failed" });
    }
  }

  async function setRole(id, role) {
    try {
      await api.patch(`/users/${id}/role`, { role });
      setToast({ type: "success", message: `Role updated to ${role}.` });
      await load();
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Update failed" });
    }
  }

  return (
    <>
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />
      <DashTop title="All Users" subtitle="Admin-only user management: block/unblock and role promotion." />

      <div className="pc-card p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="pc-badge">Users</div>
            <h2 className="text-xl font-extrabold mt-3">Manage users</h2>
            <p className="text-sm text-zinc-600 mt-2">Tip: keep actions tidy—use a dropdown in your final version.</p>
          </div>
          <select className="pc-select" value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto mt-5">
          <table className="w-full text-sm">
            <thead className="text-xs text-zinc-500 border-b border-zinc-200">
              <tr>
                <th className="text-left py-2">User</th>
                <th className="text-left py-2">Email</th>
                <th className="text-left py-2">Role</th>
                <th className="text-left py-2">Status</th>
                <th className="text-right py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="py-4 text-zinc-500">Loading...</td></tr>
              ) : items.length ? (
                items.map((u) => (
                  <tr key={u._id} className="border-b border-zinc-100">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-2xl object-cover border border-zinc-200" />
                        <div>
                          <div className="font-semibold">{u.name}</div>
                          <div className="text-xs text-zinc-500">{u.district} • {u.upazila}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 break-all">{u.email}</td>
                    <td className="py-3 capitalize">{u.role}</td>
                    <td className="py-3 capitalize">{u.status}</td>
                    <td className="py-3">
                      <div className="flex justify-end gap-2 flex-wrap">
                        {u.status === "active" ? (
                          <button className="pc-btn-ghost" onClick={() => setUserStatus(u._id, "blocked")}>Block</button>
                        ) : (
                          <button className="pc-btn-ghost" onClick={() => setUserStatus(u._id, "active")}>Unblock</button>
                        )}
                        <button className="pc-btn-ghost" onClick={() => setRole(u._id, "volunteer")}>Make Volunteer</button>
                        <button className="pc-btn-primary" onClick={() => setRole(u._id, "admin")}>Make Admin</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={5} className="py-4 text-zinc-500">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
