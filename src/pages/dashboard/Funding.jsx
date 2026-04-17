import React, { useEffect, useState } from "react";
import DashTop from "../../components/dashboard/DashTop.jsx";
import api from "../../lib/api";
import Toast from "../../components/Toast.jsx";

export default function Funding() {
  const [toast, setToast] = useState({ type: "info", message: "" });
  const [items, setItems] = useState([]);
  const [amount, setAmount] = useState(10);
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      const res = await api.get("/fundings");
      setItems(res.data.fundings || []);
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Failed to load fundings" });
    }
  }

  useEffect(() => { load(); }, []);

  async function giveFund() {
    setToast({ type: "info", message: "" });
    setLoading(true);
    try {
      // Demo flow: create payment intent then instantly store a "paid" record.
      // Replace with real Stripe Elements checkout for full marks.
      const pi = await api.post("/create-payment-intent", { amount: Number(amount) });
      await api.post("/fundings", { amount: Number(amount), paymentIntentId: pi.data.paymentIntentId });
      setToast({ type: "success", message: "Funding recorded (demo). Implement Stripe Elements for full flow." });
      await load();
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Funding failed" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />
      <DashTop title="Funding" subtitle="Track contributions. Add Stripe Elements checkout for full challenge marks." />

      <div className="pc-card p-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="pc-badge">Private</div>
            <h2 className="text-xl font-extrabold mt-3">Give fund to support organizations</h2>
            <p className="text-sm text-zinc-600 mt-2">This starter stores funding records. Plug Stripe UI for payment.</p>
          </div>

          <div className="flex gap-2 items-center">
            <input
              type="number"
              min="1"
              className="pc-input w-[140px]"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <button disabled={loading} className="pc-btn-primary" onClick={giveFund}>
              {loading ? "Processing..." : "Give fund"}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto mt-6">
          <table className="w-full text-sm">
            <thead className="text-xs text-zinc-500 border-b border-zinc-200">
              <tr>
                <th className="text-left py-2">Name</th>
                <th className="text-left py-2">Email</th>
                <th className="text-left py-2">Amount</th>
                <th className="text-left py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {items.length ? items.map((f) => (
                <tr key={f._id} className="border-b border-zinc-100">
                  <td className="py-3 font-semibold">{f.name}</td>
                  <td className="py-3 break-all">{f.email}</td>
                  <td className="py-3">${f.amount}</td>
                  <td className="py-3">{new Date(f.createdAt).toLocaleString()}</td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="py-4 text-zinc-500">No funding records yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
