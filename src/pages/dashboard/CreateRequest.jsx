import React, { useMemo, useState } from "react";
import DashTop from "../../components/dashboard/DashTop.jsx";
import { useAuth } from "../../providers/AuthProvider.jsx";
import api from "../../lib/api";
import Toast from "../../components/Toast.jsx";
import bd from "../../data/bd-geocode.sample.json";

const BLOODS = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];

export default function CreateRequest() {
  const { user } = useAuth();
  const [toast, setToast] = useState({ type: "info", message: "" });
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    recipientName: "",
    recipientDistrict: "",
    recipientUpazila: "",
    hospitalName: "",
    addressLine: "",
    bloodGroup: "",
    donationDate: "",
    donationTime: "",
    requestMessage: ""
  });

  const districts = bd.districts || [];
  const upazilas = useMemo(() => {
    const d = districts.find((x) => x.name === form.recipientDistrict);
    return d?.upazilas || [];
  }, [form.recipientDistrict, districts]);

  async function submit(e) {
    e.preventDefault();
    setToast({ type: "info", message: "" });
    setSaving(true);
    try {
      const payload = {
        requesterName: user?.name,
        requesterEmail: user?.email,
        ...form
      };
      await api.post("/requests", payload);
      setToast({ type: "success", message: "Donation request created successfully." });
      setForm({
        recipientName: "",
        recipientDistrict: "",
        recipientUpazila: "",
        hospitalName: "",
        addressLine: "",
        bloodGroup: "",
        donationDate: "",
        donationTime: "",
        requestMessage: ""
      });
    } catch (e2) {
      setToast({ type: "error", message: e2?.response?.data?.message || "Failed to create request" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />
      <DashTop title="Create Donation Request" subtitle="Active donors can create new requests. Blocked users are restricted." />

      <div className="pc-card p-6">
        <form onSubmit={submit} className="grid md:grid-cols-2 gap-4">
          <Field label="Requester Name (read only)">
            <input className="pc-input mt-1" value={user?.name || ""} readOnly />
          </Field>
          <Field label="Requester Email (read only)">
            <input className="pc-input mt-1" value={user?.email || ""} readOnly />
          </Field>

          <Field label="Recipient Name">
            <input className="pc-input mt-1" value={form.recipientName} onChange={(e) => setForm(s => ({ ...s, recipientName: e.target.value }))} required />
          </Field>

          <Field label="Blood Group">
            <select className="pc-select mt-1" value={form.bloodGroup} onChange={(e) => setForm(s => ({ ...s, bloodGroup: e.target.value }))} required>
              <option value="">Select</option>
              {BLOODS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </Field>

          <Field label="Recipient District">
            <select className="pc-select mt-1" value={form.recipientDistrict} onChange={(e) => setForm(s => ({ ...s, recipientDistrict: e.target.value, recipientUpazila: "" }))} required>
              <option value="">Select</option>
              {districts.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </Field>

          <Field label="Recipient Upazila">
            <select className="pc-select mt-1" value={form.recipientUpazila} onChange={(e) => setForm(s => ({ ...s, recipientUpazila: e.target.value }))} required>
              <option value="">Select</option>
              {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </Field>

          <Field label="Hospital Name">
            <input className="pc-input mt-1" value={form.hospitalName} onChange={(e) => setForm(s => ({ ...s, hospitalName: e.target.value }))} required />
          </Field>

          <Field label="Full Address Line">
            <input className="pc-input mt-1" value={form.addressLine} onChange={(e) => setForm(s => ({ ...s, addressLine: e.target.value }))} required />
          </Field>

          <Field label="Donation Date">
            <input type="date" className="pc-input mt-1" value={form.donationDate} onChange={(e) => setForm(s => ({ ...s, donationDate: e.target.value }))} required />
          </Field>

          <Field label="Donation Time">
            <input type="time" className="pc-input mt-1" value={form.donationTime} onChange={(e) => setForm(s => ({ ...s, donationTime: e.target.value }))} required />
          </Field>

          <div className="md:col-span-2">
            <label className="text-xs font-bold text-zinc-700">Request Message</label>
            <textarea className="pc-input mt-1 min-h-[140px]" value={form.requestMessage} onChange={(e) => setForm(s => ({ ...s, requestMessage: e.target.value }))} required />
          </div>

          <div className="md:col-span-2">
            <button disabled={saving} className="pc-btn-primary w-full" type="submit">
              {saving ? "Submitting..." : "Request"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs font-bold text-zinc-700">{label}</label>
      {children}
    </div>
  );
}
