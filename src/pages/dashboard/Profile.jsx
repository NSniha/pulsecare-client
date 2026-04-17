import React, { useEffect, useState } from "react";
import DashTop from "../../components/dashboard/DashTop.jsx";
import { useAuth } from "../../providers/AuthProvider.jsx";
import api from "../../lib/api";
import Toast from "../../components/Toast.jsx";

export default function Profile() {
  const { user, refresh } = useAuth();
  const [editable, setEditable] = useState(false);
  const [form, setForm] = useState({
    name: "",
    avatar: "",
    bloodGroup: "",
    district: "",
    upazila: ""
  });
  const [toast, setToast] = useState({ type: "info", message: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm({
      name: user.name || "",
      avatar: user.avatar || "",
      bloodGroup: user.bloodGroup || "",
      district: user.district || "",
      upazila: user.upazila || ""
    });
  }, [user]);

  async function save() {
    setToast({ type: "info", message: "" });
    setSaving(true);
    try {
      await api.patch("/users/me", form);
      await refresh();
      setEditable(false);
      setToast({ type: "success", message: "Profile updated successfully." });
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Failed to update profile" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />
      <DashTop title="Profile" subtitle="View and update your profile information." />

      <div className="pc-card p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="pc-badge">Account</div>
            <h2 className="text-xl font-extrabold mt-3">Your details</h2>
            <p className="text-sm text-zinc-600 mt-2">Email is locked and cannot be edited.</p>
          </div>
          {!editable ? (
            <button className="pc-btn-primary" onClick={() => setEditable(true)}>Edit</button>
          ) : (
            <button className="pc-btn-ghost" onClick={() => setEditable(false)}>Cancel</button>
          )}
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <Field label="Email (read only)">
            <input className="pc-input mt-1" value={user?.email || ""} readOnly />
          </Field>

          <Field label="Role">
            <input className="pc-input mt-1 capitalize" value={user?.role || ""} readOnly />
          </Field>

          <Field label="Avatar URL">
            <input
              className="pc-input mt-1"
              value={form.avatar}
              readOnly={!editable}
              onChange={(e) => setForm(s => ({ ...s, avatar: e.target.value }))}
            />
          </Field>

          <Field label="Name">
            <input
              className="pc-input mt-1"
              value={form.name}
              readOnly={!editable}
              onChange={(e) => setForm(s => ({ ...s, name: e.target.value }))}
            />
          </Field>

          <Field label="Blood Group">
            <input
              className="pc-input mt-1"
              value={form.bloodGroup}
              readOnly={!editable}
              onChange={(e) => setForm(s => ({ ...s, bloodGroup: e.target.value }))}
            />
          </Field>

          <Field label="District">
            <input
              className="pc-input mt-1"
              value={form.district}
              readOnly={!editable}
              onChange={(e) => setForm(s => ({ ...s, district: e.target.value }))}
            />
          </Field>

          <Field label="Upazila">
            <input
              className="pc-input mt-1"
              value={form.upazila}
              readOnly={!editable}
              onChange={(e) => setForm(s => ({ ...s, upazila: e.target.value }))}
            />
          </Field>
        </div>

        {editable ? (
          <div className="mt-6">
            <button disabled={saving} className="pc-btn-primary w-full" onClick={save}>
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        ) : null}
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
