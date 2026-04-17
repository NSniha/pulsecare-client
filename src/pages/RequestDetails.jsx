import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../lib/api";
import { useAuth } from "../providers/AuthProvider";
import Toast from "../components/Toast.jsx";
import { formatDate } from "../lib/format";

export default function RequestDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [req, setReq] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState({ type: "info", message: "" });

  async function load() {
    setLoading(true);
    try {
      const res = await api.get(`/requests/${id}`);
      setReq(res.data.request);
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Failed to load request" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [id]);

  async function confirmDonate() {
    try {
      await api.post(`/requests/${id}/donate`, {});
      setToast({ type: "success", message: "Donation confirmed! Status changed to inprogress." });
      setOpen(false);
      await load();
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Failed to confirm donation" });
    }
  }

  if (loading) return <div className="container-pc py-12">Loading...</div>;

  if (!req) return <div className="container-pc py-12">Request not found.</div>;

  const canDonate = req.status === "pending";

  return (
    <div className="container-pc py-10">
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />

      <div className="pc-card p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="pc-badge">Request Details</div>
            <h1 className="text-2xl font-extrabold mt-3">{req.recipientName}</h1>
            <p className="text-sm text-zinc-600 mt-2">{req.recipientDistrict} • {req.recipientUpazila}</p>
          </div>
          <div className="px-3 py-1 rounded-full bg-pulse-700 text-white text-xs font-extrabold">{req.bloodGroup}</div>
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <Info label="Hospital" value={req.hospitalName} />
          <Info label="Address" value={req.addressLine} />
          <Info label="Donation Date" value={formatDate(req.donationDate)} />
          <Info label="Donation Time" value={req.donationTime} />
          <Info label="Status" value={req.status} />
          {req.status === "inprogress" ? <Info label="Donor (Assigned)" value={`${req.donorName} • ${req.donorEmail}`} /> : null}
        </div>

        <div className="mt-5 pc-card p-5 bg-zinc-50 border-zinc-200">
          <div className="text-xs font-bold text-zinc-700">Request Message</div>
          <p className="text-sm text-zinc-700 mt-2 whitespace-pre-wrap">{req.requestMessage}</p>
        </div>

        <div className="mt-6">
          <button
            disabled={!canDonate}
            onClick={() => setOpen(true)}
            className={"w-full pc-btn-primary " + (!canDonate ? "opacity-50 cursor-not-allowed" : "")}
          >
            Donate
          </button>
          {!canDonate ? <p className="text-xs text-zinc-500 mt-2">Donation is not available for this status.</p> : null}
        </div>
      </div>

      {/* Modal */}
      {open ? (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999] grid place-items-center p-4">
          <div className="pc-card p-6 w-full max-w-md">
            <div className="font-extrabold text-lg">Confirm Donation</div>
            <p className="text-sm text-zinc-600 mt-2">This will assign you as the donor and change status to <b>inprogress</b>.</p>

            <div className="mt-5 grid gap-3">
              <div>
                <label className="text-xs font-bold text-zinc-700">Donor Name</label>
                <input className="pc-input mt-1" value={user?.name || ""} readOnly />
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-700">Donor Email</label>
                <input className="pc-input mt-1" value={user?.email || ""} readOnly />
              </div>
              <div className="flex gap-2 mt-2">
                <button className="pc-btn-ghost w-full" onClick={() => setOpen(false)}>Cancel</button>
                <button className="pc-btn-primary w-full" onClick={confirmDonate}>Confirm</button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="pc-card p-4">
      <div className="text-xs text-zinc-500">{label}</div>
      <div className="text-sm font-semibold text-zinc-900 mt-1">{value || "-"}</div>
    </div>
  );
}
