import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Toast from "../components/Toast.jsx";
import { useAuth } from "../providers/AuthProvider.jsx";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from || "/dashboard";
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [toast, setToast] = useState({ type: "info", message: "" });

  async function onSubmit(data) {
    setToast({ type: "info", message: "" });
    try {
      await login(data.email, data.password);
      nav(from, { replace: true });
    } catch (e) {
      setToast({ type: "error", message: e?.response?.data?.message || "Login failed" });
    }
  }

  return (
    <div className="container-pc py-12">
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ type: "info", message: "" })} />
      <div className="max-w-md mx-auto pc-card p-6">
        <div className="pc-badge">Welcome back</div>
        <h1 className="text-2xl font-extrabold mt-3">Login to PulseCare</h1>
        <p className="text-sm text-zinc-600 mt-2">Access your dashboard and manage donation requests.</p>

        <form className="mt-6 grid gap-3" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="text-xs font-bold text-zinc-700">Email</label>
            <input className="pc-input mt-1" placeholder="you@example.com"
              {...register("email", { required: "Email is required" })} />
            {errors.email ? <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p> : null}
          </div>
          <div>
            <label className="text-xs font-bold text-zinc-700">Password</label>
            <input type="password" className="pc-input mt-1" placeholder="••••••••"
              {...register("password", { required: "Password is required" })} />
            {errors.password ? <p className="text-xs text-rose-600 mt-1">{errors.password.message}</p> : null}
          </div>

          <button disabled={isSubmitting} className="pc-btn-primary mt-2" type="submit">
            {isSubmitting ? "Signing in..." : "Login"}
          </button>

          <p className="text-sm text-zinc-600 mt-2">
            New here? <Link to="/register" className="pc-link">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
