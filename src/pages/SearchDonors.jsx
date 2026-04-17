import React, { useMemo, useState } from "react";
import bd from "../data/bd-geocode.sample.json";
import api from "../lib/api";
import Toast from "../components/Toast.jsx";

const BLOODS = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];

export default function SearchDonors() {
  const [form, setForm] = useState({ bloodGroup: "", district: "", upazila: "" });
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ type: "info", message: "" });

  const districts = bd.districts || [];
  const upazilas = useMemo(() => {
    const d = districts.find((x) => x.name === form.district);
    return d?.upazilas || [];
  }, [form.district, districts]);

  async function handleSearch(e) {
    e.preventDefault();
    setToast({ type: "info", message: "" });
    setLoading(true);
    setDonors([]);
    try {
      const res = await api.get("/donors", { params: form });
      setDonors(res.data.donors || []);
      if (!res.data.donors?.length) setToast({ type: "warn", message: "No donors found for this filter." });
    } catch (err) {
      setToast({ type: "error", message: err?.response?.data?.message || "Search failed" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-pc py-10">
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />

      <div className="pc-card p-6">
        <div className="pc-badge">Search</div>
        <h1 className="text-2xl font-extrabold mt-3">Find donors near you</h1>
        <p className="text-sm text-zinc-600 mt-2">Select blood group and location. Results will appear below.</p>

        <form onSubmit={handleSearch} className="mt-6 grid md:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-bold text-zinc-700">Blood Group</label>
            <select className="pc-select mt-1" value={form.bloodGroup} onChange={(e) => setForm(s => ({ ...s, bloodGroup: e.target.value }))}>
              <option value="">Select</option>
              {BLOODS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-zinc-700">District</label>
            <select className="pc-select mt-1" value={form.district} onChange={(e) => setForm(s => ({ ...s, district: e.target.value, upazila: "" }))}>
              <option value="">Select</option>
              {districts.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-zinc-700">Upazila</label>
            <select className="pc-select mt-1" value={form.upazila} onChange={(e) => setForm(s => ({ ...s, upazila: e.target.value }))}>
              <option value="">Select</option>
              {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <button className="pc-btn-primary w-full" type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </form>
      </div>

      <div className="mt-6">
        {donors.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {donors.map((d) => (
              <div key={d._id} className="pc-card p-5 h-full">
                <div className="flex items-center gap-3">
                  <img src={d.avatar} alt={d.name} className="w-12 h-12 rounded-2xl object-cover border border-zinc-200" />
                  <div>
                    <div className="font-bold">{d.name}</div>
                    <div className="text-xs text-zinc-600">{d.district} • {d.upazila}</div>
                  </div>
                  <div className="ml-auto px-3 py-1 rounded-full bg-pulse-700 text-white text-xs font-extrabold">
                    {d.bloodGroup}
                  </div>
                </div>
                <div className="mt-4 text-sm text-zinc-700">
                  <div className="text-xs text-zinc-500">Email</div>
                  <div className="font-semibold break-all">{d.email}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-sm text-zinc-500 mt-6">No results yet. Use the search form above.</div>
        )}
      </div>
    </div>
  );
}
