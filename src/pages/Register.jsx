import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Toast from "../components/Toast.jsx";
import { useAuth } from "../providers/AuthProvider.jsx";
import bd from "../data/bd-geocode.sample.json";

const BLOODS = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];

export default function Register() {
  const { register: doRegister } = useAuth();
  const nav = useNavigate();
  const { register, watch, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [toast, setToast] = useState({ type: "info", message: "" });

  const district = watch("district");
  const districts = bd.districts || [];
  const upazilas = useMemo(() => {
    const d = districts.find((x) => x.name === district);
    return d?.upazilas || [];
  }, [district, districts]);

  async function onSubmit(data) {
    setToast({ type: "info", message: "" });
    if (data.password !== data.confirm_password) {
      setToast({ type: "error", message: "Passwords do not match" });
      return;
    }
    try {
      // Note: avatar upload via imgbb is optional; this starter uses URL input for speed.
      // You can replace with imgbb upload easily using VITE_IMGBB_KEY.
      await doRegister({
        email: data.email,
        name: data.name,
        avatar: data.avatar,
        bloodGroup: data.bloodGroup,
        district: data.district,
        upazila: data.upazila,
        password: data.password,
      });
      nav("/dashboard", { replace: true });
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Registration failed" });
    }
  }

  return (
    <div className="container-pc py-12">
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />
      <div className="max-w-2xl mx-auto pc-card p-6">
        <div className="pc-badge">Join PulseCare</div>
        <h1 className="text-2xl font-extrabold mt-3">Create your donor account</h1>
        <p className="text-sm text-zinc-600 mt-2">Default role: <span className="font-semibold">donor</span>. You can be upgraded by admin later.</p>

        <form className="mt-6 grid md:grid-cols-2 gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="md:col-span-2">
            <label className="text-xs font-bold text-zinc-700">Avatar URL</label>
            <input className="pc-input mt-1" placeholder="https://..."
              {...register("avatar", { required: "Avatar URL is required" })} />
            {errors.avatar ? <p className="text-xs text-rose-600 mt-1">{errors.avatar.message}</p> : null}
            <p className="text-xs text-zinc-500 mt-1">Starter uses URL input. Replace with imgbb upload for full requirement.</p>
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700">Name</label>
            <input className="pc-input mt-1" placeholder="Your full name"
              {...register("name", { required: "Name is required" })} />
            {errors.name ? <p className="text-xs text-rose-600 mt-1">{errors.name.message}</p> : null}
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700">Email</label>
            <input className="pc-input mt-1" placeholder="you@example.com"
              {...register("email", { required: "Email is required" })} />
            {errors.email ? <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p> : null}
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700">Blood Group</label>
            <select className="pc-select mt-1" {...register("bloodGroup", { required: "Blood group is required" })}>
              <option value="">Select</option>
              {BLOODS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            {errors.bloodGroup ? <p className="text-xs text-rose-600 mt-1">{errors.bloodGroup.message}</p> : null}
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700">District</label>
            <select className="pc-select mt-1" {...register("district", { required: "District is required" })}>
              <option value="">Select</option>
              {districts.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
            {errors.district ? <p className="text-xs text-rose-600 mt-1">{errors.district.message}</p> : null}
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700">Upazila</label>
            <select className="pc-select mt-1" {...register("upazila", { required: "Upazila is required" })}>
              <option value="">Select</option>
              {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
            {errors.upazila ? <p className="text-xs text-rose-600 mt-1">{errors.upazila.message}</p> : null}
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700">Password</label>
            <input type="password" className="pc-input mt-1" placeholder="••••••••"
              {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 chars" } })} />
            {errors.password ? <p className="text-xs text-rose-600 mt-1">{errors.password.message}</p> : null}
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-700">Confirm Password</label>
            <input type="password" className="pc-input mt-1" placeholder="••••••••"
              {...register("confirm_password", { required: "Confirm password is required" })} />
            {errors.confirm_password ? <p className="text-xs text-rose-600 mt-1">{errors.confirm_password.message}</p> : null}
          </div>

          <div className="md:col-span-2">
            <button disabled={isSubmitting} className="pc-btn-primary w-full" type="submit">
              {isSubmitting ? "Creating..." : "Create account"}
            </button>
            <p className="text-sm text-zinc-600 mt-3 text-center">
              Already have an account? <Link to="/login" className="pc-link">Login</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
