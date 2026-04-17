import React, { useEffect, useMemo, useState } from "react";
import DashTop from "../../components/dashboard/DashTop.jsx";
import api from "../../lib/api";
import Toast from "../../components/Toast.jsx";
import { formatDate } from "../../lib/format";

const STATUSES = ["all", "pending", "inprogress", "done", "canceled"];

export default function MyRequests() {
  const [toast, setToast] = useState({ type: "info", message: "" });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const limit = 8;

  const query = useMemo(() => ({ status: status === "all" ? "" : status, page, limit }), [status, page]);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get("/requests/my", { params: query });
      setItems(res.data.requests || []);
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Failed to load requests" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [status, page]);

  async function remove(id) {
    const ok = confirm("Delete this donation request?");
    if (!ok) return;
    try {
      await api.delete(`/requests/${id}`);
      setToast({ type: "success", message: "Request deleted." });
      await load();
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Delete failed" });
    }
  }

  async function mark(id, nextStatus) {
    try {
      await api.patch(`/requests/${id}/status`, { status: nextStatus });
      setToast({ type: "success", message: `Status updated to ${nextStatus}.` });
      await load();
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Status update failed" });
    }
  }

  return (
    <>
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />
      <DashTop title="My Donation Requests" subtitle="Manage your own donation requests with filters and pagination." />

      <div className="pc-card p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="pc-badge">Table</div>
            <h2 className="text-xl font-extrabold mt-3">All your requests</h2>
            <p className="text-sm text-zinc-600 mt-2">Filter by status and paginate for clean review.</p>
          </div>

          <div className="flex items-center gap-2">
            <select className="pc-select" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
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
                <th className="text-left py-2">Donor</th>
                <th className="text-right py-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr><td className="py-4 text-zinc-500" colSpan={8}>Loading...</td></tr>
              ) : items.length ? (
                items.map((r) => {
                  const showDoneCancel = r.status === "inprogress";
                  return (
                    <tr key={r._id} className="border-b border-zinc-100">
                      <td className="py-3 font-semibold">{r.recipientName}</td>
                      <td className="py-3">{r.recipientDistrict} • {r.recipientUpazila}</td>
                      <td className="py-3">{formatDate(r.donationDate)}</td>
                      <td className="py-3">{r.donationTime}</td>
                      <td className="py-3">
                        <span className="px-2 py-1 rounded-full bg-pulse-700 text-white text-xs font-extrabold">{r.bloodGroup}</span>
                      </td>
                      <td className="py-3 capitalize">{r.status}</td>
                      <td className="py-3 text-xs text-zinc-600">
                        {r.status === "inprogress" ? `${r.donorName} • ${r.donorEmail}` : "-"}
                      </td>
                      <td className="py-3">
                        <div className="flex justify-end gap-2">
                          {showDoneCancel ? (
                            <>
                              <button className="pc-btn-ghost" onClick={() => mark(r._id, "done")}>Done</button>
                              <button className="pc-btn-ghost" onClick={() => mark(r._id, "canceled")}>Cancel</button>
                            </>
                          ) : null}
                          <button className="pc-btn-ghost" onClick={() => remove(r._id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr><td className="py-4 text-zinc-500" colSpan={8}>No requests found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button className="pc-btn-ghost" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
            Prev
          </button>
          <div className="text-sm text-zinc-600">Page <span className="font-semibold">{page}</span></div>
          <button className="pc-btn-ghost" onClick={() => setPage(p => p + 1)} disabled={items.length < limit}>
            Next
          </button>
        </div>
      </div>
    </>
  );
}
