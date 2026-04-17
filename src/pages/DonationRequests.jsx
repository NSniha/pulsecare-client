import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../lib/api";
import { formatDate } from "../lib/format";
import Toast from "../components/Toast.jsx";

export default function DonationRequests() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ type: "info", message: "" });

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.get("/requests/pending");
        if (mounted) setItems(res.data.requests || []);
      } catch (e) {
        setToast({ type: "error", message: e?.response?.data?.message || "Failed to load requests" });
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="container-pc py-10">
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />
      <div className="pc-card p-6">
        <div className="pc-badge">Public</div>
        <h1 className="text-2xl font-extrabold mt-3">Pending donation requests</h1>
        <p className="text-sm text-zinc-600 mt-2">View all pending requests. Click to see details (login required).</p>
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="text-sm text-zinc-500">Loading...</div>
        ) : items.length ? (
          <div className="grid md:grid-cols-2 gap-4">
            {items.map((r) => (
              <div key={r._id} className="pc-card p-5 h-full">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-bold text-lg">{r.recipientName}</div>
                    <div className="text-sm text-zinc-600 mt-1">
                      {r.recipientDistrict} • {r.recipientUpazila}
                    </div>
                    <div className="text-xs text-zinc-500 mt-2">
                      {formatDate(r.donationDate)} • {r.donationTime}
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-pulse-700 text-white text-xs font-extrabold">{r.bloodGroup}</div>
                </div>
                <div className="mt-4">
                  <Link to={`/requests/${r._id}`} className="pc-btn-primary w-full text-center">View details</Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-sm text-zinc-500">No pending requests right now.</div>
        )}
      </div>
    </div>
  );
}
